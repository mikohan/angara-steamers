// Rating and number of reviews from Angara Steamers' Google Business Profile.
// THE one place the site gets these numbers from:
//   - server code calls getGoogleReviews();
//   - browser components call useGoogleReviews() (components/common/GoogleReviewsProvider),
//     which is filled from getGoogleReviews() once, in app/layout.tsx.
// Google is asked once a day (Places API (New), Place Details); the answer is kept
// in the Next.js data cache, so visitors never wait for Google.
// The key lives in the server setting GOOGLE_PLACES_API_KEY and is never sent to
// the browser. If the key is missing or Google does not answer, the numbers from
// data/business-config.ts are used, so nothing is ever empty.
import { BUSINESS_CONFIG } from "@/data/business-config";

const PLACE_ID = "ChIJ9QxrA69zyKURapsf8fvJsC8"; // Angara Steamers

export type GoogleReviews = {
  rating: number;
  count: number;
  live: boolean; // true when the numbers came from Google, false for the fallback
};

export const GOOGLE_REVIEWS_FALLBACK: GoogleReviews = {
  rating: Number(BUSINESS_CONFIG.rating),
  count: Number(BUSINESS_CONFIG.review_count),
  live: false,
};

export async function getGoogleReviews(): Promise<GoogleReviews> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return GOOGLE_REVIEWS_FALLBACK;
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
    if (!res.ok) return GOOGLE_REVIEWS_FALLBACK;
    const data = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
    };
    if (
      typeof data.rating !== "number" ||
      typeof data.userRatingCount !== "number" ||
      data.userRatingCount < 1
    ) {
      return GOOGLE_REVIEWS_FALLBACK;
    }
    return { rating: data.rating, count: data.userRatingCount, live: true };
  } catch {
    return GOOGLE_REVIEWS_FALLBACK;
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

// "★ 5.0 from 11 Google reviews." Put in front of the link preview text (Open Graph),
// so the rating shows when someone shares a page in a chat or on Facebook.
export function withReviews(
  description: string,
  reviews: GoogleReviews = GOOGLE_REVIEWS_FALLBACK,
): string {
  return `★ ${ratingLabel(reviews.rating)} from ${reviews.count} Google reviews. ${description}`;
}

// The rating block for the search markup (JSON-LD) on every page type.
export function aggregateRatingSchema(
  reviews: GoogleReviews = GOOGLE_REVIEWS_FALLBACK,
) {
  return {
    "@type": "AggregateRating",
    ratingValue: ratingLabel(reviews.rating),
    reviewCount: String(reviews.count),
    bestRating: 5,
    worstRating: 1,
  };
}
