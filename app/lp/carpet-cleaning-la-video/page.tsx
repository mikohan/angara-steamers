// Carpet landing page, version B: the site hero video on the first screen.
// Version A (photo) is /lp/carpet-cleaning-la.
// The page body lives in components/lp/carpet/CarpetLanding.tsx.
import { CarpetLanding } from "@/components/lp/carpet/CarpetLanding";
import { landingMetadata } from "@/components/lp/couch/metadata";

export const metadata = landingMetadata(
  "/lp/carpet-cleaning-la-video",
  "Carpet Cleaning in Los Angeles | Angara Steamers",
  "Carpet cleaning in Los Angeles that gets the dirt and stains out. Send a photo of your carpet and get the exact price.",
);

export default function Page() {
  return <CarpetLanding heroVideo />;
}
