// Shared title and description for the couch landing pages (not indexed).
import { Metadata } from "next";

const TITLE = "Couch Cleaning in Los Angeles | Angara Steamers";
const DESCRIPTION =
  "Couch cleaning in Los Angeles that gets the dirt and stains out. Send a photo of your couch and get the exact price.";

export function couchLandingMetadata(path: string): Metadata {
  return {
    robots: { index: false, follow: false },
    title: TITLE,
    description: DESCRIPTION,
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_COMPANY_WEBSITE || "https://angarasteamers.com",
    ),
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${process.env.NEXT_PUBLIC_COMPANY_WEBSITE}${path}`,
      siteName: process.env.NEXT_PUBLIC_COMPANY_NAME,
      images: [{ url: "/images/og_image.webp", width: 1200, height: 630 }],
      type: "website",
    },
  };
}
