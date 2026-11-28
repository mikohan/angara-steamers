import { BUSINESS_CONFIG } from "@/data/business-config";

/**
 * A city page is live only when it is inside the service area AND has at least one
 * published job post. A city with no real job stays off the site (404, not listed,
 * not in the sitemap) and comes back by itself when the job bot publishes a job there.
 */
export function isLiveLocation(loc: {
  slug?: string;
  projects?: unknown[] | null;
}): boolean {
  if (!loc?.slug) return false;
  if (BUSINESS_CONFIG.hidden_locations.includes(loc.slug)) return false;
  return (loc.projects?.length ?? 0) > 0;
}
