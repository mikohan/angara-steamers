import { formatPhoneForSchema } from "@/lib/dataCleaner";
export const BUSINESS_CONFIG = {
  business_name: process.env.NEXT_PUBLIC_COMPANY_NAME || "Angara Steamers",
  slogan: "Premium Carpet, Couch & Upholstery Cleaning",
  siteName: "Angara Steamers The best Carpet & Upholstery Cleaners",
  founder: "Vladimir Vostrikov",
  founding_date: "2023-04-10", // Google Business Profile opening date (Notion, Angara Steamers page)
  founding_location: "Los Angeles, CA",
  phone:
    formatPhoneForSchema(process.env.NEXT_PUBLIC_COMPANY_PHONE || "") ||
    "(213)-759-0708",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "hello@angaracleaning.com",
  same_as: [
    process.env.NEXT_PUBLIC_COMPANY_IG ||
      "https://www.instagram.com/angara_steamers",
    process.env.NEXT_PUBLIC_COMPANY_FB ||
      "https://www.facebook.com/angara_steamers",
    process.env.NEXT_PUBLIC_COMPANY_GMB ||
      "https://www.google.com/maps?cid=3436468599603043178",
  ],
  opening_hours: [
    { dayOfWeek: "Tuesday", opens: "08:00", closes: "20:00" },
    { dayOfWeek: "Wednesday", opens: "08:00", closes: "20:00" },
    { dayOfWeek: "Thursday", opens: "08:00", closes: "20:00" },
    { dayOfWeek: "Friday", opens: "08:00", closes: "20:00" },
    { dayOfWeek: "Saturday", opens: "09:00", closes: "18:00" },
    { dayOfWeek: "Sunday", opens: "09:00", closes: "18:00" },
    { dayOfWeek: "Monday", opens: "08:00", closes: "20:00" },
  ],
  knowsAbout: [
    "Restoration of stained or worn upholstery",
    "Removal of pet odors and organic stains",
    "Couch and sofa shampoo cleaning",
    "Sectional cleaning",
    "Carpet cleaning",
    "Mattress cleaning",
    "Area rug cleaning",
    "Pet odor treatment",
    "IICRC Carpet Cleaning Technician (CCT)",
    "IICRC Upholstery and Fabric Cleaning Technician (UCT)",
  ],
  // Fallback only. The site reads the live rating and review count from Google once a day
  // (lib/google-reviews.ts). These two are shown when Google does not answer.
  // Checked by hand on Dec 9, 2026.
  rating: "5.0",
  review_count: "11",
  priceRange: "$$",
  // City pages outside our service area: hidden and redirected (see next.config.ts).
  // The site covers Los Angeles County only (Vlad, Dec 16, 2026). Orange County pages are
  // hidden until we build dedicated OC pages; take a slug out of this list to bring it back.
  hidden_locations: [
    "riverside",
    "rancho-cucamonga",
    "orange-county-coastal",
    "north-oc",
    "south-oc",
    "surf-beach-cities",
    "huntington-beach",
    "anaheim",
    "irvine-central-oc",
    "westminster",
    "buena-park",
  ],
};
