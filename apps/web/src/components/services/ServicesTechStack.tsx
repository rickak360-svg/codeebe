"use client";

import { motion } from "framer-motion";
import { SectionVisual } from "@/components/brand/SectionVisual";

const OUTCOMES = [
  { group: "For customers", items: ["Easy sign-up", "Clear dashboards", "Fast pages", "Helpful alerts"] },
  { group: "For your team", items: ["Simple editing", "Order tracking", "Reports you can read", "Shared access"] },
  { group: "For selling", items: ["Product pages", "Smooth checkout", "Online payments", "Seller tools"] },
  { group: "For growth", items: ["Search-friendly pages", "Reliable hosting", "Safe launches", "Room to expand"] },
  { group: "For support", items: ["Customer assistants", "Status updates", "Guided handover", "Ongoing care"] },
  { group: "For daily work", items: ["Repeat-task automation", "Document sorting", "Connected tools", "Live updates"] },
];

export function ServicesTechStack() {
  return (
    <section id="tech" className="scroll-mt-28 border-y border-(--c-line)/[0.06] bg-(--c-surface-4)/70 py-20 sm:py-24">
      <div className="site-container">
        <div className="mb-10 text-center">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]/80">What you get</p>
          <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-semibold text-(--c-ink) sm:text-4xl">
            Made for the people who use it
          </h2>
        </div>
        <SectionVisual
          name="services-tech"
          alt="A set of simple tools arranged for everyday work"
          className="mb-10"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OUTCOMES.map((group, gi) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.06, duration: 0.38 }}
              className="rounded-[22px] border border-(--c-line)/[0.06] bg-(--c-surface) p-5 shadow-[0_14px_32px_-26px_rgba(120,72,42,0.4)]"
            >
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#ff6b00]/80">
                {group.group}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-(--c-tint-2) px-3 py-1 text-[12px] font-medium text-(--c-pill-ink)"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
