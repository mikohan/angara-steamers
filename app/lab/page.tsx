// The Lab: idea bank, test log and component library. Not for customers:
// hidden from search (noindex) and the sitemap, and not linked from the site.
// Ideas and tests live in data/lab.ts. Headlines come first, the long component list last (Vlad, Dec 16, 2026).
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { HEADLINES, HERO_MEDIA, LAB_RULES, LAB_TESTS } from "@/data/lab";
import { CarpetSliderPerks } from "@/components/games/CarpetSliderPerks";
import { BeforeAfterPair } from "@/components/lp/couch/CouchLanding";
import HuntingtonBefore from "@/public/images/lp/couch/huntington-beach-before.webp";
import HuntingtonAfter from "@/public/images/lp/couch/huntington-beach-after.webp";
import HalfCleaned from "@/public/images/before-after-1.jpg";
import { MediaTrustBadges, TrustBadges } from "@/components/trust/TrustBadges";
import { TrustSection } from "@/components/trust/TrustSection";
import { OwnerBlock } from "@/components/trust/OwnerBlock";
import { VideoReviews } from "@/components/oldComponents/VideoReviews";
import { Testimonials } from "@/components/Testimonials";
import { LogoTicker } from "@/components/LogoTicker";
import { CTA } from "@/components/CTA";
import { FAQSection } from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Lab | Angara Steamers",
  robots: { index: false, follow: false },
};

const statusColor: Record<string, string> = {
  Idea: "bg-muted/10 text-muted",
  Testing: "bg-primary/10 text-primary",
  Winner: "bg-green-100 text-green-800",
  Lost: "bg-red-50 text-red-700",
  "Live now": "bg-foreground text-white",
  Planned: "bg-muted/10 text-muted",
  Running: "bg-primary/10 text-primary",
  Done: "bg-green-100 text-green-800",
};

function Badge({ children }: { children: string }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-small font-semibold ${statusColor[children] ?? "bg-muted/10"}`}
    >
      {children}
    </span>
  );
}

function SectionTitle({ id, title, hint }: { id: string; title: string; hint?: string }) {
  return (
    <div id={id} className="scroll-mt-20 border-b border-muted/20 pb-3 pt-16">
      <h2 className="heading-h2">{title}</h2>
      {hint && <p className="mt-2 text-muted">{hint}</p>}
    </div>
  );
}

// One component on the shelf: its code, what it is for, then the real block.
function Shelf({ code, name, use, children }: { code: string; name: string; use: string; children: ReactNode }) {
  return (
    <div id={code} className="scroll-mt-20 border-b border-dashed border-muted/30 py-10">
      <div className="mx-auto mb-6 flex max-w-6xl flex-wrap items-baseline gap-3 px-4">
        <span className="rounded-md bg-foreground px-2 py-1 font-mono text-small font-bold text-white">
          {code}
        </span>
        <span className="text-lead font-bold">{name}</span>
        <span className="text-muted">{use}</span>
      </div>
      {children}
    </div>
  );
}

const GROUPS = [
  { id: "proof", title: "Proof", codes: ["PROOF-1", "PROOF-2", "PROOF-3", "PROOF-4", "PROOF-5"] },
  { id: "trust", title: "Trust", codes: ["TRUST-1", "TRUST-2", "TRUST-3", "OWNER-1"] },
  { id: "reviews", title: "Reviews", codes: ["REV-1", "REV-2"] },
  { id: "other", title: "Ticker, form, FAQ", codes: ["TICKER-1", "CTA-1", "FAQ-1"] },
];

export default function LabPage() {
  return (
    <main className="pb-24">
      {/* Jump links, always on top */}
      <nav className="sticky top-0 z-40 border-b border-muted/20 bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-5 gap-y-1 px-4 py-3 text-small font-semibold">
          <span className="text-muted">Lab:</span>
          <a href="#headlines" className="text-primary">Headlines</a>
          <a href="#tests" className="text-primary">Tests</a>
          <a href="#media" className="text-primary">Hero media</a>
          {GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="text-primary">
              {g.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-4">
        <p className="mt-6 text-small text-muted">
          Hidden page: no Google, no sitemap, no links. Ideas live in data/lab.ts. Say a code
          (H-B, M-2, PROOF-3) to use it anywhere.
        </p>

        {/* 1. Headlines */}
        <SectionTitle
          id="headlines"
          title="Headlines"
          hint="Shown at the real hero size. Empty subheader = the current one stays."
        />
        <div className="divide-y divide-muted/20">
          {HEADLINES.map((h) => (
            <div key={h.id} className="py-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-foreground px-2 py-1 font-mono text-small font-bold text-white">
                  {h.id}
                </span>
                <Badge>{h.status}</Badge>
                {h.test && <span className="text-small text-muted">Test {h.test}</span>}
                <span className="text-small text-muted">Tests: {h.motive}</span>
                <span className="text-small text-muted">Added {h.added}</span>
              </div>
              <p className="mt-4 max-w-3xl text-title leading-[1.15] font-bold tracking-tight text-balance">
                {h.headline}
              </p>
              {h.subheader && <p className="heading-sub mt-4 max-w-3xl">{h.subheader}</p>}
              {h.result && <p className="mt-3 font-semibold">Result: {h.result}</p>}
            </div>
          ))}
        </div>

        {/* 2. Tests */}
        <SectionTitle id="tests" title="Tests" hint="What we test, where, and when we stop." />
        <ul className="mt-6 space-y-2">
          {LAB_RULES.map((r) => (
            <li key={r} className="text-muted">• {r}</li>
          ))}
        </ul>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {LAB_TESTS.map((t) => (
            <div key={t.id} className="rounded-2xl border border-muted/20 bg-surface p-5">
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold">{t.id}</span>
                <span className="text-lead font-bold">{t.what}</span>
                <Badge>{t.status}</Badge>
              </div>
              <dl className="mt-3 space-y-1 text-small">
                <div><dt className="inline font-semibold">Where: </dt><dd className="inline">{t.where}</dd></div>
                <div><dt className="inline font-semibold">Versions: </dt><dd className="inline">{t.versions}</dd></div>
                <div><dt className="inline font-semibold">Main number: </dt><dd className="inline">{t.metric}</dd></div>
                <div><dt className="inline font-semibold">Stop when: </dt><dd className="inline">{t.stopWhen}</dd></div>
                {t.started && <div><dt className="inline font-semibold">Started: </dt><dd className="inline">{t.started}</dd></div>}
                {t.result && <div><dt className="inline font-semibold">Result: </dt><dd className="inline">{t.result}</dd></div>}
              </dl>
            </div>
          ))}
        </div>

        {/* 3. Hero media */}
        <SectionTitle id="media" title="Hero media" hint="Pictures and videos we could put in the hero." />
        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {HERO_MEDIA.map((m) => (
            <figure key={m.id}>
              <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-muted/10">
                {m.kind === "video" ? (
                  <video src={m.src} muted loop playsInline autoPlay preload="none" className="h-full w-full object-cover" />
                ) : (
                  <Image src={m.src} alt={m.label} fill sizes="300px" className="object-cover" />
                )}
              </div>
              <figcaption className="mt-2 text-small">
                <span className="font-mono font-bold">{m.id}</span> {m.label} <Badge>{m.status}</Badge>
                {m.note && <span className="block text-muted">{m.note}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* 4. Components, grouped by purpose */}
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle id="proof" title="Proof" hint="Before and after. AI pictures carry a small 'Example image' note." />
      </div>
      <Shelf code="PROOF-1" name="Slider: luxury room (AI)" use="White modern couch, big windows">
        <CarpetSliderPerks
          before="/images/lab/couch-luxury-before.webp"
          after="/images/lab/couch-luxury-after.webp"
          note="Example image"
        />
      </Shelf>
      <Shelf code="PROOF-2" name="Slider: normal LA living room (AI)" use="Closer to most of our customers">
        <CarpetSliderPerks
          before="/images/lab/couch-la-before.webp"
          after="/images/lab/couch-la-after.webp"
          note="Example image"
        />
      </Shelf>
      <Shelf code="PROOF-3" name="Real half-cleaned photo" use="One real photo, no slider">
        <div className="mx-auto max-w-xl px-4">
          <Image src={HalfCleaned} alt="Ottoman half cleaned by Angara Steamers" className="rounded-2xl shadow-xl" sizes="600px" />
        </div>
      </Shelf>
      <Shelf code="PROOF-4" name="Real before and after, side by side" use="From the couch landing page">
        <div className="mx-auto max-w-xl px-4">
          <BeforeAfterPair
            before={HuntingtonBefore}
            after={HuntingtonAfter}
            beforeAlt="Cream 3-seat sofa with brown stains before cleaning"
            afterAlt="The same sofa after cleaning"
            couch="3-seat sofa"
            city="Huntington Beach"
          />
        </div>
      </Shelf>
      <Shelf code="PROOF-5" name="Slider: rug (live now)" use="What the home page shows today">
        <CarpetSliderPerks />
      </Shelf>

      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle id="trust" title="Trust" />
      </div>
      <Shelf code="TRUST-1" name="Trust badges" use="Under hero buttons and in the form">
        <div className="mx-auto max-w-xl px-4"><TrustBadges /></div>
      </Shelf>
      <Shelf code="TRUST-2" name="Pills on a photo or video" use="Top left of hero media">
        <div className="relative mx-auto aspect-4/5 max-w-xs overflow-hidden rounded-2xl">
          <Image src="/images/vlad-owner.webp" alt="" fill sizes="320px" className="object-cover" />
          <MediaTrustBadges />
        </div>
      </Shelf>
      <Shelf code="TRUST-3" name="Why you can trust us" use="Right after the hero">
        <TrustSection />
      </Shelf>
      <Shelf code="OWNER-1" name="Owner block" use="Vlad's photo and 3 lines">
        <OwnerBlock />
      </Shelf>

      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle id="reviews" title="Reviews" />
      </div>
      <Shelf code="REV-1" name="Video reviews" use="Swipe row on phones, captions, tap for sound">
        <VideoReviews />
      </Shelf>
      <Shelf code="REV-2" name="Review wall" use="Google reviews, word for word">
        <Testimonials />
      </Shelf>

      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle id="other" title="Ticker, form, FAQ" />
      </div>
      <Shelf code="TICKER-1" name="Moving row" use="Under the hero">
        <div className="bg-linear-180 from-transparent via-primary/12 to-transparent py-16">
          <LogoTicker />
        </div>
      </Shelf>
      <Shelf code="CTA-1" name="Price form with trust badges" use="End of every page">
        <div className="mx-auto max-w-6xl px-4"><CTA showTrust /></div>
      </Shelf>
      <Shelf code="FAQ-1" name="Questions and answers" use="Home page FAQ">
        <FAQSection />
      </Shelf>
    </main>
  );
}
