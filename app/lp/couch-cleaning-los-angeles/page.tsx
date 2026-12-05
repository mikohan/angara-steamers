// Couch landing page, version A: photo of the half-cleaned cushion on the first screen.
// The page body lives in components/lp/couch/CouchLanding.tsx.
import { CouchLanding } from "@/components/lp/couch/CouchLanding";
import { couchLandingMetadata } from "@/components/lp/couch/metadata";

export const metadata = couchLandingMetadata("/lp/couch-cleaning-los-angeles");

export default function Page() {
  return <CouchLanding />;
}
