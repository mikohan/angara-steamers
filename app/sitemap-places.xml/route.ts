/**
 * /sitemap-places.xml: every live city page, every job page and every blog article.
 *
 * Built from the CMS on request (1-hour cache), page by page, so new and
 * moved jobs show up here without a deploy. The build-time sitemap used to
 * list only the 25 jobs one Strapi request returned. next-sitemap lists this
 * file in sitemap.xml and robots.txt and leaves these URLs out of its own list.
 */
import { fetchStrapiAll } from "@/lib/strapi";
import { isLiveLocation } from "@/lib/live-locations";
import type { LocationPage, Project } from "@/types";
import { getArticles } from "@/lib/articles";

export const revalidate = 3600;

const SITE = (
  process.env.NEXT_PUBLIC_COMPANY_WEBSITE || "https://angarasteamers.com"
).replace(/\/$/, "");

function entry(path: string, lastmod?: string | null) {
  const date = lastmod
    ? `<lastmod>${new Date(lastmod).toISOString()}</lastmod>`
    : "";
  return `<url><loc>${SITE}${path}</loc>${date}</url>`;
}

export async function GET() {
  const [locations, projects, articles] = await Promise.all([
    fetchStrapiAll<LocationPage>("location-pages", {
      fields: ["slug", "updatedAt"],
      populate: { projects: { fields: ["slug"] } },
    }),
    fetchStrapiAll<Project>("projects", {
      fields: ["slug", "updatedAt"],
      populate: { location_page: { fields: ["slug"] } },
    }),
    getArticles(),
  ]);

  const urls = [
    ...locations
      .filter((l) => isLiveLocation(l))
      .map((l) => entry(`/locations/${l.slug}`, l.updatedAt)),
    ...projects
      .filter((p) => p.location_page?.slug && p.slug)
      .map((p) =>
        entry(`/projects/${p.location_page!.slug}/${p.slug}`, p.updatedAt),
      ),
    // Blog help articles (Strapi "article")
    ...articles.map((a) => entry(`/blog/${a.slug}`, a.updatedAt)),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
