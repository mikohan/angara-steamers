import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/BreadCrumbs";
import { OwnerBlock } from "@/components/trust/OwnerBlock";
import { CTA } from "@/components/CTA";
import { CATEGORY_LABEL, getArticles } from "@/lib/articles";

// Blog list: help articles from Strapi, newest first. Built from existing blocks.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Couch & Carpet Cleaning Help | Angara Steamers Los Angeles",
  description:
    "Plain help for stains, smells and couch care from Angara Steamers in Los Angeles. Real jobs, real photos.",
  alternates: { canonical: "/blog" },
  robots: { index: true, follow: true },
};

export default async function BlogPage() {
  const articles = await getArticles();
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4">
        <Breadcrumbs
          segments={[
            { label: "Home", path: "/" },
            { label: "Help", path: "/blog" },
          ]}
          className="mt-8"
        />
        <h1 className="text-display md:text-display-lg mt-8 leading-[1.15] font-bold tracking-tight text-balance md:mt-12">
          Couch and carpet help
        </h1>
        <p className="heading-sub mt-4">
          Stains, smells and care tips from our own jobs in Los Angeles.
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="group block">
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-muted/10 shadow-md">
                {a.cover?.url && (
                  <Image
                    src={a.cover.url}
                    alt={a.cover.alternativeText || a.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                )}
              </div>
              <p className="mt-3 text-small font-semibold text-primary">
                {CATEGORY_LABEL[a.category]}
              </p>
              <h2 className="mt-1 text-lead font-bold leading-snug group-hover:text-primary">
                {a.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-muted">{a.short_answer}</p>
            </Link>
          ))}
        </div>
        {articles.length === 0 && (
          <p className="mt-10 text-muted">The first articles are on the way.</p>
        )}
      </section>

      <OwnerBlock />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <CTA showTrust />
      </section>
    </main>
  );
}
