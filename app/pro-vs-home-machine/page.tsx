import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { Breadcrumbs } from "@/components/common/BreadCrumbs";
import { TrustSection } from "@/components/trust/TrustSection";
import { CTA } from "@/components/CTA";
import {
  PROMISE_FIXED_PRICE,
  PROMISE_PAY_AFTER,
  PROMISE_RECLEAN,
} from "@/data/brand";

// "Pro cleaning vs home machine" page (website plan, Phase 3). Our real enemy is DIY.
// Home machine complaints come from 117 low-star Amazon reviews of a popular small home
// machine (D:\Management\03_Projects\meaning-map\raw\amazon_bissell_reviews_2026-11-23.json).
// No brand names, no numbers we can't prove. Plain 5th-grade English, no dashes.
export const metadata: Metadata = {
  title: "Couch Cleaning: Pro vs Home Machine | Angara Steamers Los Angeles",
  description:
    "Should you clean your couch with a home machine or call a pro? An honest side by side from Angara Steamers in Los Angeles.",
  alternates: { canonical: "/pro-vs-home-machine" },
  robots: { index: true, follow: true },
};

const ROWS: { label: string; home: string; pro: string }[] = [
  {
    label: "Who does the work",
    home: "You do. Most people say it takes hours.",
    pro: "Our technician does it. You just open the door.",
  },
  {
    label: "Suction",
    home: "A small motor. A lot of water stays in the foam.",
    pro: "A top-tier pro machine pulls the water and the dirt back out.",
  },
  {
    label: "Fabric check",
    home: "Up to you. The wrong cleaner can leave rings.",
    pro: "The technician checks your fabric before any work starts.",
  },
  {
    label: "How much gets cleaned",
    home: "Usually just the seats.",
    pro: "The whole couch: seats, every side of the cushions, the back, the arms and the sides. Sectionals are taken apart.",
  },
  {
    label: "Shampoo",
    home: "Whatever is in the store.",
    pro: "A non-toxic shampoo that is safe for kids and pets.",
  },
  {
    label: "Price",
    home: "The machine and the shampoo, plus your weekend.",
    pro: `${PROMISE_FIXED_PRICE} ${PROMISE_PAY_AFTER}`,
  },
  {
    label: "If it still looks bad",
    home: "You try again.",
    pro: PROMISE_RECLEAN,
  },
];

const COMPLAINTS = [
  "The suction is weak, so the dirt stays in.",
  "It took hours to do one couch.",
  "The machine leaked or broke after a few uses.",
  "The couch stayed wet for a long time.",
];

export default function ProVsHomeMachinePage() {
  return (
    <main>
      <section className="mx-auto max-w-5xl px-4">
        <Breadcrumbs
          segments={[
            { label: "Home", path: "/" },
            { label: "Pro vs home machine", path: "/pro-vs-home-machine" },
          ]}
          className="mt-8"
        />
        <h1 className="text-display md:text-display-lg mt-8 leading-[1.15] font-bold tracking-tight text-balance md:mt-12">
          Clean your couch yourself, or call a pro?
        </h1>
        <p className="heading-sub mt-4">
          An honest side by side. A home machine is fine for a small, fresh
          spill. For a dirty or smelly couch, here is the difference.
        </p>

        {/* Side by side */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-muted/20">
          <div className="hidden grid-cols-[1fr_1.3fr_1.3fr] bg-primary/5 font-bold md:grid">
            <div className="p-4" />
            <div className="p-4">Home machine</div>
            <div className="p-4 text-primary">Angara Steamers</div>
          </div>
          {ROWS.map((r) => (
            <div
              key={r.label}
              className="grid gap-2 border-t border-muted/20 p-4 first:border-t-0 md:grid-cols-[1fr_1.3fr_1.3fr] md:gap-0 md:p-0 md:first:border-t"
            >
              <div className="font-bold md:p-4">{r.label}</div>
              <div className="flex gap-2 text-muted md:p-4">
                <X className="mt-1 size-4 shrink-0" aria-label="Home machine" />
                <span>{r.home}</span>
              </div>
              <div className="flex gap-2 md:p-4">
                <Check
                  className="mt-1 size-4 shrink-0 text-primary"
                  aria-label="Angara Steamers"
                />
                <span>{r.pro}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What owners of home machines say */}
      <section className="mx-auto max-w-5xl px-4 py-12 md:py-20">
        <h2 className="heading-h2">What people say about home machines</h2>
        <p className="mt-3 text-lead text-muted">
          We read the bad reviews of a popular home machine. The same problems
          came up again and again:
        </p>
        <ul className="mt-6 space-y-3">
          {COMPLAINTS.map((c) => (
            <li key={c} className="flex gap-3 text-lead">
              <X className="mt-1 size-5 shrink-0 text-muted" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <TrustSection />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <CTA showTrust />
      </section>
    </main>
  );
}
