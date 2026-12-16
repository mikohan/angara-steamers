"use client";

// Trust signals in three sizes (Vlad, Dec 16, 2026). Pick the one that fits the spot:
//   <TrustBadges />       small 2x2 block next to buttons and forms (Hero, CTA)
//   <MediaTrustBadges />  pills on top of the hero video or photo
//   <TrustSection />      the small full section (components/trust/TrustSection.tsx)
// Words come from data/brand.ts, the jobs number from lib/jobs-count.ts and the
// rating from Google (useGoogleReviews), so every block always says the same thing.
// Icons: lucide-react, the icon library of the whole site (components.json).
import {
  BadgeCheck,
  ShieldCheck,
  Sofa,
  Star,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useGoogleReviews } from "@/components/common/GoogleReviewsProvider";
import { ratingLabel } from "@/lib/google-reviews";
import { jobsDoneLabel } from "@/lib/jobs-count";
import { INSURED } from "@/data/brand";

type Badge = { icon: LucideIcon; title: string; text: string; star?: boolean };

function useTrustBadges(): Badge[] {
  const { rating, count } = useGoogleReviews();
  return [
    { icon: ShieldCheck, title: INSURED, text: "Your home is covered" },
    { icon: BadgeCheck, title: "IICRC Certified", text: "CCT & UCT technicians" },
    {
      icon: Star,
      title: `${ratingLabel(rating)} on Google`,
      text: `${count} real reviews`,
      star: true,
    },
    { icon: Sofa, title: `${jobsDoneLabel()} cleaned`, text: "Couches and carpets since 2023" },
  ];
}

// Small block: icon tile, bold line, gray line. 2 columns everywhere, so it fits
// under a hero heading or next to a form.
export function TrustBadges({ className }: { className?: string }) {
  const badges = useTrustBadges();
  return (
    <ul
      aria-label="Why you can trust us"
      className={cn("grid grid-cols-2 gap-x-6 gap-y-4 text-left", className)}
    >
      {badges.map(({ icon: Icon, title, text, star }) => (
        <li key={text} className="flex items-center gap-3">
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-field",
              star ? "bg-star/15 text-star" : "bg-primary/10 text-primary-800",
            )}
          >
            <Icon
              className="size-6"
              strokeWidth={2}
              fill={star ? "currentColor" : "none"}
              aria-hidden
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm md:text-base font-bold text-foreground">
              {title}
            </span>
            <span className="text-xs md:text-sm text-muted">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

// Pills on top of the hero video or photo. The parent must be `relative`.
export function MediaTrustBadges({ className }: { className?: string }) {
  const pills = [
    { icon: ShieldCheck, text: INSURED },
    { icon: BadgeCheck, text: "IICRC Certified Technicians" },
  ];
  return (
    <ul
      className={cn(
        "pointer-events-none absolute left-3 top-3 z-10 flex flex-col items-start gap-2",
        className,
      )}
    >
      {pills.map(({ icon: Icon, text }) => (
        <li
          key={text}
          className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs md:text-sm font-semibold text-[#010611] shadow-card backdrop-blur"
        >
          <Icon className="size-4 text-[#225187]" strokeWidth={2.25} aria-hidden />
          {text}
        </li>
      ))}
    </ul>
  );
}
