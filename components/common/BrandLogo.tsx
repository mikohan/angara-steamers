// THE Angara Steamers logo for every header (main site and landing pages), so it
// looks the same everywhere: drop icon + "Angara" in brand blue + "Steamers" in dark.
// Vlad, Dec 16, 2026: "use the logo from the main page" on every page.
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import ASLogo from "@/public/images/logo_as_drops.webp";

export function BrandLogo({
  href,
  className,
}: {
  href?: string; // leave out for no link (ad landing pages that should not send people away)
  className?: string;
}) {
  const inner = (
    <>
      <span className="relative h-8 w-8 shrink-0">
        <Image src={ASLogo} fill priority alt="" sizes="32px" />
      </span>
      <span className="text-xl sm:text-2xl font-bold tracking-tight text-primary">
        Angara<span className="text-foreground">Steamers</span>
      </span>
    </>
  );
  const cls = cn("flex items-center gap-3 sm:gap-4", className);
  return href ? (
    <Link href={href} aria-label="Angara Steamers home page" className={cn(cls, "hover:opacity-90")}>
      {inner}
    </Link>
  ) : (
    <span className={cls} aria-label="Angara Steamers">
      {inner}
    </span>
  );
}
