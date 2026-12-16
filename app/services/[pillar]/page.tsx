import { Breadcrumbs } from "@/components/common/BreadCrumbs";
import { CTA } from "@/components/CTA";
import { LogoTicker } from "@/components/LogoTicker";
import { Hero } from "@/components/Hero";
import { ServiceGrid } from "@/components/ServiseGrid";
import { Testimonials } from "@/components/Testimonials";
import { generateHubSeo } from "@/data/meta-data/meta-services";
import { getGoogleReviews } from "@/lib/google-reviews";
import { fetchStrapi } from "@/lib/strapi";
import { StrapiResponse, ServiceHub } from "@/types";
import { notFound } from "next/navigation";
import { WaveDivider } from "@/components/common/WaveDivider";
import { CarpetSliderPerks } from "@/components/games/CarpetSliderPerks";

interface PageProps {
  params: { pillar: string };
}
//Static params generation
export async function generateStaticParams() {
  const services: StrapiResponse<ServiceHub> = await fetchStrapi(
    "service-hubs",
    {
      fields: ["slug"],
    },
  );

  const paths = services.data.map((item: ServiceHub) => ({
    pillar: item.slug,
  }));
  // console.log("GENERATING STATIC PATHS:", paths);
  return paths;
}

// Generate metaData
export async function generateMetadata({ params }: PageProps) {
  const { pillar } = await params;

  try {
    const response: StrapiResponse<ServiceHub> = await fetchStrapi(
      "service-hubs",
      {
        filters: { slug: { $eq: pillar } },
        populate: ["service_pages"],
      },
    );

    if (!response?.data?.length) {
      return { title: "Page Not Found" };
    }

    const baseUrl = `${process.env.NEXT_PUBLIC_COMPANY_WEBSITE}/services/${pillar}`;
    const { metadata } = generateHubSeo(
      response,
      baseUrl,
      await getGoogleReviews(),
    );
    return metadata;
  } catch (error) {
    console.error("Metadata fetch failed for:", pillar, error);
    // Return default metadata so the page still builds even if Strapi is unhappy
    return { title: "Our Services | Angara Steamers" };
  }
}

// Page itself code

export default async function ServicesPage({
  params,
}: {
  params: { pillar: string };
}) {
  const { pillar } = await params;
  // console.log(pillar);
  // 2. Fetch only the data for THIS specific pillar
  // This acts as your "existence check"
  const getQuery = (pillar: string) => ({
    filters: { slug: { $eq: pillar } },
    populate: ["service_pages", "service_pages.hero_image"],
  });
  const response: StrapiResponse<ServiceHub> = await fetchStrapi(
    "service-hubs",
    getQuery(pillar),
  );

  // 3. If no hub exists with this slug, return 404 immediately
  if (!response?.data?.length) {
    notFound();
  }

  const servicesData = await response.data[0];

  const baseUrl = `${process.env.NEXT_PUBLIC_COMPANY_WEBSITE}/services/${pillar}`;
  const { jsonLd } = generateHubSeo(
    response,
    baseUrl,
    await getGoogleReviews(),
  );

  const breadcrumbSegments = [
    { label: "Home", path: "/" },
    // { label: "Services", path: "/services" },
    {
      label: servicesData.title || "Category",
      path: `/services/${pillar}`,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <section className="px-4 mx-auto max-w-7xl">
          <Breadcrumbs className="mt-8" segments={breadcrumbSegments} />
          <Hero video showTrustLine />
        </section>

        <section>{/* <pre>{JSON.stringify(jsonLd, null, 2)}</pre> */}</section>
        <section className="relative bg-linear-180 from-primary/5 via-primary/15 to-primary/5 py-20 md:py-24 mb-16">
          <WaveDivider position="top" fill="var(--color-background)" />
          <WaveDivider position="bottom" fill="var(--color-background)" />
          <LogoTicker />
        </section>
        <section>
          <CarpetSliderPerks />
        </section>
        <section className="relative">
          <div className="absolute bottom-0 left-0 -z-10 h-[30%] w-full bg-linear-180 from-background to-primary/10"></div>
          <WaveDivider position="bottom" fill="var(--color-background)" />
          <div className="px-4 max-w-7xl mx-auto mb-16 pb-32">
            {/* Pass the array directly to the Grid component */}
            <h2 className="heading-h2 text-center py-8 md:py-16">
              Related Professional Services
            </h2>
            <ServiceGrid
              services={servicesData.service_pages}
              parentSlug={pillar}
            />
          </div>
        </section>
        <section className="px-4 my-16 max-w-7xl mx-auto">
          <Testimonials />
        </section>
        <section className="px-4 max-w-5xl mx-auto my-32">
          <CTA showTrust />
        </section>
      </main>
    </>
  );
}
