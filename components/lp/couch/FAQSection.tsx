"use client";
// TEMPORARY COPY for the ad landing pages only (couch and carpet, under /lp).
// Copied from components/FAQSection.tsx on Dec 4, 2026, then fixed: 16 px side margin on phones,
// smaller gaps, no borders. The original block and the main page are untouched.
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HOME_FAQ } from "@/data/faq-home";

type FaqItem = { question: string; answer: string };

// items: the questions to show. The main page questions when omitted.
export function FAQSection({ items }: { items?: FaqItem[] } = {}) {
  const FAQ_DATA = items && items.length > 0 ? items : HOME_FAQ;
  // Split the data into two halves for the grid
  const half = Math.ceil(FAQ_DATA.length / 2);
  const leftColumn = FAQ_DATA.slice(0, half);
  const rightColumn = FAQ_DATA.slice(half);

  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 w-full md:mb-12">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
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
                className="border-b border-foreground/30 py-2"
              >
                <AccordionTrigger className="group font-blauerMedium py-6 text-left text-xl font-semibold transition-all hover:no-underline">
                  <span className="flex-1 pr-4">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="font-blauerRegular max-w-[95%] pb-8 text-lg leading-relaxed text-slate-500">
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
                className="border-b border-foreground/30 py-2 last:border-b md:last:border-b"
              >
                <AccordionTrigger className="group font-blauerMedium py-6 text-left text-xl font-semibold transition-all hover:no-underline">
                  <span className="flex-1 pr-4">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="font-blauerRegular max-w-[95%] pb-8 text-lg leading-relaxed text-slate-500">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-4 pt-8">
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
