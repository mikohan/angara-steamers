"use client";
// Copy for the new couch shampoo landing pages only (/lp/sofa-couch-shampoo and its video version).
// Made on Dec 9, 2026 so the existing landing pages and the main page stay untouched.
// Copied from components/Hero.tsx, with three additions: the text next to the stars,
// a small line under the button and short tags on the photo.

import { useState } from "react";
import { GoogleStars } from "@/components/oldComponents/GoogleStars";
import { BUSINESS_CONFIG } from "@/data/business-config";
import { AvatarGroup } from "@/components/lp/couch-shampoo/AvatarGroup";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogDescription,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import Image from "next/image";
import MyImage from "@/public/oldMedia/couch/hero-me-color.png";
import { VideoComponent } from "@/components/oldComponents/VideoComponent";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { cn } from "@/lib/utils";
import { ButtonShiny } from "@/components/common/ButtonShiny";
import { QuoteDialog } from "@/components/QuoteDialog";

interface IProps {
  className?: string;
  header?: string;
  subheader?: string;
  heroImage?: string;
  video: boolean;
  ctaText?: string; // main button text; ButtonShiny default when omitted
  showProcessButton?: boolean; // "Watch Our Process" button (image hero only)
  starsLabel?: string; // text next to the stars; the site rating when omitted
  rating?: string; // number next to the stars, for example "5.0"; the site rating when omitted
  avatarsExtra?: string; // text in the last circle of the photo row, for example "+8"
  ctaNote?: string; // small line under the main button
  tags?: string[]; // short labels shown on the photo or video
}

function LpHero({
  header,
  className,
  heroImage,
  video,
  subheader,
  ctaText,
  showProcessButton = true,
  starsLabel,
  ctaNote,
  tags,
  rating,
  avatarsExtra,
}: IProps) {
  const [isOpen, setIsOpen] = useState(false);

  const h1 = header
    ? header
    : "Upholstery & Carpet Professional Steam Cleaning in LA";
  const heroImageUrl = heroImage ? heroImage : MyImage.src;
  const h2 = subheader
    ? subheader
    : "We restore freshness, remove odors, and save your furniture time & money. Professional, safe, fast.";

  return (
    <section
      className={cn(
        "pt-8 md:pt-16 pb-16 bg-background mx-auto max-w-7xl px-4 md:px-0",
        className,
      )}
    >
      <div className="md:flex justify-center w-full items-center gap-12">
        <div className="md:flex-1">
          <div className="inline-flex gap-2 w-full justify-center md:justify-start">
            {!starsLabel && <AvatarGroup extra={avatarsExtra} />}
            <GoogleStars
              starsCount={5}
              rating={starsLabel ?? rating ?? BUSINESS_CONFIG.rating}
              text=""
            />
          </div>

          <div className="flex flex-col md:items-start text-center md:text-left">
            <h1 className="mt-4 md:mt-12 text-3xl md:text-6xl font-bold tracking-tight">
              {h1}
            </h1>
            <p className="text-lg md:text-xl text-muted mt-4 md:mt-8">
              {h2}
            </p>

            <div className="w-full flex flex-col md:flex-row gap-4 mt-8 md:mt-12 justify-center md:justify-start">
              <QuoteDialog>
                <ButtonShiny
                  text={ctaText}
                  size="lg"
                  className="rounded-full px-8 text-white text-lg font-bold"
                >
                  Get a Free Quote
                </ButtonShiny>
              </QuoteDialog>

              {!video && showProcessButton && (
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="xxl"
                      className="rounded-full px-8 border-primary/50 text-lg font-bold"
                    >
                      Watch Our Process
                    </Button>
                  </DialogTrigger>
                  <DialogContent
                    showCloseButton={false}
                    className="max-w-sm w-[90vw] p-0 overflow-hidden ring-0 border-none flex flex-col items-center justify-center bg-transparent"
                  >
                    <VisuallyHidden>
                      <DialogTitle>Our Upholstery Cleaning Process</DialogTitle>
                      <DialogDescription>
                        A short video showing our steam cleaning technique.
                      </DialogDescription>
                    </VisuallyHidden>

                    {/* Vertical container (9:16) */}
                    <div className="relative w-full aspect-9/16 bg-black rounded-2xl overflow-hidden max-w-[90%] md:max-w-full">
                      {isOpen && (
                        <VideoComponent
                          source_webm="/videos/land_process.webm"
                          source_mp4="/videos/land_process.mp4"
                          className="w-full h-full"
                          autoPlay={true}
                          muted={true}
                        />
                      )}
                    </div>
                    <DialogClose className="absolute right-10 md:right-4 top-4 rounded-full p-3 transition-opacity hover:bg-neutral-100 focus:outline-none">
                      <X className="size-8" strokeWidth={2.5} />
                      <span className="sr-only">Close</span>
                    </DialogClose>
                  </DialogContent>
                </Dialog>
              )}
            </div>
            {ctaNote && (
              <p className="mt-3 w-full text-center text-sm text-muted md:text-left">
                {ctaNote}
              </p>
            )}
          </div>
        </div>

        {/* Hero Image or Hero Video */}
        <div className="mt-16 md:mt-0 md:flex-1 flex justify-center">
          {!video && (
            <div className="relative aspect-4/5 w-full max-w-sm h-auto">
              <Image
                fetchPriority="high"
                src={heroImageUrl}
                priority
                alt="Professional upholstery cleaning"
                className="rounded-2xl object-cover shadow-2xl w-full h-full"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
              />
              {tags && tags.length > 0 && (
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground shadow-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
          {video && (
            <div className="relative aspect-9/16 w-full max-w-sm h-auto rounded-2xl overflow-hidden shadow-2xl">
              <VideoComponent
                source_mp4="/videos/land_process.mp4"
                source_webm="/videos/land_process.webm"
                className="w-full h-full"
                autoPlay={true}
                muted={true}
              />
              {tags && tags.length > 0 && (
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground shadow-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export { LpHero };
