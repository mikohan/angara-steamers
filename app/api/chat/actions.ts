"use server";

// Website chat (Vlad, Dec 16, 2026): the same sales agent that answers Instagram and texts.
// How it works: the visitor's message goes into GHL as an incoming text on their contact, then the
// n8n DM agent is woken up. It answers like any text chat (prices and rules unchanged), by SMS.
// The chat window shows the answers live, and the customer has them on their phone too.
// Privacy: the window only shows messages from this chat session, and only for a phone number that
// had no messages with us before. Otherwise anyone could type a stranger's number and read the
// answers. For a known number the answers go by text only.

import crypto from "crypto";
import { cookies, headers } from "next/headers";
import { MetaEventParams } from "@/types";
import { createMetaPayload } from "@/lib/meta-mapper";

const GHL_API = "https://services.leadconnectorhq.com";
const LOCATION_ID = process.env.GHL_LOCATION_ID || "3ahBjJYiBFw2uMj1o7Vx";
const AGENT_WAKE_URL = process.env.N8N_DM_WAKE_URL || "https://n8n.angara-lab.us/webhook/as-dm-inbound-7f3k";
const COOKIE = "as_chat";
const MAX_MESSAGES = 30; // per chat session, against spam

interface ChatSession {
  conv: string;
  contact: string;
  since: number; // ms: only messages after this are shown
  show: boolean; // show answers in the window (new number only)
  last4: string;
  n: number; // messages sent
}

export interface ChatMessage {
  id: string;
  from: "me" | "us";
  text: string;
  images: string[];
  at: number;
}

const token = () => process.env.GHL_API_TOKEN || "";
const secret = () => process.env.CHAT_SECRET || token();

function sign(s: ChatSession): string {
  const body = Buffer.from(JSON.stringify(s)).toString("base64url");
  const mac = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${mac}`;
}

async function readSession(): Promise<ChatSession | null> {
  const raw = (await cookies()).get(COOKIE)?.value || "";
  const [body, mac] = raw.split(".");
  if (!body || !mac || !secret()) return null;
  const want = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  if (want.length !== mac.length || !crypto.timingSafeEqual(Buffer.from(want), Buffer.from(mac))) return null;
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString()) as ChatSession;
  } catch {
    return null;
  }
}

async function saveSession(s: ChatSession) {
  (await cookies()).set(COOKIE, sign(s), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

async function ghl<T>(path: string, init: RequestInit = {}, version = "2021-07-28"): Promise<T> {
  const res = await fetch(`${GHL_API}${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
    headers: {
      Authorization: `Bearer ${token()}`,
      Version: version,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
  const data = (await res.json().catch(() => ({}))) as T;
  if (!res.ok) throw new Error(`GHL ${path} ${res.status}: ${JSON.stringify(data).slice(0, 300)}`);
  return data;
}

async function postInbound(conv: string, message: string) {
  await ghl("/conversations/messages/inbound", {
    method: "POST",
    body: JSON.stringify({ type: "SMS", conversationId: conv, message }),
  }, "2021-04-15");
}

async function wakeAgent(contact: string) {
  // The agent waits ~16 s itself, then answers. Don't let a slow n8n hold the visitor.
  await fetch(AGENT_WAKE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contact_id: contact, source: "website-chat" }),
    signal: AbortSignal.timeout(8000),
  }).catch((e) => console.error("Chat: agent wake failed", e));
}

const cleanText = (s: string) => s.replace(/\s+$/g, "").slice(0, 600);

export async function startChat(data: {
  name: string;
  phone: string;
  message: string;
  eventId?: string;
}): Promise<{ ok: boolean; show?: boolean; last4?: string; error?: string }> {
  const name = String(data.name || "").trim().slice(0, 80);
  const message = cleanText(String(data.message || "").trim());
  const d = String(data.phone || "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  if (!name) return { ok: false, error: "name" };
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(d)) return { ok: false, error: "phone" };
  if (!message) return { ok: false, error: "message" };
  if (!token()) {
    console.error("Chat: GHL_API_TOKEN missing");
    return { ok: false, error: "setup" };
  }
  const phone = `+1${d}`;

  try {
    // 1. Contact: find by phone, else create. A known contact keeps its name.
    const dup = await ghl<{ contact?: { id: string } }>(
      `/contacts/search/duplicate?locationId=${LOCATION_ID}&number=${encodeURIComponent(phone)}`,
    );
    let contact = dup.contact?.id || "";
    if (!contact) {
      const [firstName, ...rest] = name.split(/\s+/);
      const made = await ghl<{ contact: { id: string } }>("/contacts/", {
        method: "POST",
        body: JSON.stringify({
          locationId: LOCATION_ID,
          firstName,
          ...(rest.length ? { lastName: rest.join(" ") } : {}),
          phone,
          source: "Website chat",
          tags: ["website chat"],
        }),
      });
      contact = made.contact.id;
    } else {
      await ghl(`/contacts/${contact}/tags`, { method: "POST", body: JSON.stringify({ tags: ["website chat"] }) }).catch(() => {});
    }

    // 2. Conversation: their text conversation, else any, else a new one.
    const found = await ghl<{ conversations?: { id: string; type?: string; lastMessageType?: string }[] }>(
      `/conversations/search?locationId=${LOCATION_ID}&contactId=${contact}`,
    );
    const convs = found.conversations || [];
    let conv = (convs.find((c) => /PHONE|SMS/.test(`${c.type || ""}${c.lastMessageType || ""}`)) || convs[0])?.id || "";
    if (!conv) {
      const made = await ghl<{ conversation?: { id: string }; id?: string }>("/conversations/", {
        method: "POST",
        body: JSON.stringify({ locationId: LOCATION_ID, contactId: contact }),
      });
      conv = made.conversation?.id || made.id || "";
    }

    // 3. Known number (any real message before)? Then answers go by text only.
    const hist = await ghl<{ messages?: { messages?: { messageType?: string }[] } }>(
      `/conversations/${conv}/messages?limit=20`,
    );
    const talked = (hist.messages?.messages || []).some((m) => /SMS|INSTAGRAM|FACEBOOK|EMAIL|CALL|LIVE_CHAT|WHATSAPP/.test(m.messageType || ""));

    const since = Date.now() - 2000;
    await postInbound(conv, message);
    await saveSession({ conv, contact, since, show: !talked, last4: d.slice(-4), n: 1 });
    await wakeAgent(contact);

    // Meta: a chat with a phone number is a lead.
    sendChatLead(name, phone, data.eventId).catch(() => {});
    return { ok: true, show: !talked, last4: d.slice(-4) };
  } catch (e) {
    console.error("Chat: start failed", e);
    return { ok: false, error: "send" };
  }
}

export async function sendChat(text: string): Promise<{ ok: boolean; error?: string }> {
  const s = await readSession();
  const message = cleanText(String(text || "").trim());
  if (!s) return { ok: false, error: "session" };
  if (!message) return { ok: false, error: "message" };
  if (s.n >= MAX_MESSAGES) return { ok: false, error: "limit" };
  try {
    await postInbound(s.conv, message);
    await saveSession({ ...s, n: s.n + 1 });
    await wakeAgent(s.contact);
    return { ok: true };
  } catch (e) {
    console.error("Chat: send failed", e);
    return { ok: false, error: "send" };
  }
}

// GHL adds its own footer to texts; the window doesn't need it.
const stripFooter = (s: string) =>
  s.replace(/\n*Reply STOP to unsubscribe\.?\s*(\n*Thanks, Angara Steamers\.?)?\s*$/i, "").trim();

export async function pollChat(): Promise<{ active: boolean; show: boolean; last4: string; messages: ChatMessage[] }> {
  const s = await readSession();
  if (!s) return { active: false, show: false, last4: "", messages: [] };
  if (!s.show) return { active: true, show: false, last4: s.last4, messages: [] };
  try {
    const data = await ghl<{
      messages?: {
        messages?: {
          id: string;
          direction?: string;
          messageType?: string;
          body?: string;
          dateAdded?: string;
          attachments?: string[];
        }[];
      };
    }>(`/conversations/${s.conv}/messages?limit=40`);
    const messages = (data.messages?.messages || [])
      .filter((m) => m.messageType === "TYPE_SMS" && new Date(m.dateAdded || 0).getTime() >= s.since)
      .map((m) => ({
        id: m.id,
        from: (m.direction === "inbound" ? "me" : "us") as "me" | "us",
        text: stripFooter(m.body || ""),
        images: (m.attachments || []).filter((u) => /^https:\/\//.test(u)),
        at: new Date(m.dateAdded || 0).getTime(),
      }))
      .filter((m) => m.text || m.images.length)
      .sort((a, b) => a.at - b.at);
    return { active: true, show: true, last4: s.last4, messages };
  } catch (e) {
    console.error("Chat: poll failed", e);
    return { active: true, show: true, last4: s.last4, messages: [] };
  }
}

export async function endChat() {
  (await cookies()).delete(COOKIE);
}

async function sendChatLead(name: string, phone: string, eventId?: string) {
  if (!process.env.META_PIXEL_ID || !process.env.META_CAPI_TOKEN) return;
  const h = await headers();
  const c = await cookies();
  const [firstName, ...rest] = name.split(/\s+/);
  const meta: MetaEventParams = {
    eventName: "Lead",
    eventId: eventId || `chat_${Date.now()}`,
    contentName: "Website chat",
    user: {
      phone,
      firstName,
      lastName: rest.join(" "),
      clientIpAddress: (h.get("x-forwarded-for") || "127.0.0.1").split(",")[0].trim(),
      clientUserAgent: h.get("user-agent") ?? "unknown",
      fbc: c.get("_fbc")?.value,
      fbp: c.get("_fbp")?.value,
    },
  };
  const payload = createMetaPayload(meta);
  await fetch(
    `https://graph.facebook.com/v20.0/${process.env.META_PIXEL_ID}/events?access_token=${process.env.META_CAPI_TOKEN}`,
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) },
  );
}
