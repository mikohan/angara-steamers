// New couch landing page, version A: photo of the half-cleaned cushion on the first screen.
// The page body lives in components/lp/couch-shampoo/CouchShampooLanding.tsx.
// The city in the headline comes from the ad link: ?city=Santa+Monica.
import {
  CouchShampooLanding,
  cityFromLink,
} from "@/components/lp/couch-shampoo/CouchShampooLanding";
import { couchShampooMetadata } from "@/components/lp/couch-shampoo/metadata";

export const metadata = couchShampooMetadata("/lp/sofa-couch-shampoo");

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ city?: string | string[] }>;
}) {
  const { city } = await searchParams;
  return (
    <CouchShampooLanding city={cityFromLink(city)} />
  );
}
