"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { VideoComponent } from "./oldComponents/VideoComponent";
import MeVasya from "@/public/images/me_vasya.webp";
import { useGoogleReviews } from "@/components/common/GoogleReviewsProvider";
import { ratingLabel } from "@/lib/google-reviews";
import { jobsDoneLine } from "@/lib/jobs-count";
import { CERTIFIED, INSURED, MISSION } from "@/data/brand";

interface IHeroAbout {
  video?: string;
  video_webm?: string;
  poster?: string;
  header?: string;
  subheader?: string;
}

export function HeroAbout({ video, poster, header, subheader }: IHeroAbout) {
  const src_mp4 = video ? video : "/videos/land_process_720.mp4";
  const src_webm = video ? video : "/videos/land_process_720.webm";
  const posterImg = poster ? poster : MeVasya.src;
  const googleReviews = useGoogleReviews();

  return (
    <section className="relative overflow-hidden bg-background py-20 lg:py-32">
      <div className="mx-auto flex  flex-col items-center gap-12 lg:flex-row px-8">
        {/* Left: Image / Visual Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-full lg:w-1/2"
        >
          <div className="aspect-4/5 w-full rounded-2xl bg-muted/20 shadow-2xl flex items-center justify-center border border-muted/20">
            {/* Replace this div with your Image component later */}
            <VideoComponent
              source_mp4={src_mp4}
              source_webm={src_webm}
              width="1080"
              height="1350"
              poster={posterImg}
            />
          </div>

          {/* Social Proof Badge (Floating) */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-6 -left-6 rounded-2xl bg-background p-4 shadow-lg border border-muted/20"
          >
            <p className="text-small font-semibold text-foreground">
              ⭐ {ratingLabel(googleReviews.rating)} on Google (
              {googleReviews.count} reviews)
            </p>
            <p className="text-small text-muted">{jobsDoneLine()}</p>
          </motion.div>
        </motion.div>

        {/* Right: Text Content */}
        <div className="w-full lg:w-1/2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {header ? (
              <h1>{header}</h1>
            ) : (
              <h1 className="text-display md:text-display-lg leading-[1.15] font-bold tracking-tight text-foreground text-balance">
                We Make Your Couch{" "}
                <span className="text-primary">Look New Again</span>
              </h1>
            )}

            {subheader ? (
              <p className="mt-4 heading-sub">{subheader}</p>
            ) : (
              <p className="mt-4 heading-sub">
                {MISSION} {INSURED}. {CERTIFIED}.
              </p>
            )}
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/prices"
              className="rounded-full bg-primary px-8 py-3 text-white font-normal touch-feedback hover:opacity-90"
            >
              Book Now
            </Link>
            <Link
              href="/text-us"
              className="rounded-full bg-muted/20 px-8 py-3 text-foreground font-normal touch-feedback hover:bg-muted/30"
            >
              Text Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
