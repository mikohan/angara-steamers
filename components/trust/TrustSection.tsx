"use client";

// Trust section (Vlad, Dec 16, 2026). Rules from Vlad:
//   - no colored or gradient background, the page background only;
//   - a big icon and plain words, no big numbers next to icons;
//   - every point explained so a 5th grader gets it (no bare "IICRC", "Seconds", "Pay after").
// Proof pictures (certificates, insurance) come from TRUST_DOCS in data/brand.ts and
// stay hidden until there is at least one.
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

type Point = { icon: LucideIcon; title: string; text: string; href?: string };

export function TrustSection({ className }: { className?: string }) {
  const { rating, count } = useGoogleReviews();
  const points: Point[] = [
    {
      icon: Sofa,
      title: `We have cleaned ${jobsDoneLabel()} couches and carpets`,
      text: "All over Los Angeles, since 2023.",
    },
    {
      icon: Star,
      title: `Customers give us ${ratingLabel(rating)} stars on Google`,
      text: `${count} real reviews from real customers. Tap to read them.`,
      href: GOOGLE_URL,
    },
    {
      icon: BadgeCheck,
      title: "Our technicians passed cleaning exams",
      text: "They hold IICRC certificates for carpet and upholstery cleaning. IICRC is the group that sets the rules for professional cleaning in the U.S.",
    },
    {
      icon: ShieldCheck,
      title: "Your home is protected",
      text: "We are insured and bonded. If something gets damaged while we work, you are covered.",
    },
    {
      icon: MessageCircle,
      title: "We text you back in seconds",
      text: "Day or night, weekends too. Ask a question or get your price right away.",
    },
    {
      icon: Wallet,
      title: "You pay after the job is done",
      text: "You see your clean couch first. Then you pay.",
    },
  ];

  return (
    <section
      aria-labelledby="trust-heading"
      className={cn("mx-auto max-w-6xl px-4 py-16 md:py-24", className)}
    >
      <h2 id="trust-heading" className="heading-h2 text-center">
        Why you can trust us
      </h2>

      <ul className="mt-10 md:mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {points.map(({ icon: Icon, title, text, href }) => {
          const body = (
            <>
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="size-8" strokeWidth={1.75} aria-hidden />
              </span>
              <span>
                <span className="block text-lg md:text-xl font-bold leading-snug text-foreground">
                  {title}
                </span>
                <span className="mt-1 block text-base text-muted">{text}</span>
              </span>
            </>
          );
          return (
            <li key={title}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 hover:opacity-80"
                >
                  {body}
                </a>
              ) : (
                <div className="flex gap-4">{body}</div>
              )}
            </li>
          );
        })}
      </ul>

      {TRUST_DOCS.length > 0 && (
        <div className="mt-12">
          <p className="text-center text-base font-semibold text-foreground">
            See our papers for yourself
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
