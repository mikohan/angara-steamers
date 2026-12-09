// Every page under /lp is an ad landing page and stays out of search engines.
// Each page also sets this itself; this layout is the safety net for new pages.
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function LpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
