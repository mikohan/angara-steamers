"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import EnemyImage from "@/public/images/enemy.jpg";

export function Enemy() {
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
          <div className="space-y-3">
            <h2 className="heading-h2">
              Pull the Hidden Dust and Dirt Out in One Visit
            </h2>
            <p className="text-muted text-lead">
              Regular vacuuming misses what’s trapped deep inside your fabrics.
              We wash the fabric and pull the dust and dirt back out, with a
              shampoo that is safe for kids and pets.
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-1">
              <strong className="block text-primary font-semibold text-lead">
                1. Dust and Dirt Out From Deep Inside
              </strong>
              <p className="text-foreground">
                Dust, skin flakes and dirt sink deep into the fabric. A vacuum
                only gets the top. We wash the fabric and pull it all back out.
              </p>
            </div>

            <div className="space-y-1">
              <strong className="block text-primary font-semibold text-lead">
                2. Non-Toxic & Safe for Kids and Pets
              </strong>
              <p className="text-foreground">
                We pick a non-toxic shampoo for your fabric, safe as dish soap.
                Once it is dry, kids and pets can sit on it again.
              </p>
            </div>

            <div className="space-y-1">
              <strong className="block text-primary font-semibold text-lead">
                3. Like-New Look with Visible Results
              </strong>
              <p className="text-foreground">
                We treat every stain, wash the whole piece and rinse it. The
                color comes back and it looks new again. You pay after you see
                the result.
              </p>
            </div>
          </div>

          <p className="font-normal italic border-l-4 border-primary pl-4 text-foreground/80 pt-1">
            We rinse the shampoo out, so nothing sticky stays in the fabric.
          </p>
        </motion.div>

        {/* SINGLE IMAGE SECTION */}
        <motion.div
          className="order-2 md:order-1 w-full max-w-lg relative h-[800px] rounded-3xl overflow-hidden shadow-lg"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src={EnemyImage}
            alt="Hidden allergens and dust mites removed from furniture"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
