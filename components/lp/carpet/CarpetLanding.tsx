// Landing page for the job "Get my carpet clean again" (dirt, stains, pets).
// Same structure and the same blocks as the couch landing page
// (components/lp/couch), with carpet text, carpet prices and photos from our
// own carpet jobs. Plan: Notion "New lead campaign: one job to be done".
// Prices come from data/prices.ts, the same list as angarasteamers.com/prices.
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/lp/couch/Testimonials";
import { VideoReviews } from "@/components/lp/couch/VideoReviews";
import SafeShampoos from "@/components/lp/couch/SafeShampoos";
import { SectionWrapper } from "@/components/lp/couch/SectionWrapper";
import { FAQSection } from "@/components/lp/couch/FAQSection";
import { CTA } from "@/components/lp/couch/CTA";
import { PriceCard } from "@/components/lp/couch/PriceCard";
import { LpTopBar } from "@/components/lp/LpTopBar";
import { LpStickyBar } from "@/components/lp/couch/LpStickyBar";
import { LpCartBar } from "@/components/lp/couch/LpCartBar";
import { LpFooter } from "@/components/lp/couch/LpFooter";
import {
  BeforeAfterPair,
  GetPriceButton,
  StoryBlock,
} from "@/components/lp/couch/CouchLanding";
import { prices } from "@/data/prices";
import { fetchStrapi } from "@/lib/strapi";
import { ServicePage, StrapiResponse } from "@/types";
import HalfCleanedTall from "@/public/images/lp/carpet/playa-del-rey-half-cleaned-tall.webp";
import WalkingPath from "@/public/images/lp/carpet/playa-del-rey-walking-path.webp";
import PinkMarks from "@/public/images/lp/carpet/playa-del-rey-pink-marks.webp";
import StairsBefore from "@/public/images/lp/carpet/marina-del-rey-stairs-before.webp";
import StairsAfter from "@/public/images/lp/carpet/marina-del-rey-stairs-after.webp";
import HallwayBefore from "@/public/images/lp/carpet/marina-del-rey-hallway-before.webp";
import HallwayAfter from "@/public/images/lp/carpet/marina-del-rey-hallway-after.webp";
import { TrustSection } from "@/components/trust/TrustSection";

// Same words as the buttons in the top bar and the bottom bar.
const BUTTON = "Get exact price";

// Real Google reviews that talk about carpet.
const CARPET_REVIEWS = ["Blanka Dominguez", "Bankroll Bombshell", "Brianna Villa"];

const carpetPrices = prices.filter((p) =>
  ["Carpets", "Area Rugs"].includes(p.category),
);

const steps = [
  {
    title: "Send a photo",
    text: "Tap “Get exact price” and leave your number. We text you, and you reply with the number of rooms and a photo of the carpet.",
  },
  {
    title: "Get your exact price",
    text: "We send you the price for your carpet. It does not change at your door.",
  },
  {
    title: "Pick the day and the time",
    text: "The technician comes to your home and cleans the carpet there.",
  },
];

// The carpet questions from the CMS, the same ones as on the carpet service page.
async function getCarpetQuestions() {
  try {
    const res: StrapiResponse<ServicePage> = await fetchStrapi("service-pages", {
      filters: { slug: { $eq: "carpet-cleaning" } },
      populate: { faq: true },
    });
    return res?.data?.[0]?.faq || [];
  } catch {
    return [];
  }
}

// heroVideo: false shows the half-cleaned carpet photo, true shows the
// site's own hero video. The rest of the page is the same on both routes.
export async function CarpetLanding({
  heroVideo = false,
}: {
  heroVideo?: boolean;
}) {
  const questions = await getCarpetQuestions();

  return (
    <div className="mx-auto">
      <LpTopBar />

      {/* 1. First screen: the picture that makes a person see their own carpet */}
      <section>
        <Hero
          className="max-w-6xl md:px-4"
          video={heroVideo}
          heroImage={HalfCleanedTall.src}
          showProcessButton={false}
          ctaText={BUTTON}
          header="Carpet cleaning in Los Angeles that gets the dirt and stains out"
          subheader={
            heroVideo
              ? "Watch how we clean. Send a photo of your carpet and get the exact price."
              : "This is one carpet with half of it cleaned. Send a photo of your carpet and get the exact price."
          }
        />
      </section>
      {/* Trust section right after the hero (Vlad, Dec 16, 2026) */}
      <TrustSection />

      {/* 2. The situation: it happened slowly */}
      <section className="bg-primary/10 py-16 md:py-24">
        <StoryBlock
          title="It did not happen in one day"
          image={WalkingPath}
          alt="Living room carpet with a dark path where people walk"
          caption="A living room in Playa del Rey. The dark path is where people walk every day."
        >
          <p>
            Nobody spilled anything big on it. It happened slowly. People
            walked the same way every day, the kids played on it and the dog
            slept on it, and you stopped seeing it.
          </p>
          <p>
            Then one day you looked at the path from the door to the couch,
            and it was darker than the rest of the carpet.
          </p>
        </StoryBlock>
      </section>

      {/* 3. The failed try */}
      <section className="py-16 md:py-24">
        <StoryBlock
          flip
          title="You already tried to fix it"
          image={PinkMarks}
          alt="White carpet with pink marks before cleaning"
          caption="Pink marks on a white carpet in Playa del Rey, before cleaning."
        >
          <p>
            You vacuumed. You used a spray from the store or a small machine.
            The spot looked better while it was wet. When it dried, it came
            back.
          </p>
          <p>
            A vacuum takes the dust from the top, and the dirt stays deep in
            the carpet. We wash the carpet and pull the water and the dirt
            back out.
          </p>
        </StoryBlock>
      </section>

      {/* 4. The new carpet thought, next to the prices */}
      <section className="bg-primary/10 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="heading-h2">Thinking about new carpet?</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">
            You know what new carpet costs. This is what it costs to clean
            the carpet you have.
          </p>
          <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {carpetPrices.map((p) => (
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
              stay. You decide before you pay.
            </p>
            <p className="font-bold text-foreground">
              Before he leaves, you walk the room together. Point at any spot,
              and he goes over it again right then.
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
          <h2 className="heading-h2">Carpets we cleaned</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">
            These photos are from our own jobs. The carpet in the second
            photo of each pair is still damp, so it looks darker.
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <BeforeAfterPair
              tall
              before={StairsBefore}
              after={StairsAfter}
              beforeAlt="Carpeted stairs before cleaning"
              afterAlt="The same carpeted stairs in Marina del Rey right after cleaning"
              afterLabel="After, still damp"
              couch="Stairs"
              city="Marina del Rey"
            />
            <BeforeAfterPair
              tall
              before={HallwayBefore}
              after={HallwayAfter}
              beforeAlt="Hallway carpet before cleaning"
              afterAlt="The same hallway carpet in Marina del Rey right after cleaning"
              afterLabel="After, still damp"
              couch="Hallway"
              city="Marina del Rey"
            />
          </div>
        </div>
      </section>

      <SectionWrapper>
        <Testimonials only={CARPET_REVIEWS} />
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

      {/* 9. Questions: shown only when the CMS returns the carpet questions */}
      {questions.length > 0 && <FAQSection items={questions} />}

      {/* 10. The ask */}
      <CTA title="Send a photo of your carpet. Get the exact price." />

      <LpFooter />
      <LpStickyBar />
    </div>
  );
}
