"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";

const FAQS = [
  { q: "How long does a typical project take?",           a: "A first web app or subscription product usually takes 6–10 weeks. A simple landing page or portfolio site can be done in 1–2 weeks. We share a timeline in the project plan before any work begins." },
  { q: "Do you work on fixed-price or hourly contracts?", a: "We prefer a fixed scope with clear milestones, so you know what to expect. For ongoing work or products that keep evolving, we offer monthly packages." },
  { q: "Will I own the finished product?",                a: "Yes — 100%. After the final payment, the product, files, and ownership transfer to you. You can follow the work throughout the project." },
  { q: "Can you take over an existing product?",          a: "Yes. We start with a paid review to understand what is working and what needs care. Then we propose a step-by-step plan to steady, improve, or extend it." },
  { q: "Do you offer support after launch?",              a: "Yes. We offer three kinds of support: fixes for the first month, monthly care, and a closer partnership for products that keep growing." },
  { q: "What information do I need to provide to get started?", a: "Just a rough idea of what you want to build. The Project Brief Wizard takes less than 5 minutes and turns that idea into a clear project plan." },
];

export function ServicesFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-28 border-t border-(--c-line)/[0.08] bg-(--c-surface-4) py-20 sm:py-24">
      <div className="site-container">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]/80">FAQ</p>
            <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold text-(--c-ink) sm:text-4xl">
              Common questions
            </h2>
          </div>
          <SectionVisual
            name="services-faq"
            alt="Frequently asked questions about working with Codeebe"
            className="mb-8"
          />
          <div className="space-y-2">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className="overflow-hidden rounded-xl border border-(--c-line)/[0.08]">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[13.5px] font-semibold text-(--c-line)">{faq.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.22 }}>
                      <MaterialIcon name="expand_more" className="!text-[20px] text-[#ff6b00]" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-(--c-line)/[0.07] px-5 pb-4 pt-3 text-[13px] leading-relaxed text-(--c-ink-6)">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
