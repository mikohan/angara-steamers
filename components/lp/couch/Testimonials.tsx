"use client";
// TEMPORARY COPY for the couch landing page only (/lp/couch-cleaning-los-angeles).
// Copied from components/Testimonials.tsx on Dec 4, 2026, then fixed: 16 px side margin on phones,
// smaller gaps, no borders. The original block and the main page are untouched.
import { testimonials } from "@/data/data";
import Image from "next/image";
import { GoogleStars } from "@/components/oldComponents/GoogleStars";

function Testimonials({ only }: { only?: string[] } = {}) {
  // `only`: reviewer names to show (e.g. Angara steam-cleaning reviews only)
  const list = only
    ? testimonials.filter((t) => only.includes(t.userName))
    : testimonials;
  const GMB =
    process.env.NEXT_PUBLIC_COMPANY_GMB ||
    "https://share.google/oDULc3KpCXQC52z9f";
  return (
    <div className="mx-auto max-w-6xl px-4">
      {/* Header and subheader */}
      <h2 className="heading-h2">What our customers say</h2>
      <h3 className="heading-h3 mt-2 mb-8 md:mb-12">
        Our customer love us so much. All reviews are real.
        <a
          href={GMB}
          target="_blank"
          rel="noopener noreferrer"
          className="text-couchBlue underline"
        >
          {" "}
          Check it here.
        </a>
      </h3>
      {/* A few reviews: show all of them, standing still. */}
      <div className="grid gap-4 md:grid-cols-3">
        {list.map(({ text, image, userName }) => (
          <div key={userName} className="rounded-2xl bg-background p-5 shadow-md">
            <div className="inline-flex gap-4 items-center mb-4">
              <Image width={40} height={40} src={image} alt={userName} />
              <div className="text-lead font-semibold">{userName}</div>
            </div>
            <GoogleStars starsCount={5} inline text="" rating="" />
            <div className="leading-6 mt-4">{text}</div>
          </div>
        ))}
      </div>
      {/* Testimonials mapping */}
    </div>
  );
}
export { Testimonials };
