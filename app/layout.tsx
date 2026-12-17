import type { Metadata, Viewport } from "next";
import { HERO_TEST } from "@/data/lab";
import { Inter, Geist_Mono } from "next/font/google";
import "./styles/buttons.css";
import "./globals.css";
import { LoadingBar } from "@/components/common/LoadingBar";
import { ThemeProvider } from "next-themes";
import { SmoothScroll } from "@/components/common/SmoothScroll";
import { GoogleTagManager } from "@next/third-parties/google";
import { fetchStrapi } from "@/lib/strapi";
import { StrapiResponse, ServiceHub } from "@/types";
import { NavbarClient } from "@/components/NavbarClient";
import { Footer } from "@/components/common/Footer";
import { HideOnPaths } from "@/components/common/HideOnPaths";
import { NO_CHROME_PATHS } from "@/data/landing";
import { getGoogleReviews } from "@/lib/google-reviews";
import { GoogleReviewsProvider } from "@/components/common/GoogleReviewsProvider";
import { STATIC_PAGES } from "@/data/links";
import ScrollToTop from "@/components/common/ScrollToTop";
import { ChatWidget } from "@/components/common/ChatWidget";

const GTM = process.env.NEXT_PUBLIC_GTM || "GTM-TJF7Q4JF";

// Design system: Inter is the one font for the site, videos and covers.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_COMPANY_WEBSITE || "https://angarasteamers.com",
  ),
  alternates: {
    canonical: "/",
  },
  title: "Professional Upholstery & Carpet Cleaning Service in LA",
  description:
    "Restore your furniture's freshness with Angara Steamers. We provide top-rated, safe, and professional upholstery and carpet cleaning across Los Angeles. Fast, reliable results for families and pets.",
  twitter: {
    card: "summary_large_image",
    title: "Professional Upholstery & Carpet Cleaning Service in LA",
    description:
      "Restore your furniture's freshness with Angara Steamers. Top-rated, safe, and professional upholstery and carpet cleaning across Los Angeles.",
    images: ["/images/og_image.webp"],
  },
};
const navData: StrapiResponse<ServiceHub> = await fetchStrapi("service-hubs", {
  populate: ["service_pages"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Google rating and review count, read once a day, for every page.
  const googleReviews = await getGoogleReviews();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <GoogleTagManager gtmId={GTM} />
      <body className="min-h-full flex flex-col">
        {HERO_TEST && (
          <style
            // Hero A/B/C test CSS lives here, not in globals.css, so it can never go missing from a stale CSS bundle.
            dangerouslySetInnerHTML={{
              __html: `.ab-v{display:none}html:not([data-ab]) .ab-A,${Object.keys(HERO_TEST.versions).map((l) => `html[data-ab="${l}"] .ab-${l}`).join(",")}{display:inline}`,
            }}
          />
        )}
        {HERO_TEST && (
          <script
            // Hero A/B/C test: pick a letter once, keep it 90 days, set it before the page paints.
            dangerouslySetInnerHTML={{
              __html: `(function(){try{var k=${JSON.stringify(HERO_TEST.cookie)},L=${JSON.stringify(Object.keys(HERO_TEST.versions))},m=document.cookie.match(new RegExp("(?:^|; )"+k+"=([A-Z])")),v=m&&L.indexOf(m[1])>-1?m[1]:L[Math.floor(Math.random()*L.length)];document.cookie=k+"="+v+"; path=/; max-age=7776000; samesite=lax";document.documentElement.setAttribute("data-ab",v);(window.dataLayer=window.dataLayer||[]).push({ab_test:${JSON.stringify(HERO_TEST.id)},ab_variant:v});}catch(e){}})();`,
            }}
          />
        )}
        <LoadingBar />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <GoogleReviewsProvider value={googleReviews}>
          <SmoothScroll>
            <HideOnPaths paths={NO_CHROME_PATHS}>
              <NavbarClient
                staticItems={STATIC_PAGES}
                navItems={navData.data}
              />
            </HideOnPaths>
            <main className="flex-1">{children}</main>
            <HideOnPaths paths={NO_CHROME_PATHS}>
              <Footer navItems={navData.data} />
            </HideOnPaths>
            {/* On every page. Landing pages get it above their bottom bar. */}
            <ScrollToTop raisedOnPaths={NO_CHROME_PATHS} />
            {/* Website chat: same sales agent as Instagram and texts. Main site only, not the ad landing pages. */}
            <HideOnPaths paths={NO_CHROME_PATHS}>
              <ChatWidget />
            </HideOnPaths>
          </SmoothScroll>
          </GoogleReviewsProvider>
        </ThemeProvider>
        <div id="portal-root"></div>
      </body>
    </html>
  );
}
