/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl:
    process.env.NEXT_PUBLIC_COMPANY_WEBSITE ?? "https://angarasteamers.com", // Replace with your actual domain
  generateRobotsTxt: true,
  // Optional: Add other settings here
  exclude: [
    "/admin/*",
    "/test",
    "/booking/*",
    "/styleguide",
    "/lab",
    "/cart",
    "/thank-you",
    "/locations/riverside",
    "/locations/rancho-cucamonga",
    // Job and city pages come from the CMS and change daily. They are listed
    // in /sitemap-places.xml (built on request), so the build-time list never
    // goes stale or stops at one page of CMS results.
    "/projects/*",
    "/blog/*",
    "/locations/*",
    "/sitemap-places.xml",
    // Ad landing pages are noindex (app/lp/layout.tsx), so they stay out of the sitemap too.
    "/lp",
    "/lp/*",
  ],
  robotsTxtOptions: {
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_COMPANY_WEBSITE ?? "https://angarasteamers.com"}/sitemap-places.xml`,
    ],
    policies: [
      {
        userAgent: "*",
        allow: "/", // This tells all bots NOT to crawl your site
      },
    ],
  },
};

export default config;
