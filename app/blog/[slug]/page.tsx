import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/common/BreadCrumbs";
import { RichTextRenderer } from "@/components/common/RichTextRenderer";
import FAQ from "@/components/FAQ";
import { OwnerBlock } from "@/components/trust/OwnerBlock";
import { TrustBadges } from "@/components/trust/TrustBadges";
import { CTA } from "@/components/CTA";
import VladAvatar from "@/public/images/vlad-owner.webp";
import { BUSINESS_CONFIG } from "@/data/business-config";
import {
  CATEGORY_LABEL,
  faqAnswerText,
  getArticle,
  getArticles,
  niceDate,
} from "@/lib/articles";

// One help article. Layout: short answer first (Google and AI tools quote it),
// then the text with real job photos, FAQ, Vlad, the price form.
export const revalidate = 3600;
export const dynamicParams = true;

const SITE = (
  process.env.NEXT_PUBLIC_COMPANY_WEBSITE || "https://angarasteamers.com"
).replace(/\/$/, "");

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArticle(slug).catch(() => null);
  if (!a) return {};
  const title = a.meta_title || `${a.title} | Angara Steamers`;
  const description = a.meta_description || a.short_answer;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${a.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE}/blog/${a.slug}`,
      images: a.cover?.url ? [{ url: a.cover.url }] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = await getArticle(slug).catch(() => null);
  if (!a) notFound();

  const updated = a.updated_date || a.updatedAt;
  const servicePath =
    a.service_page?.slug && a.service_page.service_hub?.slug
      ? `/services/${a.service_page.service_hub.slug}/${a.service_page.slug}`
      : null;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.short_answer,
      image: a.cover?.url ? [a.cover.url] : undefined,
      datePublished: a.publishedAt,
      dateModified: updated,
      author: {
        "@type": "Person",
        name: BUSINESS_CONFIG.founder,
        jobTitle: "Owner",
        worksFor: { "@type": "Organization", name: "Angara Steamers" },
      },
      publisher: { "@type": "Organization", name: "Angara Steamers", url: SITE },
      mainEntityOfPage: `${SITE}/blog/${a.slug}`,
    },
    a.faq?.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: a.faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: faqAnswerText(f.answer) },
          })),
        }
      : null,
  ].filter(Boolean);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article className="mx-auto max-w-3xl px-4">
        <Breadcrumbs
          segments={[
            { label: "Home", path: "/" },
            { label: "Help", path: "/blog" },
            { label: CATEGORY_LABEL[a.category], path: `/blog/${a.slug}` },
          ]}
          className="mt-8"
        />
        <h1 className="text-display md:text-display-lg mt-8 leading-[1.15] font-bold tracking-tight text-balance">
          {a.title}
        </h1>

        {/* Author line: Vlad's face on every article */}
        <div className="mt-6 flex items-center gap-3">
          <Image
            src={VladAvatar}
            alt="Vlad, owner of Angara Steamers"
            width={48}
            height={48}
            className="size-12 rounded-full object-cover object-top"
          />
          <div className="text-small">
            <p className="font-semibold">{a.author || "Vlad, owner of Angara Steamers"}</p>
            {updated && <p className="text-muted">Updated {niceDate(updated)}</p>}
          </div>
        </div>

        {/* Short answer: the part Google and AI answers quote */}
        <div className="mt-8 rounded-2xl border border-primary/30 p-5">
          <p className="text-small font-bold uppercase tracking-wide text-primary">
            Short answer
          </p>
          <p className="mt-2 text-lead">{a.short_answer}</p>
        </div>

        {a.cover?.url && (
          <div className="relative mt-8 aspect-4/3 overflow-hidden rounded-2xl shadow-md">
            <Image
              src={a.cover.url}
              alt={a.cover.alternativeText || a.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover object-top"
            />
          </div>
        )}

        <div className="mt-10 [&_img]:mx-auto [&_img]:max-h-[600px] [&_img]:w-auto [&_img]:rounded-2xl [&_img]:shadow-md">
          <RichTextRenderer content={a.body} />
        </div>

        <div className="mt-10 rounded-2xl border border-muted/20 p-5">
          <p className="font-bold">Need it done for you?</p>
          <p className="mt-1 text-muted">
            {servicePath ? (
              <>
                See our{" "}
                <Link href={servicePath} className="text-primary underline">
                  {a.service_page?.title || "cleaning service"}
                </Link>
                , or read{" "}
              </>
            ) : (
              "Read "
            )}
            <Link href="/pro-vs-home-machine" className="text-primary underline">
              pro cleaning vs a home machine
            </Link>
            .
          </p>
          <TrustBadges className="mt-4" />
        </div>
      </article>

      {a.faq && a.faq.length > 0 && (
        <section className="py-16">
          <FAQ items={a.faq as never} />
        </section>
      )}

      <OwnerBlock />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <CTA showTrust />
      </section>
    </main>
  );
}
