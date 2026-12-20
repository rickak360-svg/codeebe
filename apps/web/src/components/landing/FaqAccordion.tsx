"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqItems } from "@/data/landing";
import { Accent, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { useReducedMotion } from "./useReducedMotion";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section id="faq" className="landing-section-gap scroll-mt-28">
      <div className="site-container">
        <SectionHeading
          align="center"
          eyebrow="Questions"
          title={
            <>
              Good questions.
              <br />
              <Accent>Straight answers.</Accent>
            </>
          }
        />

        <Reveal className="mx-auto mt-12 max-w-2xl border-t border-(--c-line)/[0.12]">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="border-b border-(--c-line)/[0.12]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-[family-name:var(--font-family-display)] text-lg font-semibold tracking-[-0.01em] text-(--c-ink) transition-colors group-hover:text-(--c-accent-ink) sm:text-xl">
                    {item.question}
                  </span>
                  <span
                    className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen ? "border-[#ff6b00] bg-[#ff6b00] text-white" : "border-(--c-line)/15 text-(--c-ink)"
                    }`}
                    aria-hidden
                  >
                    <span className="absolute h-[2px] w-3.5 rounded bg-current" />
                    <motion.span
                      className="absolute h-3.5 w-[2px] rounded bg-current"
                      animate={{ scaleY: isOpen ? 0 : 1 }}
                      transition={{ duration: reduced ? 0 : 0.2 }}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduced ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-6 text-[15px] leading-relaxed text-(--c-ink-5) sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
