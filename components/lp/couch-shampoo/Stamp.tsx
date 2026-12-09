// A round stamp for the photo on the first screen of the new couch landing
// pages: the words run around the edge, an icon sits in the middle.
// Pure SVG, so it stays sharp at any size. The caller places it with className
// (for example "absolute -bottom-6 -left-2 -rotate-12").
import { useId } from "react";
import { Leaf, ShieldCheck } from "lucide-react";

const ICONS = { leaf: Leaf, shield: ShieldCheck };

export type StampData = { text: string; icon: keyof typeof ICONS };

export function Stamp({
  text,
  icon,
  className = "relative",
}: StampData & { className?: string }) {
  const id = useId();
  const Icon = ICONS[icon];
  // The words are spread evenly around the whole circle.
  const label = `${text.toUpperCase()} • `;

  return (
    <div
      role="img"
      aria-label={text}
      className={`z-10 h-24 w-24 rounded-full bg-white shadow-xl md:h-28 md:w-28 ${className}`}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full text-primary" aria-hidden>
        <defs>
          {/* Circle path that starts at the left, so the first word sits on top. */}
          <path id={id} d="M 13,50 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle
          cx="50"
          cy="50"
          r="27"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <text
          fill="currentColor"
          fontSize="9.5"
          fontWeight="800"
          style={{ letterSpacing: "0.04em" }}
        >
          <textPath href={`#${id}`} textLength="228" lengthAdjust="spacing">
            {label}
          </textPath>
        </text>
      </svg>
      <Icon
        className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-primary md:h-9 md:w-9"
        strokeWidth={2.25}
        aria-hidden
      />
    </div>
  );
}
