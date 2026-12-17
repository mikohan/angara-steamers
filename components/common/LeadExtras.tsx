"use client";

// Extra lead fields shared by every quote form and the price calculator (Vlad, Dec 16, 2026):
//   - ZIP: soft check for Los Angeles County (never blocks, just warns);
//   - "When works for you?": This week / Next week / Weekend (until real time slots from GHL);
//   - TextConsent: permission to text, needed before GHL texts a lead (US texting rules).
// Field names: "zip" and "when". The server actions read them.

import { useState } from "react";
import { cn } from "@/lib/utils";
import { WHEN_OPTIONS, looksLikeLaCounty } from "@/lib/lead-extras";

export function LeadExtras({
  inputClassName,
  className,
}: {
  inputClassName?: string;
  className?: string;
}) {
  const [zip, setZip] = useState("");
  const [when, setWhen] = useState<string>("");
  const outside = zip.length === 5 && !looksLikeLaCounty(zip);

  return (
    <div className={cn("space-y-3", className)}>
      <div>
        <input
          name="zip"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="ZIP code"
          value={zip}
          onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
          required
          pattern="\d{5}"
          title="5-digit ZIP code"
          className={cn(
            "w-full h-12 rounded-xl border border-muted/30 bg-background px-4 outline-none focus:border-primary",
            inputClassName,
          )}
        />
        {outside && (
          <p className="mt-1 text-small font-semibold text-muted">
            We work in Los Angeles County. Send it anyway and we will check your area.
          </p>
        )}
      </div>

      <div>
        <div className="text-small font-semibold mb-2">When works for you?</div>
        <input type="hidden" name="when" value={when} />
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="When works for you?">
          {WHEN_OPTIONS.map((w) => (
            <button
              key={w}
              type="button"
              role="radio"
              aria-checked={when === w}
              onClick={() => setWhen(when === w ? "" : w)}
              className={cn(
                "h-11 rounded-xl border text-small font-bold transition-colors cursor-pointer",
                when === w
                  ? "border-primary bg-primary text-white"
                  : "border-muted/30 bg-background hover:border-foreground/40",
              )}
            >
              {w}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TextConsent({ className }: { className?: string }) {
  return (
    <p className={cn("text-small text-muted text-center", className)}>
      By sending, you agree that Angara Steamers can text you about your request. Message and data
      rates may apply. Reply STOP to stop. See our{" "}
      <a href="/policy" className="underline hover:text-primary">
        Privacy Policy
      </a>
      .
    </p>
  );
}
