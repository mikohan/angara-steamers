"use server";

// Price calculator lead: the customer's items, the total and (optional) couch photos.
// Prices are computed again here (lib/quote.ts), never taken from the browser.
// Sends: email to the office (photos attached), Meta CAPI "Lead" with the quote value,
// and GHL (contact + note with the quote + card value). GHL never fails the send.

import { cookies, headers } from "next/headers";
import { sendEmail } from "@/lib/email";
import { sendLeadToGhl } from "@/lib/ghl";
import { MetaEventParams } from "@/types";
import { computeQuote, quoteText, sanitizeQuote } from "@/lib/quote";
import { looksLikeLaCounty, readLeadExtras } from "@/lib/lead-extras";

const MAX_PHOTOS = 4;
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitPriceQuote(
  formData: FormData,
): Promise<{ success: boolean; total?: number }> {
  const rawName = ((formData.get("name") as string) || "").trim().slice(0, 80);
  const phone = ((formData.get("phone") as string) || "").trim().slice(0, 30);
  const { zip: zipRaw, when } = readLeadExtras(formData);
  const zip = zipRaw ? `${zipRaw}${looksLikeLaCounty(zipRaw) ? "" : " (check: may be outside LA County)"}` : "";
  const notes = ((formData.get("notes") as string) || "").trim().slice(0, 500);
  const eventId = ((formData.get("eventId") as string) || "").slice(0, 100);
  if (!rawName || phone.replace(/\D/g, "").length < 10) return { success: false };

  let input;
  try {
    input = sanitizeQuote(JSON.parse((formData.get("quote") as string) || "{}"));
  } catch {
    return { success: false };
  }
  const quote = computeQuote(input);
  if (quote.total <= 0) return { success: false };

  const photos = formData
    .getAll("photos")
    .filter((f): f is File => f instanceof File && f.size > 0 && f.size <= MAX_PHOTO_BYTES)
    .filter((f) => f.type.startsWith("image/"))
    .slice(0, MAX_PHOTOS);
  const attachments = await Promise.all(
    photos.map(async (f, i) => ({
      filename: `couch-photo-${i + 1}.${f.type.split("/")[1] || "jpg"}`,
      content: Buffer.from(await f.arrayBuffer()),
    })),
  );

  const [firstName, ...rest] = rawName.split(/\s+/);
  const lastName = rest.join(" ");
  const utm = {
    source: (formData.get("utmSource") as string) || "direct",
    medium: (formData.get("utmMedium") as string) || "none",
    campaign: (formData.get("utmCampaign") as string) || "none",
    content: (formData.get("utmContent") as string) || "none",
    term: (formData.get("utmTerm") as string) || "none",
  };

  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";
  const ua = headerList.get("user-agent") ?? "unknown";
  const cookieStore = await cookies();
  const fbc = cookieStore.get("_fbc")?.value;
  const fbp = cookieStore.get("_fbp")?.value;

  const metaParams: MetaEventParams = {
    eventName: "Lead",
    eventId,
    value: quote.total,
    contentName: "Price calculator",
    user: { phone, firstName, lastName, clientIpAddress: ip, clientUserAgent: ua, fbc, fbp },
  };

  const text = quoteText(quote);
  const photoLine = photos.length
    ? `${photos.length} photo(s) attached. Check they match, then the price is locked.`
    : "No photo yet: ask for one to lock the price.";

  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #2563eb;">New price calculator lead: $${quote.total}</h2>
      <p><strong>Name:</strong> ${esc(rawName)}<br/><strong>Phone:</strong> ${esc(phone)}${zip ? `<br/><strong>ZIP:</strong> ${zip}` : ""}${when ? `<br/><strong>When works:</strong> ${when}` : ""}</p>
      <pre style="font-size: 14px; background:#f6f6f6; padding:12px; border-radius:8px;">${esc(text)}</pre>
      ${notes ? `<p><strong>Notes:</strong> ${esc(notes)}</p>` : ""}
      <p><strong>${photoLine}</strong></p>
      <p style="font-size: 13px; color: #555;">UTM: ${esc(utm.source)} / ${esc(utm.medium)} / ${esc(utm.campaign)} / ${esc(utm.content)}</p>
    </div>`;

  const [result] = await Promise.all([
    sendEmail(`New quote $${quote.total}: ${rawName} (${utm.source})`, html, metaParams, undefined, undefined, attachments),
    sendLeadToGhl({
      firstName,
      lastName,
      phone,
      message: `${text}${zip ? `\nZIP: ${zip}` : ""}${when ? `\nWhen works: ${when}` : ""}${notes ? `\nNotes: ${notes}` : ""}\n${photoLine}`,
      eventId,
      utm,
      fbc,
      fbp,
      value: quote.total,
      source: "Website price calculator",
      extraTags: [
        "price calculator",
        ...(photos.length ? ["sent couch photo"] : []),
        ...(when ? [`when: ${when.toLowerCase()}`] : []),
      ],
    }),
  ]);

  return { success: result.success, total: quote.total };
}
