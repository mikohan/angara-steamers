// Internal list of every ad landing page. Not indexed (see app/lp/layout.tsx)
// and not linked from the site. The list itself lives in data/landing.ts.
import Link from "next/link";
import type { Metadata } from "next";
import { LANDING_PAGES } from "@/data/landing";

export const metadata: Metadata = {
  title: "Landing pages | Angara Steamers",
  robots: { index: false, follow: false },
};

export default function LandingPagesIndex() {
  const groups = Array.from(new Set(LANDING_PAGES.map((p) => p.group)));

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <h1 className="text-display md:text-display-lg heading-h2">Landing pages</h1>
      <p className="mt-6 max-w-2xl text-lead text-muted">
        Every ad landing page on this site. All of them are hidden from search
        engines.
      </p>
      {groups.map((group) => (
        <section key={group} className="mt-10">
          <h2 className="text-lead font-bold">{group}</h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {LANDING_PAGES.filter((p) => p.group === group).map((p) => (
              <li key={p.path}>
                <Link
                  href={p.path}
                  className="block rounded-2xl bg-background p-5 shadow-md transition-shadow hover:shadow-lg"
                >
                  <span className="block text-lead font-bold">{p.name}</span>
                  <span className="mt-1 block break-all text-primary">
                    {p.path}
                  </span>
                  {p.note && (
                    <span className="mt-2 block text-small text-muted">
                      {p.note}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
