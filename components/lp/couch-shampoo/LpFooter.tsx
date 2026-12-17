// Copy for the new couch shampoo landing pages only (/lp/sofa-couch-shampoo and its video version).
// Made on Dec 9, 2026 so the existing landing pages and the main page stay untouched.
// Copied from components/lp/couch/LpFooter.tsx, with optional text settings added.
import Link from "next/link";

// Minimal footer for ad landing pages: who we are, how to reach us, policy.
// finePrint: small conditions for the page's promises, shown above the policy link.
export function LpFooter({ finePrint }: { finePrint?: string } = {}) {
  const phoneHref =
    process.env.NEXT_PUBLIC_COMPANY_PHONE_LINK || "+12137590708";
  const phoneTitle = process.env.NEXT_PUBLIC_COMPANY_PHONE || "(213) 759-0708";
  const email = process.env.NEXT_PUBLIC_COMPANY_EMAIL || "info@angarasteamers.com";

  return (
    <footer className="px-4 pt-10 pb-28 md:pb-10 text-center text-small text-muted">
      <p className="font-bold text-foreground">Angara Steamers</p>
      <p className="mt-1">
        Angara Lab LLC · 13163 Fountain Park Dr 112, Playa Vista, CA 90094
      </p>
      <p className="mt-1">
        <a href={`tel:${phoneHref}`} className="hover:text-primary">
          {phoneTitle}
        </a>{" "}
        ·{" "}
        <a href={`mailto:${email}`} className="hover:text-primary">
          {email}
        </a>
      </p>
      {finePrint && <p className="mx-auto mt-3 max-w-xl text-small">{finePrint}</p>}
      <p className="mt-3">
        <Link href="/policy" className="underline hover:text-primary">
          Privacy Policy
        </Link>
      </p>
    </footer>
  );
}
