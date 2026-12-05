// Landing page for the job "Get my couch clean again" (dirt and stains).
// Built on the design system: Notion "Design system: angarasteamers.com".
// Plan and structure: Notion "New lead campaign: one job to be done".
// Prices come from data/prices.ts, the same list as angarasteamers.com/prices.
import { Metadata } from "next";
import Image from "next/image";
import {
  BeforeAfter,
  Photo,
  PriceList,
  Questions,
  ReviewCard,
  Stars,
  VideoPlaceholder,
} from "@/components/ds/parts";
import { LeadForm } from "@/components/ds/LeadForm";
import { DsStickyBar, DsTopBar } from "@/components/ds/LpBars";
import { LpFooter } from "@/components/lp/LpFooter";
import { prices } from "@/data/prices";
import { testimonials } from "@/data/data";
import HuntingtonBefore from "@/public/images/lp/couch/huntington-beach-before.webp";
import HuntingtonAfter from "@/public/images/lp/couch/huntington-beach-after.webp";
import HuntingtonHalf from "@/public/images/lp/couch/huntington-beach-half-cleaned.webp";
import WestCovinaBefore from "@/public/images/lp/couch/west-covina-before.webp";
import WestCovinaAfter from "@/public/images/lp/couch/west-covina-after.webp";

const PATH = "/lp/couch-cleaning-los-angeles";
const TITLE = "Couch Cleaning in Los Angeles | Angara Steamers";
const DESCRIPTION =
  "Couch cleaning in Los Angeles that gets the dirt and stains out. See the price for your couch before we come.";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_COMPANY_WEBSITE || "https://angarasteamers.com",
  ),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${process.env.NEXT_PUBLIC_COMPANY_WEBSITE}${PATH}`,
    siteName: process.env.NEXT_PUBLIC_COMPANY_NAME,
    images: [{ url: "/images/og_image.webp", width: 1200, height: 630 }],
    type: "website",
  },
};

const FORM = "#get-price";
const BUTTON = "Get my exact price";

// Website price for one couch type. Fails the build if the list changes,
// so the page can never show a price that is not on the website.
function websitePrice(category: string, item: string): number {
  const found = prices.find((p) => p.category === category && p.item === item);
  if (!found) throw new Error(`Price not found: ${category} / ${item}`);
  return found.priceAfter;
}

// Plain names for the couch rows. The prices themselves come from the list.
const COUCH_TYPES: [category: string, item: string, name: string, note: string][] = [
  ["Sofas", "Love Seat", "Loveseat", "2 seats"],
  ["Sofas", "3 seat Sofa", "3-seat sofa", "3 seats"],
  ["L-Shaped Couch", "3-4 Seater", "Small L-shape", "3 to 4 seats"],
  ["L-Shaped Couch", "5-6 seater", "L-shape", "5 to 6 seats"],
  ["Large Sectional", "7-8 Seater", "Sectional", "7 to 8 seats"],
  ["Large Sectional", "9+ Seater", "Large sectional", "9 or more seats"],
];

const couchRows = COUCH_TYPES.map(([category, item, name, note]) => ({
  name,
  note,
  price: websitePrice(category, item),
}));

const steps = [
  {
    title: "Send a photo of your couch",
    text: "Fill in the form. We text you, and you reply with a photo.",
  },
  {
    title: "Get the price",
    text: "We send you the price for your couch. It does not change at your door.",
  },
  {
    title: "Pick the day and the time",
    text: "The technician comes to your home and cleans the couch there.",
  },
];

const questions = [
  {
    q: "How long does the couch take to dry?",
    a: "5 to 10 hours. Fans cost $49 and bring it down to 1 to 3 hours.",
  },
  {
    q: "Do you clean my fabric?",
    a: "Yes, we clean any fabric.",
  },
  {
    q: "Is this the full price?",
    a: "Yes. The price for your couch type is the full price for cleaning it. Pet hair removal and pill removal are $50 each, and only if you want them.",
  },
];

// Real Google reviews that talk about a couch.
const REVIEWERS = ["Luis Ortiz", "Betsy Brooks", "Dias Sarbay"];

// Button that jumps to the form on the first screen.
function Cta() {
  return (
    <div>
      <a href={FORM} className="btn-primary w-full sm:w-auto">
        {BUTTON}
      </a>
    </div>
  );
}

function SectionHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="ds-stack max-w-2xl">
      <h2 className="ds-title">{title}</h2>
      {lead && <p className="ds-lead">{lead}</p>}
    </div>
  );
}

export default function CouchCleaningLandingPage() {
  const sofaPrice = websitePrice("Sofas", "3 seat Sofa");
  const smallLShapePrice = websitePrice("L-Shaped Couch", "3-4 Seater");
  const reviews = testimonials.filter((t) => REVIEWERS.includes(t.userName));

  return (
    <div className="light pb-24 md:pb-0">
      <DsTopBar formHref={FORM} button={BUTTON} />

      {/* 1. First screen: what we do, proof, the form. No price list here. */}
      <section className="ds-container pb-16 pt-8 md:pb-24 md:pt-16">
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <div className="ds-group">
            <div className="ds-stack">
              <span className="ds-label">Angara Steamers · Los Angeles</span>
              <h1 className="ds-display">
                Couch cleaning in Los Angeles that gets the dirt and stains out
              </h1>
              <p className="ds-lead">
                We clean your couch at your home. You know the price before we
                come.
              </p>
              <Stars />
            </div>
            <div id="get-price" className="scroll-mt-20">
              <LeadForm
                title="Get the exact price for your couch"
                button={BUTTON}
                idPrefix="top"
              />
            </div>
          </div>
          <VideoPlaceholder />
        </div>
      </section>

      {/* 2. Proof: real jobs, before and after */}
      <section className="ds-section bg-surface">
        <div className="ds-container ds-group">
          <SectionHead
            title="Couches we cleaned"
            lead="These photos are from our own jobs."
          />
          <div className="grid gap-8 md:grid-cols-2">
            <BeforeAfter
              couch="3-seat sofa"
              city="Huntington Beach"
              price={sofaPrice}
              before={
                <Image
                  src={HuntingtonBefore}
                  alt="Cream 3-seat sofa with brown stains on the back cushion before cleaning"
                  fill
                  sizes="(min-width: 768px) 280px, 50vw"
                  className="object-cover"
                />
              }
              after={
                <Image
                  src={HuntingtonAfter}
                  alt="The same cream 3-seat sofa in Huntington Beach after cleaning"
                  fill
                  sizes="(min-width: 768px) 280px, 50vw"
                  className="object-cover"
                />
              }
            />
            <BeforeAfter
              couch="Small L-shape, 3 to 4 seats"
              city="West Covina"
              price={smallLShapePrice}
              before={
                <Image
                  src={WestCovinaBefore}
                  alt="Light gray L-shaped couch with dried rings on the chaise before cleaning"
                  fill
                  sizes="(min-width: 768px) 280px, 50vw"
                  className="object-cover"
                />
              }
              after={
                <Image
                  src={WestCovinaAfter}
                  alt="The same light gray L-shaped couch in West Covina after cleaning"
                  fill
                  sizes="(min-width: 768px) 280px, 50vw"
                  className="object-cover"
                />
              }
            />
          </div>
          <Cta />
        </div>
      </section>

      {/* 3. The main fear, "it will not come out": the stain check */}
      <section className="ds-section">
        <div className="ds-container ds-stack max-w-2xl">
          <h2 className="ds-title">We check every stain before we start</h2>
          <p className="ds-body">
            Before he starts, the technician looks at every stain with you. He
            tells you which will come out, which will fade and which will
            stay.
          </p>
          <p className="ds-body font-semibold">
            If he says a stain will come out and it is still there at the end,
            that piece is free.
          </p>
        </div>
      </section>

      {/* 4. Pain point: "I tried myself and made it worse" */}
      <section className="ds-section bg-surface">
        <div className="ds-container grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="ds-group max-w-xl">
            <div className="ds-stack">
              <h2 className="ds-title">Tried it yourself?</h2>
              <p className="ds-body">
                A store spray often leaves a ring around the spot. It wets the
                top of the fabric, and the dirt stays inside.
              </p>
              <p className="ds-body">
                We wash the fabric with hot water and pull the water and the
                dirt back out. The photo shows one cushion with only half of
                it cleaned.
              </p>
            </div>
            <Cta />
          </div>
          <figure className="ds-stack">
            <Photo>
              <Image
                src={HuntingtonHalf}
                alt="Cream seat cushion with one half cleaned and a clear line between the clean and the dirty side"
                fill
                sizes="(min-width: 768px) 560px, 100vw"
                className="object-cover"
              />
            </Photo>
            <figcaption className="ds-small">
              One cushion, half cleaned. Huntington Beach.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 5. How it works */}
      <section className="ds-section">
        <div className="ds-container ds-group">
          <SectionHead title="How it works" />
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="ds-card ds-stack">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="ds-body font-bold">{step.title}</h3>
                <p className="ds-body text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Prices, with the clean-or-replace thought */}
      <section className="ds-section bg-surface">
        <div className="ds-container grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <div className="ds-group">
            <SectionHead
              title="What it costs"
              lead="You know what your couch cost. This is what it costs to clean it."
            />
            <div className="hidden md:block">
              <Cta />
            </div>
          </div>
          <div className="ds-group">
            <PriceList items={couchRows} />
            <div className="md:hidden">
              <Cta />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Reviews */}
      <section className="ds-section">
        <div className="ds-container ds-group">
          <div className="ds-stack">
            <h2 className="ds-title">What customers say</h2>
            <Stars />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((r) => (
              <ReviewCard key={r.userName} name={r.userName} text={r.text} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Questions */}
      <section className="ds-section bg-surface">
        <div className="ds-container ds-group">
          <SectionHead title="Questions" />
          <div className="max-w-2xl">
            <Questions items={questions} />
          </div>
        </div>
      </section>

      {/* 9. The form again */}
      <section className="ds-section">
        <div className="ds-container grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <SectionHead
            title="Get the exact price for your couch"
            lead="Send the form and we will text you. You reply with a photo and get your price."
          />
          <LeadForm title="Your details" button={BUTTON} idPrefix="bottom" />
        </div>
      </section>

      <LpFooter />
      <DsStickyBar formHref={FORM} button={BUTTON} />
    </div>
  );
}
