// Brand message and trust facts for every page. Source: Notion "Angara Steamers Brand Book"
// (approved by Vlad, Dec 16, 2026). Change the words here, not inside components.
// Voice: plain 5th-grade English, short sentences, no dashes, no "hot water" or "200°F",
// no machine model names, no stain guarantee (the free re-clean is the guarantee).

// Mission, word for word.
export const MISSION =
  "We pull dirt and odor out of couches so they look new again, at a fixed price, paid only after you see the result.";

// The 3 promises, in the order we say them.
export const PROMISE_FIXED_PRICE = "Fixed price. The price we quote is the price you pay.";
export const PROMISE_PAY_AFTER = "You pay after you see the result.";
export const PROMISE_RECLEAN = "Don't like the result? We clean it again, free.";

export const ANSWER_SPEED = "We answer in seconds, day or night.";

// Trust facts (Vlad, Dec 16, 2026). We are NOT licensed: never write "licensed".
export const INSURED = "Insured & Bonded";
export const CERTIFIED = "IICRC Certified Technicians (CCT & UCT)";
export const CERTIFIED_LONG =
  "Our technicians are IICRC certified in carpet cleaning (CCT) and upholstery cleaning (UCT).";

// Los Angeles only (Vlad, Dec 16, 2026). Orange County and other areas get their own pages later.
export const SERVICE_AREA = "Los Angeles County";

// Proof pictures for the trust section: IICRC certificates, the insurance and bond
// certificate. Put the image in public/images/trust/ and add a line here, for example:
//   { src: "/images/trust/iicrc-cct.jpg", alt: "IICRC CCT certificate", label: "IICRC CCT" },
// Hide policy numbers and home addresses before you add a picture. Empty list = no row shown.
export const TRUST_DOCS: { src: string; alt: string; label: string }[] = [];
