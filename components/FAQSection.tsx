"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WaveDivider } from "@/components/common/WaveDivider";
import { HOME_FAQ } from "@/data/faq-home";

const FAQ_DATA = HOME_FAQ;

export function FAQSection() {
  // Split the data into two halves for the grid
  const half = Math.ceil(FAQ_DATA.length / 2);
  const leftColumn = FAQ_DATA.slice(0, half);
  const rightColumn = FAQ_DATA.slice(half);

  return (
    <section className="relative ds-section">
      <div className="absolute top-0 left-0 -z-10 h-[30%] w-full bg-linear-180 from-top-blur/50 to-background"></div>
      <WaveDivider position="top" fill="var(--color-background)" />
      <div className="ds-container">
        <div className="mb-8 md:mb-12 w-full text-center">
          <h2 className="text-display md:text-display-lg text-balance font-extrabold tracking-tight">
            Questions?
            <span className="text-foreground/70"> Answers.</span>
          </h2>
        </div>

        {/* Responsive Grid: 1 col on mobile, 2 cols on md+ */}
        <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2 lg:gap-x-20">
          {/* Left Column Accordion */}
          <Accordion type="single" collapsible className="w-full">
            {leftColumn.map((item, index) => (
              <AccordionItem
                key={`left-${index}`}
                value={`left-item-${index}`}
                className="border-b border-primary/50"
              >
                <AccordionTrigger className="group font-blauerMedium py-4 text-left text-lg md:text-xl font-semibold transition-all hover:no-underline">
                  <span className="flex-1 pr-4">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="font-blauerRegular max-w-[95%] pb-4 text-lg leading-relaxed text-slate-500">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Right Column Accordion */}
          <Accordion type="single" collapsible className="w-full">
            {rightColumn.map((item, index) => (
              <AccordionItem
                key={`right-${index}`}
                value={`right-item-${index}`}
                className="border-b border-primary/50"
              >
                <AccordionTrigger className="group font-blauerMedium py-4 text-left text-lg md:text-xl font-semibold transition-all hover:no-underline">
                  <span className="flex-1 pr-4">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="font-blauerRegular max-w-[95%] pb-4 text-lg leading-relaxed text-slate-500">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-8">
          <p className="text-primary/60">
            Still have questions?{" "}
            <a
              href="tel:+12137590708"
              className="font-medium underline decoration-primary/50 underline-offset-4 transition-all hover:decoration-primary/70"
            >
              Call or text us.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
