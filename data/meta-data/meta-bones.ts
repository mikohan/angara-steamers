import { LocationPage, StrapiResponse } from "../../types/index";
import { RichTextValue } from "@/types/common";
import { Metadata } from "next";
import OG_IMAGE from "@/public/images/og_image.jpg";
import { BUSINESS_CONFIG } from "@/data/business-config";
import { strapiMedia } from "@/lib/utils";
// -------------------------------------
// CONFIGURATION
// -------------------------------------

// -------------------------------------
// STRAPI INTERFACES
// -------------------------------------
// export interface StrapiResponse<T> {
//   data: T;
//   meta?: any;
//   error?: { status: number; name: string; message: string };
// }

// -------------------------------------
// SEO GENERATOR (Accepts StrapiResponse)
// -------------------------------------
import {
  aggregateRatingSchema,
  GoogleReviews,
  withReviews,
} from "@/lib/google-reviews";
export function generateWeaponsGradeSeo(
  response: StrapiResponse<LocationPage>,
  baseUrl: string,
  reviews?: GoogleReviews, // from getGoogleReviews(); the fallback numbers when omitted
) {
  const data = response.data[0];
  const canonical =
    baseUrl || `${process.env.NEXT_PUBLIC_COMPANY_WEBSITE}/${data.slug}`;

  // og_image is optional in Strapi: fall back to the site-wide default image.
  const ogImageUrl = data.og_image
    ? strapiMedia(data.og_image.url)
    : `${process.env.NEXT_PUBLIC_COMPANY_WEBSITE}${OG_IMAGE.src}`;

  // 1. Next.js Metadata
  const metadata: Metadata = {
    title: data.meta_title,
    description: data.meta_description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: data.meta_title,
      description: withReviews(data.meta_description, reviews),
      siteName: BUSINESS_CONFIG.business_name,
      images: [
        data.og_image
          ? {
              url: ogImageUrl,
              width: data.og_image.width,
              height: data.og_image.height,
              alt: data.og_image.alternativeText || data.meta_title,
            }
          : {
              url: ogImageUrl,
              width: OG_IMAGE.width,
              height: OG_IMAGE.height,
              alt: data.meta_title,
            },
      ],
    },
  };

  // 2. JSON-LD
  const rootSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${canonical}#business`,
    name: BUSINESS_CONFIG.business_name,
    slogan: BUSINESS_CONFIG.slogan,
    image: ogImageUrl,
    url: canonical,
    telephone: BUSINESS_CONFIG.phone,
    priceRange: "$$",
    knowsAbout: BUSINESS_CONFIG.knowsAbout ?? [],
    address: data.address
      ? {
          "@type": "PostalAddress",
          streetAddress: data.address.street,
          addressLocality: data.address.city,
          addressRegion: data.address.state,
          postalCode: data.address.zip,
          addressCountry: data.address.country,
        }
      : undefined,
    geo: data.map_component
      ? {
          "@type": "GeoCoordinates",
          latitude: data.map_component.latitude,
          longitude: data.map_component.longitude,
        }
      : undefined,
    openingHoursSpecification: BUSINESS_CONFIG.opening_hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
    })),
    // Data from API (via populated relations)

    // Building the Schema dynamically
    areaServed: [
      data.city_name && { "@type": "City", name: data.city_name },
      data.state?.name && { "@type": "State", name: data.state.name },
    ].filter(Boolean),
    sameAs: data.same_as ?? BUSINESS_CONFIG.same_as,
    aggregateRating: aggregateRatingSchema(reviews),
  };

  // 3. FAQ
  // Helper: flatten Strapi rich text into plain text
  const extractText = (value: RichTextValue): string => {
    if (!value) return "";
    if (typeof value === "string") return value;

    // Strapi rich text array
    if (Array.isArray(value)) {
      return value
        .map((block) => extractText(block.children || block.text || block))
        .join(" ")
        .trim();
    }

    // Rich text object
    if (typeof value === "object") {
      if (value.text) return value.text;
      if (value.children) return extractText(value.children);
    }

    return "";
  };

  // 3. FAQ
  const faqSchema =
    data.faq && data.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: data.faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: extractText(f.answer),
            },
          })),
        }
      : null;

  return {
    metadata,
    jsonLd: [rootSchema, faqSchema],
  };
}
