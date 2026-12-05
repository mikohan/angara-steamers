// Landing page for the job "Get my couch clean again" (dirt and stains).
// Built from copies of the main page's blocks (components/lp/couch), fixed
// for spacing and with no borders, in the order of the customer story. Story blocks the main page does not have are written
// here in the same style. Plan: Notion "New lead campaign: one job to be done".
// Prices come from data/prices.ts, the same list as angarasteamers.com/prices.
import { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/lp/couch/Testimonials";
import { VideoReviews } from "@/components/lp/couch/VideoReviews";
import SafeShampoos from "@/components/lp/couch/SafeShampoos";
import { SectionWrapper } from "@/components/lp/couch/SectionWrapper";
import { FAQSection } from "@/components/lp/couch/FAQSection";
import { CTA } from "@/components/lp/couch/CTA";
import { PriceCard } from "@/components/lp/couch/PriceCard";
import { QuoteDialog } from "@/components/QuoteDialog";
import { ButtonShiny } from "@/components/common/ButtonShiny";
import { LpTopBar } from "@/components/lp/LpTopBar";
import { LpStickyBar } from "@/components/lp/couch/LpStickyBar";
import { LpCartBar } from "@/components/lp/couch/LpCartBar";
import { LpFooter } from "@/components/lp/couch/LpFooter";
import { prices } from "@/data/prices";
import HuntingtonBefore from "@/public/images/lp/couch/huntington-beach-before.webp";
import HuntingtonAfter from "@/public/images/lp/couch/huntington-beach-after.webp";
import HuntingtonHalfTall from "@/public/images/lp/couch/huntington-beach-half-cleaned-tall.webp";
import WestCovinaBefore from "@/public/images/lp/couch/west-covina-before.webp";
import WestCovinaAfter from "@/public/images/lp/couch/west-covina-after.webp";

const PATH = "/lp/couch-cleaning-los-angeles";
const TITLE = "Couch Cleaning in Los Angeles | Angara Steamers";
const DESCRIPTION =
  "Couch cleaning in Los Angeles that gets the dirt and stains out. Send a photo of your couch and get the exact price.";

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

// Same words as the buttons in the top bar and the bottom bar.
const BUTTON = "Get exact price";

// Real Google reviews that talk about a couch.
const COUCH_REVIEWS = ["Luis Ortiz", "Betsy Brooks", "Dias Sarbay"];

const couchPrices = prices.filter((p) =>
  ["Sofas", "L-Shaped Couch", "Large Sectional"].includes(p.category),
);

// Website price for one couch type. Fails the build if the list changes,
// so the page can never show a price that is not on the website.
function websitePrice(category: string, item: string): number {
  const found = prices.find((p) => p.category === category && p.item === item);
  if (!found) throw new Error(`Price not found: ${category} / ${item}`);
  return found.priceAfter;
}

const steps = [
  {
    title: "Send a photo",
    text: "Tap “Get exact price” and leave your number. We text you, and you reply with a photo of your couch.",
  },
  {
    title: "Get your exact price",
    text: "We send you the price for your couch. It does not change at your door.",
  },
  {
    title: "Pick the day and the time",
    text: "The technician comes to your home and cleans the couch there.",
  },
];

// The site's own main button, opening the site's own quote form.
function GetPriceButton() {
  return (
    <QuoteDialog>
      <ButtonShiny
        text={BUTTON}
        size="lg"
        className="rounded-full px-8 text-white text-lg font-bold"
      />
    </QuoteDialog>
  );
}

// Text next to a photo, in the look of the main page's sections.
function StoryBlock({
  title,
  children,
  image,
  alt,
  caption,
  flip = false,
}: {
  title: string;
  children: React.ReactNode;
  image: typeof HuntingtonBefore;
  alt: string;
  caption: string;
  flip?: boolean;
}) {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2 md:gap-12">
      <div className={flip ? "md:order-2" : undefined}>
        <h2 className="heading-h2">{title}</h2>
        <div className="mt-6 space-y-4 text-lg text-muted md:text-xl">
          {children}
        </div>
      </div>
      <figure className={flip ? "md:order-1" : undefined}>
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl shadow-2xl">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
      </figure>
    </div>
  );
}

function BeforeAfterPair({
  before,
  after,
  beforeAlt,
  afterAlt,
  couch,
  city,
  price,
}: {
  before: typeof HuntingtonBefore;
  after: typeof HuntingtonBefore;
  beforeAlt: string;
  afterAlt: string;
  couch: string;
  city: string;
  price: number;
}) {
  const photos = [
    { src: before, alt: beforeAlt, label: "Before" },
    { src: after, alt: afterAlt, label: "After" },
  ];
  return (
    <figure>
      <div className="grid grid-cols-2 gap-2">
        {photos.map((p) => (
          <div
            key={p.label}
            className="relative aspect-4/3 overflow-hidden rounded-2xl shadow-md"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(max-width: 768px) 50vw, 280px"
              className="object-cover"
            />
            <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">
              {p.label}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4">
        <span>
          <span className="block text-lg font-bold">{couch}</span>
          <span className="block text-sm text-muted">{city}</span>
        </span>
        <span className="text-2xl font-black text-primary">${price}</span>
      </figcaption>
    </figure>
  );
}

export default function CouchCleaningLandingPage() {
  const sofaPrice = websitePrice("Sofas", "3 seat Sofa");
  const smallLShapePrice = websitePrice("L-Shaped Couch", "3-4 Seater");

  return (
    <div className="mx-auto">
      <LpTopBar />

      {/* 1. First screen: the picture that makes a person see their own couch */}
      <section>
        <Hero
          className="max-w-6xl md:px-4"
          video={false}
          heroImage={HuntingtonHalfTall.src}
          showProcessButton={false}
          ctaText={BUTTON}
          header="Couch cleaning in Los Angeles that gets the dirt and stains out"
          subheader="This is one cushion with half of it cleaned. Send a photo of your couch and get the exact price."
        />
      </section>

      {/* 2. The situation: it happened slowly */}
      <section className="bg-primary/10 py-16 md:py-24">
        <StoryBlock
          title="It did not happen in one day"
          image={HuntingtonBefore}
          alt="Cream 3-seat sofa with brown stains on the back cushion"
          caption="A 3-seat sofa in Huntington Beach, before cleaning."
        >
          <p>
            Nobody spilled a glass of wine on it. It happened slowly. The kids
            ate on it and the dog slept on it, and you stopped seeing it.
          </p>
          <p>
            Then one day you looked at it, and it was not the couch you
            bought.
          </p>
        </StoryBlock>
      </section>

      {/* 3. The failed try */}
      <section className="py-16 md:py-24">
        <StoryBlock
          flip
          title="You already tried to fix it"
          image={WestCovinaBefore}
          alt="Light gray L-shaped couch with dried rings on the chaise"
          caption="Dried rings on a couch in West Covina, before cleaning."
        >
          <p>
            You used dish soap, a spray from the store or a small machine. The
            spot got wet and you waited. When it dried, there was a ring, and
            the ring was bigger than the stain.
          </p>
          <p>
            A spray wets the top of the fabric, and the dirt stays inside. We
            wash the fabric with hot water and pull the water and the dirt
            back out.
          </p>
        </StoryBlock>
      </section>

      {/* 4. The new couch thought, next to the prices */}
      <section className="bg-primary/10 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="heading-h2">Thinking about a new couch?</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">
            You know what your couch cost. This is what it costs to clean it.
          </p>
          <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {couchPrices.map((p) => (
              <div key={p.item} className="w-[78%] shrink-0 snap-center sm:w-auto">
                <PriceCard {...p} />
              </div>
            ))}
          </div>
          <LpCartBar />
        </div>
      </section>

      {/* 5. The fear, "it will not come out": the stain check */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="heading-h2">
            Afraid the stains will not come out?
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg text-muted md:text-xl">
            <p>
              Before he starts, the technician looks at every stain with you.
              He tells you which will come out, which will fade and which will
              stay.
            </p>
            <p className="font-bold text-foreground">
              If he says a stain will come out and it is still there at the
              end, that piece is free.
            </p>
          </div>
          <div className="mt-10 flex">
            <GetPriceButton />
          </div>
        </div>
      </section>

      {/* 6. Safe for kids and pets */}
      <SectionWrapper>
        <SafeShampoos />
      </SectionWrapper>

      {/* 7. Proof: real jobs, then reviews */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="heading-h2">Couches we cleaned</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">
            These photos are from our own jobs.
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <BeforeAfterPair
              before={HuntingtonBefore}
              after={HuntingtonAfter}
              beforeAlt="Cream 3-seat sofa with brown stains on the back cushion before cleaning"
              afterAlt="The same cream 3-seat sofa in Huntington Beach after cleaning"
              couch="3-seat sofa"
              city="Huntington Beach"
              price={sofaPrice}
            />
            <BeforeAfterPair
              before={WestCovinaBefore}
              after={WestCovinaAfter}
              beforeAlt="Light gray L-shaped couch with dried rings on the chaise before cleaning"
              afterAlt="The same light gray L-shaped couch in West Covina after cleaning"
              couch="Small L-shape, 3 to 4 seats"
              city="West Covina"
              price={smallLShapePrice}
            />
          </div>
        </div>
      </section>

      <SectionWrapper>
        <Testimonials only={COUCH_REVIEWS} />
      </SectionWrapper>

      <section className="py-16 md:py-24">
        <VideoReviews />
      </section>

      {/* 8. How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <h2 className="heading-h2">How it works</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex gap-4 rounded-2xl bg-background p-5 shadow-md md:block"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold md:mt-4">{s.title}</h3>
                <p className="mt-1 text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex">
          <GetPriceButton />
        </div>
      </section>

      {/* 9. Questions */}
      <FAQSection />

      {/* 10. The ask */}
      <CTA />

      <LpFooter />
      <LpStickyBar />
    </div>
  );
}
