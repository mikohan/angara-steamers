import { OwnerBlock } from "@/components/trust/OwnerBlock";
import { VideoReviews } from "@/components/oldComponents/VideoReviews";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/Testimonials";
import { WhyUs } from "@/components/oldComponents/WhyUs";
import GoogleMap from "@/components/GoogleMap";
import { WaveDivider } from "@/components/common/WaveDivider";
import SafeShampoos from "@/components/SafeShampoos";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { Metadata } from "next";
import { LogoTicker } from "@/components/LogoTicker";
import { TrustSection } from "@/components/trust/TrustSection";
import { PriceCalculator } from "@/components/quote/PriceCalculator";
import { CarpetSliderPerks } from "@/components/games/CarpetSliderPerks";
import { CTA } from "@/components/CTA";
import { FAQSection } from "@/components/FAQSection";
import { HOME_FAQ } from "@/data/faq-home";
import { HERO_TEST, HOME_HEADLINE_ID, headlineById } from "@/data/lab";
import {
  aggregateRatingSchema,
  getGoogleReviews,
  withReviews,
} from "@/lib/google-reviews";

// Home hero text from data/lab.ts. While a test runs (HERO_TEST), the Hero shows the test versions instead.
const homeHero = HERO_TEST ? undefined : headlineById(HOME_HEADLINE_ID);

export async function generateMetadata(): Promise<Metadata> {
  const reviews = await getGoogleReviews();
  return {
    title:
      "Couch & Carpet Cleaning in Los Angeles | Angara Steamers",
    description:
      "We pull dirt and odor out of couches and carpets in Los Angeles so they look new again. Fixed price, pay after you see the result, free re-clean. Insured, bonded, IICRC certified.",
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_COMPANY_WEBSITE || "https://angarasteamers.com",
    ),
    openGraph: {
      title: "Angara Steamers | Couch & Carpet Cleaning in Los Angeles",
      description: withReviews(
        "Couch and carpet cleaning in Los Angeles. Fixed price, pay after you see the result, free re-clean.",
        reviews,
      ),
      url: process.env.NEXT_PUBLIC_COMPANY_WEBSITE,
      siteName: process.env.NEXT_PUBLIC_COMPANY_NAME,
      images: [
        {
          url: "/images/og_image.webp",
          width: 1200,
          height: 630,
          alt: "Angara Steamers Professional Upholstery Cleaning",
        },
      ],
      type: "website",
    },
  };
}

export default async function HomePage() {
  const reviews = await getGoogleReviews();
  return (
    <div className="mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HOME_FAQ.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: process.env.NEXT_PUBLIC_COMPANY_NAME,
            image: "https://angarasteamers.com/images/og_image.jpg",
            url: process.env.NEXT_PUBLIC_COMPANY_WEBSITE,
            telephone: process.env.NEXT_PUBLIC_COMPANY_PHONE,
            email: process.env.NEXT_PUBLIC_COMPANY_EMAIL,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Los Angeles",
              addressRegion: "CA",
              addressCountry: "US",
            },
            areaServed: [
              { "@type": "AdministrativeArea", name: "Los Angeles County, CA" },
              { "@type": "City", name: "Los Angeles" },
            ],
            priceRange: "$$",
            sameAs: [
              process.env.NEXT_PUBLIC_COMPANY_IG,
              process.env.NEXT_PUBLIC_COMPANY_FB,
              process.env.NEXT_PUBLIC_COMPANY_YT,
              process.env.NEXT_PUBLIC_COMPANY_GMB,
            ].filter(Boolean),
            aggregateRating: aggregateRatingSchema(reviews),
          }),
        }}
      />
      <section className="px-4">
        <Hero
          video={true}
          showTrustLine
          abTest
          header={homeHero?.headline}
          subheader={homeHero?.subheader}
          priceShortcut="price-calculator"
        />
      </section>
      <section className="my-8 md:my-16 bg-linear-180 from-transparent via-primary/12 to-transparent py-16 md:py-20">
        <LogoTicker />
      </section>
      <section className="py-8 md:py-16">
        <CarpetSliderPerks />
      </section>
      <TrustSection />

      <section className="relative pt-32 pb-32">
        <div className="absolute top-0 left-0 -z-10 h-[30%] w-full bg-linear-180 from-primary/10 to-background"></div>
        <div className="absolute bottom-0 left-0 -z-10 h-[30%] w-full bg-linear-180 from-background to-primary/10"></div>
        <WaveDivider position="top" fill="var(--color-background)" />
        <WaveDivider position="bottom" fill="var(--color-background)" />
        <Testimonials />
      </section>

      {/* Price calculator after the testimonials: trust, then real customers, then the price (Vlad, Dec 16, 2026).
          The hero link "See your price in 30 seconds" jumps here. */}
      <section className="py-16 md:py-24">
        <PriceCalculator />
      </section>

      <OwnerBlock />
      <section className="py-32 mx-auto max-w-7xl px-4">
        <GoogleMap lat={33.9792} lng={-118.4138} zoom={14} />
      </section>

      <section className="space-y-4">
        <WhyUs />
      </section>
      <SectionWrapper>
        <SafeShampoos />
      </SectionWrapper>
      <section className="mb-16">
        <VideoReviews />
      </section>
      <FAQSection />
      <section className="max-w-6xl mx-auto mb-16">
        <CTA showTrust />
      </section>
    </div>
  );
}
