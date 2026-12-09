// Rating and number of reviews from Angara Steamers' Google Business Profile.
// Asked from Google once a day (Places API (New), Place Details) and kept in
// the Next.js data cache, so visitors never wait for Google.
// The key lives in the server setting GOOGLE_PLACES_API_KEY and is never sent
// to the browser. If the key is missing or Google does not answer, the page
// shows the fallback numbers below, so nothing is ever empty.

const PLACE_ID = "ChIJ9QxrA69zyKURapsf8fvJsC8"; // Angara Steamers

// Checked by hand on Dec 9, 2026. Update when the profile changes a lot.
const FALLBACK = { rating: 5, count: 11 };

export type GoogleReviews = {
  rating: number;
  count: number;
  live: boolean; // true when the numbers came from Google, false for the fallback
};

export async function getGoogleReviews(): Promise<GoogleReviews> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return { ...FALLBACK, live: false };
  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${PLACE_ID}`,
      {
        headers: {
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask": "rating,userRatingCount",
        },
        next: { revalidate: 60 * 60 * 24 },
      },
    );
    if (!res.ok) return { ...FALLBACK, live: false };
    const data = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
    };
    if (
      typeof data.rating !== "number" ||
      typeof data.userRatingCount !== "number" ||
      data.userRatingCount < 1
    ) {
      return { ...FALLBACK, live: false };
    }
    return { rating: data.rating, count: data.userRatingCount, live: true };
  } catch {
    return { ...FALLBACK, live: false };
  }
}

// "5.0", "4.9"
export function ratingLabel(rating: number): string {
  return rating.toFixed(1);
}

// "5 stars from 11 Google reviews", "4.9 stars from 37 Google reviews"
export function starsLine({ rating, count }: { rating: number; count: number }) {
  const stars = Number.isInteger(rating) ? String(rating) : rating.toFixed(1);
  return `${stars} stars from ${count} Google reviews`;
}
