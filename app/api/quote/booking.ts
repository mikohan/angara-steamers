"use server";

// Online booking in the price calculator.
// Free start times and the booking itself come from the n8n workflow
// "AS - Website booking (price calculator)". It reads the same Google Calendar and uses the same
// rules as the Instagram DM agent (start times, 2 technicians, carpet = Vasilii only).
// When a time is booked, n8n adds the Google Calendar event, the GHL appointment, moves the GHL
// card to Booked with the price, and texts Vlad on Telegram.
// The price and job length are always computed here, never taken from the browser.

import { computeQuote, jobPlan, sanitizeQuote } from "@/lib/quote";

const N8N = "https://n8n.angara-lab.us/webhook";
const SLOTS_URL = process.env.N8N_WEB_SLOTS_URL || `${N8N}/as-web-slots-30a9f7827cb1`;
const BOOK_URL = process.env.N8N_WEB_BOOK_URL || `${N8N}/as-web-book-9da25236b6e7`;

export interface FreeTime {
  date: string; // 2026-12-18
  time: string; // 14:00
}

function readQuote(raw: unknown) {
  try {
    const input = sanitizeQuote(typeof raw === "string" ? JSON.parse(raw) : raw);
    const quote = computeQuote(input);
    return quote.total > 0 ? { input, quote, plan: jobPlan(input) } : null;
  } catch {
    return null;
  }
}

export async function getFreeTimes(rawQuote: unknown): Promise<{ ok: boolean; hours?: number; times: FreeTime[] }> {
  const q = readQuote(rawQuote);
  if (!q) return { ok: false, times: [] };
  try {
    const url = `${SLOTS_URL}?hours=${q.plan.hours}&carpet=${q.plan.carpet ? 1 : 0}&days=60`;
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(20000) });
    const data = (await res.json()) as { ok?: boolean; slots?: FreeTime[] };
    const times = (data.slots || []).map(({ date, time }) => ({ date, time }));
    return { ok: !!data.ok, hours: q.plan.hours, times };
  } catch (e) {
    console.error("Booking: free times failed", e);
    return { ok: false, times: [] };
  }
}

export type BookResult =
  | { ok: true; when: string }
  | { ok: false; reason: "taken" | "address" | "name_phone" | "order" | "time" | "calendar" | "error" };

export async function bookTime(data: {
  quote: unknown;
  name: string;
  phone: string;
  address: string;
  date: string;
  time: string;
  notes?: string;
  photos?: number;
}): Promise<BookResult> {
  const q = readQuote(data.quote);
  if (!q) return { ok: false, reason: "order" };
  const phone = String(data.phone || "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  if (!String(data.name || "").trim() || phone.length !== 10) return { ok: false, reason: "name_phone" };
  const address = String(data.address || "").trim().replace(/\s+/g, " ");
  if (!/\d+\s+\S/.test(address) || address.length < 8) return { ok: false, reason: "address" };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || !/^\d{2}:\d{2}$/.test(data.time)) return { ok: false, reason: "time" };

  try {
    const res = await fetch(BOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(45000),
      body: JSON.stringify({
        name: String(data.name).trim().slice(0, 80),
        phone,
        address: address.slice(0, 200),
        items: q.plan.items,
        price: q.quote.total,
        hours: q.plan.hours,
        carpet: q.plan.carpet,
        date: data.date,
        time: data.time,
        notes: String(data.notes || "").slice(0, 500),
        photos: Math.max(0, Math.min(4, Number(data.photos) || 0)),
      }),
    });
    const out = (await res.json()) as { ok?: boolean; when?: string; reason?: string };
    if (out.ok) return { ok: true, when: out.when || "" };
    const reason = (["taken", "address", "name_phone", "order", "time", "calendar"] as const).find((r) => r === out.reason);
    return { ok: false, reason: reason || "error" };
  } catch (e) {
    console.error("Booking: book failed", e);
    return { ok: false, reason: "error" };
  }
}
