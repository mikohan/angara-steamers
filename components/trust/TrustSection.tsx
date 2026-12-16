"use client";

// Small full trust section (Vlad, Dec 16, 2026): six facts with big words, then the
// proof pictures (certificates, insurance) from TRUST_DOCS in data/brand.ts.
// The pictures row stays hidden until TRUST_DOCS has at least one picture.
import Image from "next/image";
import {
  BadgeCheck,
  MessageCircle,
  ShieldCheck,
  Sofa,
  Star,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useGoogleReviews } from "@/components/common/GoogleReviewsProvider";
import { ratingLabel } from "@/lib/google-reviews";
import { jobsDoneLabel } from "@/lib/jobs-count";
import { BUSINESS_CONFIG } from "@/data/business-config";
import { TRUST_DOCS } from "@/data/brand";

const GOOGLE_URL =
  BUSINESS_CONFIG.same_as.find((u) => u.includes("google.com/maps")) ??
  "https://www.google.com/maps?cid=3436468599603043178";

type Fact = { icon: LucideIcon; big: string; text: string; href?: string };

export function TrustSection({ className }: { className?: string }) {
  const { rating, count } = useGoogleReviews();
  const facts: Fact[] = [
    { icon: Sofa, big: jobsDoneLabel(), text: "Couches and carpets cleaned since 2023" },
    {
      icon: Star,
      big: `${ratingLabel(rating)} ★`,
      text: `On Google, from ${count} real reviews`,
      href: GOOGLE_URL,
    },
    { icon: BadgeCheck, big: "IICRC", text: "Certified technicians, CCT & UCT" },
    { icon: ShieldCheck, big: "Insured", text: "And bonded. Your home is covered" },
    { icon: MessageCircle, big: "Seconds", text: "That's how fast we answer, day or night" },
    { icon: Wallet, big: "Pay after", text: "You pay after you see the result" },
  ];

  return (
    <section
      aria-labelledby="trust-heading"
      className={cn("mx-auto max-w-6xl px-4 py-16 md:py-24", className)}
    >
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary-800">
          Why you can trust us
        </p>
        <h2 id="trust-heading" className="heading-h2 mt-3">
          Real people. Real proof.
        </h2>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
        {facts.map(({ icon: Icon, big, text, href }) => {
          const body = (
            <>
              <Icon className="size-6 text-primary-800" strokeWidth={2} aria-hidden />
              <span className="mt-3 block text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
                {big}
              </span>
              <span className="mt-1 block text-sm md:text-base text-muted">{text}</span>
            </>
          );
          return (
            <li key={text} className="rounded-card bg-surface p-5 md:p-6 shadow-card">
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="block">
                  {body}
                </a>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>

      {TRUST_DOCS.length > 0 && (
        <div className="mt-10">
          <p className="text-center text-sm font-semibold text-muted">
            Our papers, so you don&apos;t have to take our word for it
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-4">
            {TRUST_DOCS.map((d) => (
              <li key={d.src} className="w-40 md:w-52">
                <a href={d.src} target="_blank" rel="noopener noreferrer" className="block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-field bg-surface shadow-card">
                    <Image src={d.src} alt={d.alt} fill sizes="208px" className="object-cover" />
                  </div>
                  <span className="mt-2 block text-center text-sm font-semibold text-foreground">
                    {d.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
