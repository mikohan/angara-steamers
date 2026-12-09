"use client";
// Hands the Google rating and review count to browser components.
// app/layout.tsx reads the numbers once with getGoogleReviews() (lib/google-reviews.ts)
// and puts them here; a component reads them with useGoogleReviews().
import { createContext, useContext } from "react";
import type { GoogleReviews } from "@/lib/google-reviews";

const GoogleReviewsContext = createContext<GoogleReviews | null>(null);

export function GoogleReviewsProvider({
  value,
  children,
}: {
  value: GoogleReviews;
  children: React.ReactNode;
}) {
  return (
    <GoogleReviewsContext.Provider value={value}>
      {children}
    </GoogleReviewsContext.Provider>
  );
}

export function useGoogleReviews(): GoogleReviews {
  const value = useContext(GoogleReviewsContext);
  if (!value) {
    throw new Error("useGoogleReviews needs GoogleReviewsProvider (app/layout.tsx)");
  }
  return value;
}
