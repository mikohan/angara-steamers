"use client";
// Top bar and phone bottom bar for design system landing pages.
// Both buttons jump to the form on the page (no pop-up).
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Phone } from "lucide-react";
import ASLogo from "@/public/images/logo_as_drops.webp";

const phoneHref = process.env.NEXT_PUBLIC_COMPANY_PHONE_LINK || "+12137590708";
const phoneTitle = process.env.NEXT_PUBLIC_COMPANY_PHONE || "(213) 759-0708";

export function DsTopBar({ formHref, button }: { formHref: string; button: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/95 backdrop-blur-md">
      <div className="ds-container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative h-8 w-8">
            <Image src={ASLogo} fill priority alt="" sizes="32px" />
          </span>
          <span className="ds-body font-bold tracking-tight">Angara Steamers</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={`tel:${phoneHref}`}
            className="flex items-center gap-2 ds-body font-bold"
            aria-label={`Call ${phoneTitle}`}
          >
            <Phone className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">{phoneTitle}</span>
          </a>
          <a
            href={formHref}
            className="hidden h-10 items-center rounded-field bg-primary px-4 text-body font-bold text-white md:inline-flex"
          >
            {button}
          </a>
        </div>
      </div>
    </header>
  );
}

// Rendered into <body>: the page transition in app/template.tsx uses a
// transform, and a transformed parent would pin a fixed bar to the page.
export function DsStickyBar({ formHref, button }: { formHref: string; button: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <div className="light fixed bottom-0 left-0 right-0 z-50 grid grid-cols-[auto_1fr] gap-2 border-t border-line bg-background/95 p-3 backdrop-blur-md md:hidden">
      <a href={`tel:${phoneHref}`} className="btn-outline px-5" aria-label="Call">
        <Phone className="h-5 w-5" aria-hidden />
        Call
      </a>
      <a href={formHref} className="btn-primary">
        {button}
      </a>
    </div>,
    document.body,
  );
}
