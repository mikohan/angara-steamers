// lib/quote.ts
// One price engine for the price calculator, the lead send and Stripe checkout.
// The browser only sends item ids and counts. Every price is computed here from
// data/prices.ts and data/addons.ts, so nobody can change a price in the browser.
//
// Rules (Angara Steamers page in Notion, "Offers and pricing"):
// - Main bundle: book 2+ rooms of carpet and one couch is half price, savings shown openly.
// - Never bundle a couch with one carpet room.
// - Scotchgard is paid, never in a bundle: 30% of the cleaning total (next-day visit).
// - Fast Dry (fans) is a $49 paid upsell.

import { prices } from "@/data/prices";
import { addOns } from "@/data/addons";

export type QuoteGroup = "couch" | "chair" | "bed" | "carpet" | "rug";

export interface CatalogItem {
  id: string;
  name: string; // shown to the customer
  size?: string;
  price: number;
  group: QuoteGroup;
}

export const itemId = (s: string) =>
  s
    .toLowerCase()
    .replace(/\+/g, "plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const GROUP_OF: Record<string, QuoteGroup> = {
  Sofas: "couch",
  "L-Shaped Couch": "couch",
  "Large Sectional": "couch",
  Chairs: "chair",
  Mattresses: "bed",
  Bed: "bed",
  Carpets: "carpet",
  "Area Rugs": "rug",
};

// Short customer names and size lines (the price list's own size text repeats the name).
const NAME_OF: Record<string, [string, string?]> = {
  "Love Seat": ["Loveseat", "2 seats"],
  "3 seat Sofa": ["Sofa", "3 seats"],
  "3-4 Seater": ["Small L-shape", "3 to 4 seats"],
  "5-6 seater": ["L-shape", "5 to 6 seats"],
  "7-8 Seater": ["Sectional", "7 to 8 seats"],
  "9+ Seater": ["Large sectional", "9+ seats"],
  Armchair: ["Armchair", "1 seat"],
  "Dining Chair": ["Dining chair", "Upholstered seat and back"],
  Queen: ["Queen mattress", "60 x 80 in"],
  King: ["King mattress", "76 x 80 in"],
  "Head Board": ["Headboard", "Upholstered"],
  "Bed Frame": ["Bed frame", "Upholstered"],
  "10x10 Area Rug": ["Area rug", "10 x 10 ft"],
  "5x5 Area Rug": ["Small area rug", "5 x 5 ft"],
};

// Every item on the price list, except carpet (carpet is priced by rooms below).
export const CATALOG: CatalogItem[] = prices
  .filter((p) => GROUP_OF[p.category] && GROUP_OF[p.category] !== "carpet")
  .map((p) => ({
    id: itemId(p.item),
    name: NAME_OF[p.item]?.[0] ?? p.item,
    size: NAME_OF[p.item] ? NAME_OF[p.item][1] : p.size,
    price: p.priceAfter,
    group: GROUP_OF[p.category],
  }));

// Carpet: package price by number of rooms (1, 2 or 3 rooms on the price list).
export const CARPET_ROOM_PRICES: number[] = prices
  .filter((p) => p.category === "Carpets")
  .map((p) => p.priceAfter); // [1 room, 2 rooms, 3 rooms]
export const MAX_CARPET_ROOMS = CARPET_ROOM_PRICES.length;
export const BUNDLE_MIN_ROOMS = 2;

export const FAST_DRY_PRICE = 49;
export const PROTECTION_RATE = 0.3;
// $120 minimum per visit on every job (Angara Steamers page, "Booking and scheduling").
export const MIN_VISIT = 120;

const addOnPrice = (name: string) => addOns.find((a) => a.item === name)?.price ?? 0;
export const PET_HAIR_PRICE = addOnPrice("Pet hair removal");
export const PILL_PRICE = addOnPrice("Pill removal");

// What the browser sends.
export interface QuoteInput {
  items: Record<string, number>; // catalog id -> count
  carpetRooms: number; // 0..MAX_CARPET_ROOMS
  petHair: number; // pieces
  pills: number; // pieces
  fastDry: boolean;
  protection: boolean;
}

export const EMPTY_QUOTE: QuoteInput = {
  items: {},
  carpetRooms: 0,
  petHair: 0,
  pills: 0,
  fastDry: false,
  protection: false,
};

export interface QuoteLine {
  name: string;
  quantity: number;
  unitPrice: number; // final price per unit, bundle included
  note?: string;
}

export interface Quote {
  lines: QuoteLine[];
  pieces: number; // furniture pieces (couches, chairs, beds, rugs)
  hasCouch: boolean;
  bundleSaving: number; // $ saved by the couch + carpet bundle
  bundleOffer: number; // $ they would save by adding carpet rooms (0 = no offer)
  cleaningTotal: number;
  protectionCost: number;
  total: number;
}

const clampInt = (n: unknown, min: number, max: number) => {
  const v = Math.floor(Number(n));
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : min;
};

// Clean anything that came from the browser.
export function sanitizeQuote(raw: unknown): QuoteInput {
  const r = (raw ?? {}) as Partial<QuoteInput>;
  const items: Record<string, number> = {};
  for (const c of CATALOG) {
    const n = clampInt(r.items?.[c.id], 0, 20);
    if (n > 0) items[c.id] = n;
  }
  const pieces = Object.values(items).reduce((a, b) => a + b, 0);
  return {
    items,
    carpetRooms: clampInt(r.carpetRooms, 0, MAX_CARPET_ROOMS),
    petHair: clampInt(r.petHair, 0, Math.max(0, pieces)),
    pills: clampInt(r.pills, 0, Math.max(0, pieces)),
    fastDry: r.fastDry === true && pieces > 0,
    protection: r.protection === true && pieces > 0,
  };
}

export function computeQuote(input: QuoteInput): Quote {
  const q = sanitizeQuote(input);
  const lines: QuoteLine[] = [];

  const chosen = CATALOG.filter((c) => q.items[c.id]);
  const couches = chosen.filter((c) => c.group === "couch");
  const hasCouch = couches.length > 0;
  const bundleOn = hasCouch && q.carpetRooms >= BUNDLE_MIN_ROOMS;
  // The bundle makes the biggest couch half price (one couch).
  const bundleCouch = couches.reduce<CatalogItem | undefined>(
    (best, c) => (!best || c.price > best.price ? c : best),
    undefined,
  );
  const half = bundleCouch ? Math.round(bundleCouch.price / 2) : 0;

  for (const c of chosen) {
    const n = q.items[c.id];
    if (bundleOn && c.id === bundleCouch?.id) {
      lines.push({ name: c.name, quantity: 1, unitPrice: c.price - half, note: "Half price with carpet" });
      if (n > 1) lines.push({ name: c.name, quantity: n - 1, unitPrice: c.price });
    } else {
      lines.push({ name: c.name, quantity: n, unitPrice: c.price });
    }
  }

  if (q.carpetRooms > 0) {
    const rooms = q.carpetRooms;
    lines.push({
      name: `Carpet, ${rooms} ${rooms === 1 ? "room" : "rooms"}`,
      quantity: 1,
      unitPrice: CARPET_ROOM_PRICES[rooms - 1],
    });
  }
  if (q.petHair > 0) lines.push({ name: "Pet hair removal", quantity: q.petHair, unitPrice: PET_HAIR_PRICE });
  if (q.pills > 0) lines.push({ name: "Pill removal", quantity: q.pills, unitPrice: PILL_PRICE });
  if (q.fastDry) lines.push({ name: "Fast Dry (fans)", quantity: 1, unitPrice: FAST_DRY_PRICE });

  const cleaningTotal = lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
  const protectionCost = q.protection ? Math.round(cleaningTotal * PROTECTION_RATE) : 0;
  if (protectionCost > 0) {
    lines.push({ name: "Fabric protection (Scotchgard)", quantity: 1, unitPrice: protectionCost });
  }

  // Minimum visit: a small order (one dining chair) is topped up to $120.
  const subtotal = cleaningTotal + protectionCost;
  const minTopUp = subtotal > 0 && subtotal < MIN_VISIT ? MIN_VISIT - subtotal : 0;
  if (minTopUp > 0) {
    lines.push({ name: `Minimum visit ($${MIN_VISIT})`, quantity: 1, unitPrice: minTopUp });
  }

  const pieces = Object.values(q.items).reduce((a, b) => a + b, 0);
  return {
    lines,
    pieces,
    hasCouch,
    bundleSaving: bundleOn ? half : 0,
    bundleOffer: hasCouch && !bundleOn ? half : 0,
    cleaningTotal,
    protectionCost,
    total: subtotal + minTopUp,
  };
}

// How long the job takes and who can do it: the same rules the DM agent books with.
// - BIG JOB (4 h): 3+ carpet rooms plus any couch, 4+ carpet rooms, or 2+ couches.
// - One small item and no couch or carpet (a rug, a chair, a mattress): 1.5 h.
// - Everything else: 3.5 h.
// - Wall-to-wall carpet: only Vasilii does it, so only a start time where nobody is booked.
export interface JobPlan {
  hours: number;
  carpet: boolean;
  items: string; // short list for the calendar, e.g. "Sofa, Armchair, Carpet 2 rooms"
}

export function jobPlan(input: QuoteInput): JobPlan {
  const q = sanitizeQuote(input);
  const quote = computeQuote(q);
  const couches = CATALOG.filter((c) => c.group === "couch").reduce((s, c) => s + (q.items[c.id] || 0), 0);
  const big = (q.carpetRooms >= 3 && couches > 0) || q.carpetRooms >= 4 || couches >= 2;
  const small = couches === 0 && q.carpetRooms === 0 && quote.pieces === 1;
  const items = quote.lines
    .filter((l) => !l.name.startsWith("Minimum visit"))
    .map((l) => `${l.name.replace(/^Carpet, /, "Carpet ")}${l.quantity > 1 ? ` x${l.quantity}` : ""}`)
    .join(", ");
  return { hours: big ? 4 : small ? 1.5 : 3.5, carpet: q.carpetRooms > 0, items };
}

// Plain text of a quote, for the email, the GHL note and Stripe metadata.
export function quoteText(quote: Quote): string {
  const rows = quote.lines.map(
    (l) =>
      `- ${l.name}${l.quantity > 1 ? ` x${l.quantity}` : ""}: $${l.unitPrice * l.quantity}${l.note ? ` (${l.note})` : ""}`,
  );
  if (quote.bundleSaving > 0) rows.push(`Bundle saving: $${quote.bundleSaving}`);
  rows.push(`TOTAL: $${quote.total}`);
  return rows.join("\n");
}

// Price of a cart line by its old name (the /cart page). Undefined = unknown item.
export function priceByCartName(name: string): number | undefined {
  const p = prices.find((x) => x.item === name);
  if (p) return p.priceAfter;
  const a = addOns.find((x) => x.item === name);
  return a?.price;
}
