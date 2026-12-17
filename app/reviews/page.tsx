import type { Metadata } from "next";
import { Star } from "lucide-react";
import { Breadcrumbs } from "@/components/common/BreadCrumbs";
import { VideoReviews } from "@/components/oldComponents/VideoReviews";
import { Testimonials } from "@/components/Testimonials";
import { OwnerBlock } from "@/components/trust/OwnerBlock";
import { CTA } from "@/components/CTA";
import { BUSINESS_CONFIG } from "@/data/business-config";
import { getGoogleReviews, ratingLabel } from "@/lib/google-reviews";

// Reviews page (website plan, Phase 3): Google rating, the 3 video reviews and the review wall.
// Built only from blocks the site already uses.
export const metadata: Metadata = {
  title: "Customer Reviews | Angara Steamers Couch & Carpet Cleaning in Los Angeles",
  description:
    "Real reviews from Angara Steamers customers in Los Angeles. Watch video reviews and read our Google reviews.",
  alternates: { canonical: "/reviews" },
  robots: { index: true, follow: true },
};

const GOOGLE_URL =
  BUSINESS_CONFIG.same_as.find((u) => u.includes("google.com/maps")) ??
  BUSINESS_CONFIG.same_as[BUSINESS_CONFIG.same_as.length - 1];

export default async function ReviewsPage() {
  const google = await getGoogleReviews();
  return (
    <main>
      <section className="mx-auto max-w-7xl px-4">
        <Breadcrumbs
          segments={[
            { label: "Home", path: "/" },
            { label: "Reviews", path: "/reviews" },
          ]}
          className="mt-8"
        />
        <div className="mt-8 flex flex-col items-center text-center md:mt-12">
          <h1 className="text-display md:text-display-lg leading-[1.15] font-bold tracking-tight text-balance">
            Angara Steamers reviews
          </h1>
          <p className="heading-sub mt-4">
            {ratingLabel(google.rating)} stars on Google from {google.count} real
            customers.
          </p>
          <div className="mt-4 flex gap-1 text-yellow-400" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-7 fill-current" />
            ))}
          </div>
          <a
            href={GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 rounded-full bg-primary px-8 py-3 text-lead font-bold text-white hover:bg-primary/90"
          >
            Read all our reviews on Google
          </a>
        </div>
      </section>

      <section className="py-8 md:py-16">
        <VideoReviews />
      </section>

      <section className="py-8 md:py-16">
        <Testimonials />
      </section>

      <OwnerBlock />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <CTA showTrust />
      </section>
    </main>
  );
}
