import Link from "next/link";
import { LocationPage, ServiceHub } from "@/types";
import { fetchStrapiAll } from "@/lib/strapi";
import { isLiveLocation } from "@/lib/live-locations";
import { STATIC_PAGES } from "@/data/links";

// Main city pages (Los Angeles County only; Orange County gets its own pages later, Vlad Dec 16, 2026). Full list on /locations.
// Only live cities are shown: a city with no published job is offline (404),
// and a footer link to it puts a 404 on every page of the site.
const FOOTER_AREAS = [
  { slug: "downtown-los-angeles", name: "Downtown Los Angeles" },
  { slug: "santa-monica", name: "Santa Monica" },
  { slug: "beverly-hills", name: "Beverly Hills" },
  { slug: "playa-vista", name: "Playa Vista" },
  { slug: "marina-del-rey", name: "Marina del Rey" },
  { slug: "woodland-hills", name: "Woodland Hills" },
  { slug: "valley-village", name: "Valley Village" },
  { slug: "santa-clarita-ca", name: "Santa Clarita" },
  { slug: "torrance", name: "Torrance" },
  { slug: "rancho-palos-verdes", name: "Rancho Palos Verdes" },
];

interface FooterProps {
  navItems: ServiceHub[];
}

export async function Footer({ navItems }: FooterProps) {
  const locations = await fetchStrapiAll<LocationPage>("location-pages", {
    fields: ["slug"],
    populate: { projects: { fields: ["slug"] } },
  });
  const live = new Set(locations.filter(isLiveLocation).map((l) => l.slug));
  const areas = FOOTER_AREAS.filter((a) => live.has(a.slug));

  return (
    // Dark on both themes (Vlad, Dec 17, 2026): the .dark tokens are set on the footer itself.
    <footer className="dark bg-background text-foreground ds-section">
      <div className="ds-container px-8 md:px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
        {/* Branding - Full width on mobile */}
        <div className="flex flex-col gap-3">
          <h2 className="font-bold text-xl tracking-tight">Angara Steamers</h2>
          <p className="text-md text-primary leading-relaxed max-w-xs">
            Premium upholstery and carpet cleaning services in Los Angeles.
          </p>
          <address className="not-italic text-sm leading-relaxed opacity-80">
            Angara Lab LLC
            <br />
            13163 Fountain Park Dr 112
            <br />
            Playa Vista, CA 90094
            <br />
            <a
              href={`tel:${process.env.NEXT_PUBLIC_COMPANY_PHONE_LINK}`}
              className="hover:text-primary transition-colors"
            >
              {process.env.NEXT_PUBLIC_COMPANY_PHONE}
            </a>
            <br />
            <a
              href={`mailto:${process.env.NEXT_PUBLIC_COMPANY_EMAIL}`}
              className="hover:text-primary transition-colors"
            >
              {process.env.NEXT_PUBLIC_COMPANY_EMAIL}
            </a>
          </address>
        </div>

        {/* Dynamic Pillar Anchors */}
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold uppercase tracking-widest opacity-70">
            Services
          </h3>
          <nav className="flex flex-col gap-3">
            {navItems.map((hub) => (
              <Link
                key={hub.slug}
                href={`/services/${hub.slug}`}
                className="py-1 hover:text-primary transition-colors font-medium text-lg md:text-md"
              >
                {hub.title}
              </Link>
            ))}
          </nav>
        </div>

        {/* Service Areas */}
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold uppercase tracking-widest opacity-70">
            Service Areas
          </h3>
          <nav className="flex flex-col gap-2">
            {areas.map((a) => (
              <Link
                key={a.slug}
                href={`/locations/${a.slug}`}
                className="py-0.5 hover:text-primary transition-colors text-base"
              >
                {a.name}
              </Link>
            ))}
            <Link
              href="/locations"
              className="py-0.5 hover:text-primary transition-colors text-base font-semibold"
            >
              All service areas
            </Link>
          </nav>
        </div>

        {/* Static Utility Links */}
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold uppercase tracking-widest text-lg opacity-70">
            Company
          </h3>
          <nav className="flex flex-col gap-3">
            {STATIC_PAGES.map((link) => (
              <Link
                key={link.slug}
                href={`/${link.slug}`}
                className="py-1 hover:text-primary transition-colors text-lg md:text-base"
              >
                {link.title}
              </Link>
            ))}
            {/* Footer only: the top menu has no room (Dec 16, 2026) */}
            <Link
              href="/blog"
              className="py-1 hover:text-primary transition-colors text-lg md:text-base"
            >
              Help Articles
            </Link>
            <Link
              href="/reviews"
              className="py-1 hover:text-primary transition-colors text-lg md:text-base"
            >
              Reviews
            </Link>
            <Link
              href="/pro-vs-home-machine"
              className="py-1 hover:text-primary transition-colors text-lg md:text-base"
            >
              Pro vs Home Machine
            </Link>
            <Link
              href="/policy"
              className="py-1 hover:text-primary transition-colors text-lg md:text-base font-semibold text-primary-800"
            >
              Privacy Policy
            </Link>
          </nav>
        </div>
      </div>

      {/* Copyright - Centered and spaced */}
      <div className="ds-container mt-12 pt-8 border-t border-line text-center ds-small">
        © {new Date().getFullYear()} Angara Steamers. All rights reserved.
      </div>
    </footer>
  );
}
