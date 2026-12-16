"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Shampoo from "@/public/images/shampoo.jpg";
import ShampooOne from "@/public/images/shampoo-1.jpg";
import ShampooTwo from "@/public/images/shampoo-2.jpg";

const GRID_IMAGES = [
  {
    id: "img-1",
    src: Shampoo,
    alt: "Professional upholstery cleaning process",
    className: "col-span-2 h-64",
    sizes: "(max-width: 768px) 100vw, 50vw",
    hasShimmer: true,
  },
  {
    id: "img-2",
    src: ShampooOne,
    alt: "Family and pets on clean furniture",
    className: "h-40",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    id: "img-3",
    src: ShampooTwo,
    alt: "Fresh clean living room",
    className: "h-40",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
];

export default function SafeShampoos() {
  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:grid md:grid-cols-2 gap-12 items-center">
        {/* TEXT SECTION */}
        <motion.div
          className="order-1 md:order-2 space-y-6"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-4">
            <h2 className="heading-h2">The Shampoo We Use</h2>
            <p className="text-muted text-lg">
              Your kids and pets sit on this couch every day. So we use a
              non-toxic shampoo, safe as dish soap, and we rinse it out.
            </p>
          </div>

          <div className="space-y-6">
            <p className="text-foreground">
              <strong className="block text-primary">
                Family & Pet Ready:
              </strong>
              Once the fabric is dry, kids and pets can sit on it again.
            </p>
            <p className="text-foreground">
              <strong className="block text-primary">The Look of New:</strong>
              The shampoo lifts the dirt out of the fabric. The color comes back
              and the couch looks new again.
            </p>
            <p className="text-foreground">
              <strong className="block text-primary">
                No Odor Left Behind:
              </strong>
              We pull the odor out with the dirt. The room just smells clean.
            </p>
            <p className="text-foreground">
              <strong className="block text-primary">Soft to the Touch:</strong>
              We rinse the shampoo out, so no sticky residue stays in the
              fabric. It feels soft when you sit down.
            </p>
          </div>

          <p className="font-medium italic border-l-4 border-primary pl-4 text-foreground/80">
            Fixed price. You pay after you see the result. Don&apos;t like it?
            We clean it again, free.
          </p>
        </motion.div>

        {/* BENTO GRID */}
        <div className="order-2 md:order-1 grid grid-cols-2 gap-3 w-full max-w-lg">
          {GRID_IMAGES.map((img) => (
            <motion.div
              key={img.id}
              className={`${img.className} relative rounded-3xl overflow-hidden touch-feedback`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={img.hasShimmer}
                className="object-cover"
                sizes={img.sizes}
              />
              {img.hasShimmer && <div className="shimmer-strip" />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
