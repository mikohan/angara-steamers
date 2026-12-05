// Carpet landing page for the new lead campaign (photo of the half-cleaned
// carpet on the first screen). The older carpet page at
// /lp/carpet-cleaning-los-angeles is a different page and is not changed.
// The page body lives in components/lp/carpet/CarpetLanding.tsx.
import { CarpetLanding } from "@/components/lp/carpet/CarpetLanding";
import { landingMetadata } from "@/components/lp/couch/metadata";

export const metadata = landingMetadata(
  "/lp/carpet-cleaning-la",
  "Carpet Cleaning in Los Angeles | Angara Steamers",
  "Carpet cleaning in Los Angeles that gets the dirt and stains out. Send a photo of your carpet and get the exact price.",
);

export default function Page() {
  return <CarpetLanding />;
}
