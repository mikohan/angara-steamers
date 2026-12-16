// Blog help articles from Strapi (content type "article", added Dec 16, 2026).
// Written by the article bot with real job photos; see the Notion "Article plan".
import { fetchStrapi, fetchStrapiAll } from "@/lib/strapi";

export type StrapiImage = {
  url: string;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number;
  height?: number;
  mime?: string;
};

export type ArticleFaq = {
  question: string;
  answer: { type: string; children?: { text?: string }[] }[] | string;
};

export type Article = {
  documentId: string;
  title: string;
  slug: string;
  category: "stains" | "smells" | "diy" | "fabrics" | "planning";
  short_answer: string;
  body: string;
  cover?: StrapiImage | null;
  media_gallery?: StrapiImage[] | null;
  faq?: ArticleFaq[];
  service_page?: { slug: string; title?: string; service_hub?: { slug: string } | null } | null;
  author?: string | null;
  updated_date?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  publishedAt?: string;
  updatedAt?: string;
};

export const CATEGORY_LABEL: Record<Article["category"], string> = {
  stains: "Stains",
  smells: "Smells",
  diy: "DIY gone wrong",
  fabrics: "Fabrics",
  planning: "Planning",
};

export async function getArticles(): Promise<Article[]> {
  try {
    return await fetchStrapiAll<Article>("articles", {
      fields: ["title", "slug", "category", "short_answer", "updated_date", "updatedAt"],
      populate: { cover: { fields: ["url", "alternativeText", "width", "height"] } },
      sort: ["updated_date:desc", "publishedAt:desc"],
    });
  } catch {
    return [];
  }
}

export async function getArticle(slug: string): Promise<Article | null> {
  const res = await fetchStrapi<Article>("articles", {
    filters: { slug: { $eq: slug } },
    populate: {
      cover: { fields: ["url", "alternativeText", "width", "height"] },
      faq: { populate: "*" },
      service_page: {
        fields: ["slug", "title"],
        populate: { service_hub: { fields: ["slug"] } },
      },
    },
  });
  return res.data?.[0] ?? null;
}

export function faqAnswerText(a: ArticleFaq["answer"]): string {
  if (typeof a === "string") return a;
  return a.map((b) => (b.children ?? []).map((c) => c.text ?? "").join("")).join("\n");
}

export function niceDate(d?: string | null): string {
  if (!d) return "";
  return new Date(d + (d.length === 10 ? "T12:00:00" : "")).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
