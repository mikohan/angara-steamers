import { HeroAbout } from "@/components/HeroAbout";
import { Breadcrumbs } from "@/components/common/BreadCrumbs";
import MeVasya from "@/public/images/me_vasya.webp";
import { Problem } from "@/components/Problem";
import { VideoReviews } from "@/components/oldComponents/VideoReviews";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { Prices } from "@/components/Prices";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Angara Steamers | Expert Upholstery & Carpet Cleaning",
  description:
    "Angara Steamers pulls dirt and odor out of couches so they look new again, at a fixed price, paid only after you see the result. Insured, bonded, IICRC certified technicians in Los Angeles.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Angara Steamers | Expert Upholstery & Carpet Cleaning",
    description:
      "Couch and carpet cleaning in Los Angeles since 2023. Fixed price, pay after you see the result, free re-clean.",
    url: "/about",
    siteName: "Angara Steamers",
    type: "website",
    images: [
      {
        url: "/images/og_image.webp",
        width: 1200,
        height: 630,
        alt: "Angara Steamers Professional Upholstery Cleaning",
      },
    ],
  },
};

export default function AboutPage() {
  // Inside ServicePagePage component
  const breadcrumbSegments = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
  ];
  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 md:px-0">
        <Breadcrumbs className="mt-8" segments={breadcrumbSegments} />
        <HeroAbout
          video="/videos/land_process_720.mp4"
          video_webm="/videos/land_process_720.webm"
          poster={MeVasya.src}
        />
      </div>
      <SectionWrapper>
        <section>
          <Problem />
        </section>
      </SectionWrapper>

      <section className="pb-16">
        <VideoReviews />
      </section>
      <section>
        <Prices />
      </section>
    </main>
  );
}
