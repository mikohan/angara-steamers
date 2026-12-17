"use client";

import { useState } from "react";
import { GoogleStars } from "./oldComponents/GoogleStars";
import { AvatarGroup } from "./oldComponents/AvatarGroup";
import { Button } from "@/components/ui/button";
import { ArrowDown, Calculator, X } from "lucide-react";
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
import { VideoComponent } from "./oldComponents/VideoComponent";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { cn } from "@/lib/utils";
import { ButtonShiny } from "./common/ButtonShiny";
import { QuoteDialog } from "./QuoteDialog";
import { useGoogleReviews } from "@/components/common/GoogleReviewsProvider";
import { ratingLabel } from "@/lib/google-reviews";
import { PROMISE_RECLEAN } from "@/data/brand";
import { HERO_TEST, headlineById } from "@/data/lab";
import { MediaTrustBadges, TrustBadges } from "./trust/TrustBadges";

interface IProps {
  className?: string;
  header?: string;
  subheader?: string;
  heroImage?: string;
  video: boolean;
  ctaText?: string; // main button text; ButtonShiny default when omitted
  showProcessButton?: boolean; // "Watch Our Process" button (image hero only)
  showTrustLine?: boolean; // trust badges next to the button and on the video/photo (main site pages; off on ad landing pages)
  abTest?: boolean; // home page only: show the headline test from data/lab.ts (HERO_TEST)
  priceShortcut?: string; // id of the price calculator on this page: shows "See your price in 30 seconds" under the button
}

function Hero({
  header,
  className,
  heroImage,
  video,
  subheader,
  ctaText,
  showProcessButton = true,
  showTrustLine = false,
  abTest = false,
  priceShortcut,
}: IProps) {
  const [isOpen, setIsOpen] = useState(false);
  const googleReviews = useGoogleReviews();

  const h1 = header
    ? header
    : "Couch & Carpet Cleaning in LA That Looks New Again";
  const heroImageUrl = heroImage ? heroImage : MyImage.src;
  const h2 = subheader
    ? subheader
    : `We pull dirt and odor out of your couch and carpet. Fixed price, paid after you see the result. ${PROMISE_RECLEAN}`;

  return (
    <section
      className={cn(
        "pt-8 md:pt-16 pb-8 md:pb-16 bg-background ds-container",
        className,
      )}
    >
      <div className="md:flex justify-center w-full items-center gap-12">
        <div className="md:flex-1">
          <div className="inline-flex gap-2 w-full justify-center md:justify-start">
            <AvatarGroup />
            <GoogleStars
              starsCount={5}
              rating={ratingLabel(googleReviews.rating)}
              text=""
            />
          </div>

          <div className="flex flex-col md:items-start text-center md:text-left">
            <h1 className="text-display md:text-display-lg mt-4 md:mt-12 font-bold tracking-tight text-balance">
              {abTest && !header && HERO_TEST
                ? // A/B/C test (data/lab.ts): every version is in the page, CSS shows the visitor's one
                  Object.entries(HERO_TEST.versions).map(([letter, id]) => (
                    <span key={letter} className={`ab-v ab-${letter}`}>
                      {headlineById(id)?.headline ?? h1}
                    </span>
                  ))
                : h1}
            </h1>
            <p className="heading-sub mt-4 md:mt-6">
              {h2}
            </p>

            <div className="w-full flex flex-col md:flex-row gap-4 mt-8 md:mt-12 justify-center md:justify-start">
              <QuoteDialog>
                <ButtonShiny
                  text={ctaText}
                  size="lg"
                  className="rounded-full px-8 text-white text-body font-semibold"
                >
                  Get Your Exact Price
                </ButtonShiny>
              </QuoteDialog>

              {!video && showProcessButton && (
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="xxl"
                      className="rounded-full px-8 border-primary/50 text-body font-semibold"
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
                          source_webm="/videos/land_process_720.webm"
                          source_mp4="/videos/land_process_720.mp4"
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
            {priceShortcut && (
              <button
                type="button"
                onClick={() =>
                  document.getElementById(priceShortcut)?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="mt-4 inline-flex items-center gap-2 self-center md:self-start text-body font-semibold text-primary hover:underline cursor-pointer"
              >
                <Calculator className="h-5 w-5" />
                See your price in 30 seconds
                <ArrowDown className="h-4 w-4" />
              </button>
            )}
            {showTrustLine && (
              <TrustBadges className="mt-8 w-full max-w-xl self-center md:self-start" />
            )}
          </div>
        </div>

        {/* Hero Image or Hero Video */}
        <div className="mt-16 md:mt-0 md:flex-1 flex justify-center md:justify-end">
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
              {showTrustLine && <MediaTrustBadges />}
            </div>
          )}
          {video && (
            <div className="relative aspect-9/16 w-full max-w-sm h-auto rounded-2xl overflow-hidden shadow-2xl">
              <VideoComponent
                source_mp4="/videos/land_process_720.mp4"
                source_webm="/videos/land_process_720.webm"
                className="w-full h-full"
                autoPlay={true}
                muted={true}
              />
              {showTrustLine && <MediaTrustBadges />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export { Hero };
