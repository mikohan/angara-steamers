// Design system parts. Rules live in Notion: "Design system: angarasteamers.com".
// Every part here uses only the tokens and classes from app/globals.css.
import { ReactNode } from "react";
import { Play, Star } from "lucide-react";

export function Stars({ label = "5 stars on Google" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2" aria-label={label}>
      <span className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-5 w-5 fill-star text-star" aria-hidden />
        ))}
      </span>
      <span className="text-small font-semibold text-foreground">{label}</span>
    </span>
  );
}

export type PriceItem = { name: string; price: number; note?: string };

// Prices are dark and bold. No green.
export function PriceList({ items }: { items: PriceItem[] }) {
  return (
    <ul className="ds-card divide-y divide-line p-0">
      {items.map((item) => (
        <li
          key={item.name}
          className="flex items-baseline justify-between gap-4 px-6 py-4"
        >
          <span className="flex flex-col">
            <span className="ds-body font-semibold">{item.name}</span>
            {item.note && <span className="ds-small">{item.note}</span>}
          </span>
          <span className="ds-price text-lead">${item.price}</span>
        </li>
      ))}
    </ul>
  );
}

// A photo slot. Pass an <Image> as children, or leave it empty for a placeholder.
export function Photo({
  label,
  ratio = "aspect-4/3",
  children,
}: {
  label?: string;
  ratio?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`ds-photo relative ${ratio}`}>
      {children ?? (
        <div className="flex h-full w-full items-center justify-center ds-small">
          Photo
        </div>
      )}
      {label && (
        <span className="absolute left-3 top-3 rounded-full bg-foreground/80 px-3 py-1 text-small font-semibold text-white">
          {label}
        </span>
      )}
    </div>
  );
}

// Before and after pair with the couch type, the city and the website price.
export function BeforeAfter({
  couch,
  city,
  price,
  before,
  after,
}: {
  couch: string;
  city: string;
  price: number;
  before?: ReactNode;
  after?: ReactNode;
}) {
  return (
    <figure className="ds-stack">
      <div className="grid grid-cols-2 gap-2">
        <Photo label="Before">{before}</Photo>
        <Photo label="After">{after}</Photo>
      </div>
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="flex flex-col">
          <span className="ds-body font-semibold">{couch}</span>
          <span className="ds-small">{city}</span>
        </span>
        <span className="ds-price text-lead">${price}</span>
      </figcaption>
    </figure>
  );
}

export function ReviewCard({ name, text }: { name: string; text: string }) {
  return (
    <blockquote className="ds-card ds-stack">
      <span className="flex gap-1" aria-label="5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-star text-star" aria-hidden />
        ))}
      </span>
      <p className="ds-body">{text}</p>
      <footer className="ds-small font-semibold">{name}</footer>
    </blockquote>
  );
}

// Questions list. Opens with a tap, no script needed.
export function Questions({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="ds-card divide-y divide-line p-0">
      {items.map((item) => (
        <details key={item.q} className="group px-6 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 ds-body font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              className="text-lead text-muted transition-transform group-open:rotate-45"
              aria-hidden
            >
              +
            </span>
          </summary>
          <p className="ds-body mt-2 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

// Hero video slot: vertical 9:16. Shows a placeholder until a video is added.
export function VideoPlaceholder({ caption }: { caption?: string }) {
  return (
    <div className="ds-photo relative mx-auto aspect-9/16 w-full max-w-[360px]">
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white">
          <Play className="h-7 w-7 fill-white" aria-hidden />
        </span>
        <span className="ds-small">Video goes here (9:16)</span>
      </div>
      {caption && (
        <span className="absolute left-3 top-3 rounded-full bg-foreground/80 px-3 py-1 text-small font-semibold text-white">
          {caption}
        </span>
      )}
    </div>
  );
}

// The look of the lead form. Sending is wired on the page that uses it.
export function LeadFormFields({ button }: { button: string }) {
  return (
    <div className="ds-card ds-stack">
      <label className="ds-stack gap-1">
        <span className="ds-small font-semibold text-foreground">Name</span>
        <input className="ds-field" name="name" placeholder="Your name" />
      </label>
      <label className="ds-stack gap-1">
        <span className="ds-small font-semibold text-foreground">Phone</span>
        <input
          className="ds-field"
          name="phone"
          inputMode="tel"
          placeholder="(000) 000-0000"
        />
      </label>
      <button type="button" className="btn-primary mt-1 w-full">
        {button}
      </button>
    </div>
  );
}
