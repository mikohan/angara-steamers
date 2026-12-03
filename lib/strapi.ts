import { StrapiResponse } from "@/types";
import qs from "qs";
import { absolutizeMedia } from "@/lib/utils";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL?.replace(/\/$/, "") ||
  "https://cms.angaracleaning.com";
const API_TOKEN = process.env.STRAPI_API_TOKEN;

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

// Added <T> here so the function accepts the type argument you pass when calling it
export async function fetchStrapi<T>(
  path: string,
  urlParamsObject: Record<string, unknown> = {},
  options: FetchOptions = { next: { revalidate: 3600, tags: ["navigation"] } },
): Promise<StrapiResponse<T>> {
  try {
    const sanitizedPath = path.startsWith("/") ? path.slice(1) : path;
    const queryString = qs.stringify(urlParamsObject, {
      encodeValuesOnly: true,
    });

    // Add &publicationState=preview to the URL string
    const url = `${STRAPI_URL}/api/${sanitizedPath}${queryString ? `?${queryString}` : ""}`;
    // console.log(url);

    const mergedOptions: RequestInit = {
      ...options,
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        "Content-Type": "application/json",
        ...options.headers,
      },
    };

    const response = await fetch(url, mergedOptions);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error?.message || `HTTP error! status: ${response.status}`,
      );
    }

    // Media paths become full CMS URLs here, so no "/uploads/..." path reaches a page
    return absolutizeMedia(data);
  } catch (error) {
    console.error("Fetch Error:", error);
    throw error;
  }
}
/**
 * Every item of a Strapi collection, read page by page (Strapi returns 25
 * items unless asked, and at most 100 per page). Throws if Strapi is down.
 * Lists that must be complete (sitemap, static params) use this.
 */
export async function fetchStrapiAll<T>(
  path: string,
  urlParamsObject: Record<string, unknown> = {},
): Promise<T[]> {
  const all: T[] = [];
  for (let page = 1; ; page++) {
    const res = await fetchStrapi<T>(path, {
      ...urlParamsObject,
      pagination: { page, pageSize: 100 },
    });
    all.push(...(res.data || []));
    if (page >= (res.meta?.pagination?.pageCount ?? 1)) return all;
  }
}
