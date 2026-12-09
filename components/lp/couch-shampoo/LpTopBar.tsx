"use client";
// Copy for the new couch shampoo landing pages only (/lp/sofa-couch-shampoo and its video version).
// Copied from components/lp/LpTopBar.tsx on Dec 9, 2026. One change: the logo and the
// name next to it are a link to the home page (Vlad, Dec 9, 2026).

import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { QuoteDialog } from "@/components/QuoteDialog";
import ASLogo from "@/public/images/logo_as_drops.webp";

// Slim header for ad landing pages: logo, phone, one button. No menu.
export function LpTopBar() {
  const phoneHref =
    process.env.NEXT_PUBLIC_COMPANY_PHONE_LINK || "+12137590708";
  const phoneTitle = process.env.NEXT_PUBLIC_COMPANY_PHONE || "(213) 759-0708";

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          aria-label="Angara Steamers home page"
          className="flex items-center gap-2 hover:opacity-80"
        >
          <div className="relative h-8 w-8">
            <Image src={ASLogo} fill priority alt="" sizes="32px" />
          </div>
          <span className="font-bold tracking-tight">Angara Steamers</span>
        </Link>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${phoneHref}`}
            className="hidden sm:flex items-center gap-2 font-bold text-foreground hover:text-primary"
          >
            <Phone className="h-4 w-4" /> {phoneTitle}
          </a>
          <QuoteDialog>
            <button className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white hover:opacity-90">
              Get exact price
            </button>
          </QuoteDialog>
        </div>
      </div>
    </header>
  );
}
