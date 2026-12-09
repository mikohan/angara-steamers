// Body of the NEW couch landing pages: /lp/sofa-couch-shampoo (photo) and
// /lp/sofa-couch-shampoo-video (video). The older couch pages
// (/lp/couch-cleaning-los-angeles and its video version) are not changed.
//
// Look: the same blocks and the same type classes as the existing couch page
// (heading-h2, gray lead text, white cards with a soft shadow, the site button).
// Text: agreed with Vlad on Dec 8 and 9, 2026. It lives on the Notion page
// "Couch landing page: sections and text (working page)". Change it there first.
// Prices come from data/prices.ts, the same list as angarasteamers.com/prices.
import Image from "next/image";
import { Check } from "lucide-react";
import { LpHero } from "@/components/lp/couch-shampoo/LpHero";
import { Reviews } from "@/components/lp/couch-shampoo/Reviews";
import { VideoReviews } from "@/components/lp/couch-shampoo/VideoReviews";
import { CTA } from "@/components/lp/couch-shampoo/CTA";
import { LpFooter } from "@/components/lp/couch-shampoo/LpFooter";
import {
  BeforeAfterPair,
  GetPriceButton,
} from "@/components/lp/couch/CouchLanding";
import SafeShampoos from "@/components/lp/couch/SafeShampoos";
import { SectionWrapper } from "@/components/lp/couch/SectionWrapper";
import { FAQSection } from "@/components/lp/couch/FAQSection";
import { PriceCard } from "@/components/lp/couch/PriceCard";
import { LpStickyBar } from "@/components/lp/couch/LpStickyBar";
import { LpCartBar } from "@/components/lp/couch/LpCartBar";
import { LpTopBar } from "@/components/lp/couch-shampoo/LpTopBar";
import { prices } from "@/data/prices";
import { COUCH_SHAMPOO_FAQ } from "@/data/faq-couch-shampoo-lp";
import { getGoogleReviews, ratingLabel, starsLine } from "@/lib/google-reviews";
import HuntingtonBefore from "@/public/images/lp/couch/huntington-beach-before.webp";
import HuntingtonAfter from "@/public/images/lp/couch/huntington-beach-after.webp";
import HuntingtonHalfTall from "@/public/images/lp/couch/huntington-beach-half-cleaned-tall.webp";
import WestCovinaBefore from "@/public/images/lp/couch/west-covina-before.webp";
import WestCovinaAfter from "@/public/images/lp/couch/west-covina-after.webp";
import TeamPhoto from "@/public/oldMedia/couch/me-vasya-bottom.png";

// Same words as the buttons in the top bar and the bottom bar.
const BUTTON = "Get exact price";

// The row of customer photos in the hero shows three faces.
const HERO_FACES = 3;

const GUARANTEE = "Don’t like the result? We clean it again, free.";

const DEFAULT_CITY = "Los Angeles";

// The city in the headline comes from the ad link (?city=Santa+Monica).
// Any city is allowed (Vlad, Dec 8, 2026); only the characters are cleaned.
export function cityFromLink(raw: string | string[] | undefined): string {
  const value = (Array.isArray(raw) ? raw[0] : raw) ?? "";
  const clean = value
    .replace(/[^A-Za-z .']/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40)
    .trim();
  if (!clean) return DEFAULT_CITY;
  return clean
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

const couchPrices = prices.filter((p) =>
  ["Sofas", "L-Shaped Couch", "Large Sectional"].includes(p.category),
);

// The lowest couch price on the website, for "from $X" on the first screen.
const FROM_PRICE = Math.min(...couchPrices.map((p) => p.priceAfter));

// Word for word from Google reviews of Angara Steamers.
const REVIEW_QUOTES = [
  {
    name: "Meeso Chang",
    text: "I thought they were going to spend 30 min doing minimal work but nope. He spent two hours going over each section over and over and over.",
  },
  {
    name: "Razina Natalwala",
    text: "They showed up right on time and really went the extra mile on some stubborn spots and kid messes.",
  },
  {
    name: "Alex Cornejo",
    text: "This was our second time having our sofa and area rugs cleaned. They looked great both times.",
  },
];

// One line under each video review, in the customer's own words.
const VIDEO_CAPTIONS = [
  "Look at this couch. It’s super clean.",
  "Smells wonderful. It looks like when I first unwrapped it.",
  "They did a great job on my couches. Highly recommended.",
];

// Lines that are true today. Add "Certified in carpet and upholstery cleaning."
// when the certificate is issued and "Background checked." when the check is done.
const TEAM_TRUST = [
  "Insured and bonded.",
  "Always in uniform and shoe covers.",
  "Arrives at the time you picked.",
  "The same technician from start to finish.",
];

const INCLUDED = [
  {
    title: "360° cleaning.",
    text: "Seats, every side of the cushions, the back, the sides and under the cushions.",
  },
  {
    title: "Stain treatment.",
    text: "Every stain is treated before the wash.",
  },
  {
    title: "Shampoo and rinse.",
    text: "We scrub the shampoo in. Then we rinse with water and pull the shampoo and the dirt out.",
  },
  {
    title: "Floor protection.",
    text: "Drop cloths on your floor and shoe covers on our feet.",
  },
  {
    title: "Re-clean guarantee.",
    text: GUARANTEE,
  },
];

// Paid add-ons from the website price list.
const EXTRAS = [
  { name: "Drying fans", price: 49 },
  { name: "Pet hair removal", price: 50 },
  { name: "Pill removal", price: 50 },
];

const steps = [
  {
    title: "Leave your number.",
    text: "We text you in minutes.",
  },
  {
    title: "Get your exact price.",
    text: "Tell us how many seats your couch has, or send a photo. Whatever is easier for you.",
  },
  {
    title: "Pick a day and a time.",
    text: "The technician comes to your home.",
  },
];

// heroVideo: false shows the half-cleaned cushion photo, true shows the
// site's own hero video. city: the city for the headline, from the ad link.
export async function CouchShampooLanding({
  heroVideo = false,
  city = DEFAULT_CITY,
}: {
  heroVideo?: boolean;
  city?: string;
}) {
  // Rating and review count from the Google Business Profile, refreshed daily.
  const reviews = await getGoogleReviews();
  const STARS_LINE = starsLine(reviews);
  const moreReviewers = Math.max(reviews.count - HERO_FACES, 0);

  return (
    <div className="mx-auto">
      <LpTopBar />

      {/* 1. First screen. The review line is the site's own: customer photos,
          five stars and the rating (Vlad, Dec 9, 2026).
          data-google-reviews says where the numbers came from: "live" or "fallback". */}
      <section data-google-reviews={reviews.live ? "live" : "fallback"}>
        <LpHero
          className="max-w-6xl md:px-4"
          video={heroVideo}
          heroImage={HuntingtonHalfTall.src}
          showProcessButton={false}
          ctaText={BUTTON}
          rating={ratingLabel(reviews.rating)}
          avatarsExtra={moreReviewers > 0 ? `+${moreReviewers}` : undefined}
          header={`Sofa and Couch Shampoo at Your Home in ${city}`}
          subheader={`We wash the stains, the dirt and the smell out. Fixed price, from $${FROM_PRICE}. ${GUARANTEE}`}
          ctaNote="We text you in minutes."
          tags={["Safe for kids and pets", "Insured and bonded"]}
        />
      </section>

      {/* 2. Before and after: the look of "Couches we cleaned", with no prices */}
      <section className="bg-primary/10 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="heading-h2">
            The same couch, before and after one visit.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">
            Every photo is from our own jobs.
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <BeforeAfterPair
              before={HuntingtonBefore}
              after={HuntingtonAfter}
              beforeAlt="Cream 3-seat sofa with brown stains on the back cushion before cleaning"
              afterAlt="The same cream 3-seat sofa in Huntington Beach after cleaning"
              couch="Brown stains on a cream sofa"
              city="Huntington Beach"
            />
            <BeforeAfterPair
              before={WestCovinaBefore}
              after={WestCovinaAfter}
              beforeAlt="Light gray L-shaped couch with dried rings on the chaise before cleaning"
              afterAlt="The same light gray L-shaped couch in West Covina after cleaning"
              couch="Dried rings on a gray sectional"
              city="West Covina"
            />
          </div>
          <div className="mt-10 flex">
            <GetPriceButton />
          </div>
        </div>
      </section>

      {/* 3. Reviews: Google review phrases, then video reviews */}
      <section className="py-16 md:py-24">
        <Reviews
          title="What customers say after we clean their couch."
          subtitle={`${STARS_LINE}.`}
          items={REVIEW_QUOTES}
        />
        <div className="mt-4">
          <VideoReviews title={null} subtitle={null} captions={VIDEO_CAPTIONS} />
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl px-4">
          <GetPriceButton />
        </div>
      </section>

      {/* 4. Our team */}
      <section className="bg-primary/10 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="heading-h2">Our team.</h2>
            <ul className="mt-6 space-y-3 text-lg md:text-xl">
              {TEAM_TRUST.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <Check className="mt-1.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <figure className="mt-8 rounded-2xl bg-background p-5 shadow-md">
              <blockquote className="leading-6">
                “Their communication was prompt and professional, and Vas did
                a fantastic job cleaning my couch.”
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted">
                Kevin Kim, Google review
              </figcaption>
            </figure>
            <div className="mt-10 flex">
              <GetPriceButton />
            </div>
          </div>
          <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl">
            <Image
              src={TeamPhoto}
              alt="The Angara Steamers team in uniform"
              sizes="(max-width: 768px) 100vw, 560px"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. Fixed price guarantee: what is in the price, and what costs extra.
          Desktop: two panels side by side. Phones: one card, like a receipt,
          with the included items on top and the add-ons under a dashed line. */}
      <section id="fixed-price" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="heading-h2">Fixed price guarantee.</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">
            We set your price before the visit. That is the price you pay. It
            does not change at your door.
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl bg-background shadow-md md:grid md:grid-cols-5 md:gap-6 md:overflow-visible md:rounded-none md:bg-transparent md:shadow-none">
            {/* Included */}
            <div className="p-5 md:col-span-3 md:rounded-2xl md:bg-background md:p-8 md:shadow-md">
              <h3 className="text-sm font-bold uppercase tracking-wide text-primary">
                Included in your price
              </h3>
              <ul className="mt-4 divide-y divide-foreground/10">
                {INCLUDED.map((item) => (
                  <li key={item.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                      <Check className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <h4 className="text-lg font-bold">{item.title}</h4>
                      <p className="mt-1 text-muted">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Add-ons */}
            <div className="border-t-2 border-dashed border-foreground/20 bg-primary/5 p-5 md:col-span-2 md:self-start md:rounded-2xl md:border-2 md:p-8">
              <h3 className="text-sm font-bold uppercase tracking-wide text-muted">
                Add-ons, only if you ask
              </h3>
              <ul className="mt-4 divide-y divide-foreground/10">
                {EXTRAS.map((e) => (
                  <li
                    key={e.name}
                    className="flex items-baseline justify-between gap-4 py-4 first:pt-0"
                  >
                    <span className="text-lg font-bold">{e.name}</span>
                    <span className="text-xl font-black tabular-nums text-foreground">
                      +${e.price}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-sm text-muted">
                Your couch dries on its own in 5 to 10 hours. Fans make it
                faster.
              </p>
            </div>
          </div>

          <p className="mt-8 text-lg font-bold text-foreground md:text-xl">
            You pay after the job, when you have seen the couch.
          </p>
          <div className="mt-10 flex">
            <GetPriceButton />
          </div>
        </div>
      </section>

      {/* 6. The new couch thought, next to the prices */}
      <section className="bg-primary/10 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="heading-h2">
            Thinking about a new couch? See what it costs to clean this one.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">
            “It was dirty from spills and food stains and now it looks brand
            new.”
          </p>
          <p className="mt-2 text-sm text-muted">
            Micaela Garza, Google review
          </p>
          <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {couchPrices.map((p) => (
              <div key={p.item} className="w-[78%] shrink-0 snap-center sm:w-auto">
                <PriceCard {...p} />
              </div>
            ))}
          </div>
          <LpCartBar />
          <p className="mt-8 max-w-2xl text-lg text-muted md:text-xl">
            Not sure which one is yours? Leave your number and we text you the
            exact price.
          </p>
          <div className="mt-6 flex">
            <GetPriceButton />
          </div>
        </div>
      </section>

      {/* 7. Re-clean guarantee */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="heading-h2">{GUARANTEE}</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg text-muted md:text-xl">
            <p>
              Look at your couch after the cleaning. If you are not happy with
              any part of it, tell us. We clean it again.
            </p>
            <p className="font-bold text-foreground">
              You pay after you have seen the couch.
            </p>
          </div>
          <div className="mt-10 flex">
            <GetPriceButton />
          </div>
        </div>
      </section>

      {/* 8. Safe for kids and pets */}
      <SectionWrapper>
        <SafeShampoos />
      </SectionWrapper>

      {/* 9. How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <h2 className="heading-h2">Three steps to a clean couch.</h2>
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

      {/* 10. Questions */}
      <FAQSection items={COUCH_SHAMPOO_FAQ} />

      {/* 11. The ask */}
      <CTA
        title="Get the exact price for your couch."
        subtitle={`Fixed price. ${GUARANTEE}`}
        buttonNote="We text you in minutes."
      />

      <LpFooter finePrint="Re-clean guarantee: if you don’t like the result, tell us and we clean the same item again at no charge." />
      <LpStickyBar />
    </div>
  );
}
