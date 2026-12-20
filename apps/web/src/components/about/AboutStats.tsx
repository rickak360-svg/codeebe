"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "50+", label: "Projects delivered", desc: "Across 8+ industries" },
  { value: "4+", label: "Years building", desc: "Product work" },
  { value: "98%", label: "Happy clients", desc: "Based on reviews" },
  { value: "24h", label: "First reply", desc: "On average" },
  { value: "15+", label: "Kinds of projects", desc: "Websites to apps" },
  { value: "100%", label: "Ownership", desc: "Transferred to you" },
];

export function AboutStats() {
  return (
    <section className="py-10 sm:py-14">
      <div className="site-container">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-(--c-line)/[0.08] bg-(--c-line)/[0.08] shadow-[0_22px_50px_-34px_rgba(120,72,42,0.4)] sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className="flex flex-col items-center gap-0.5 bg-(--c-surface) px-3 py-6 text-center"
            >
              <p className="font-[family-name:var(--font-family-display)] text-3xl font-extrabold text-[#ff6b00] sm:text-[2rem]">
                {s.value}
              </p>
              <p className="mt-1 text-[12.5px] font-semibold text-(--c-ink-3)">{s.label}</p>
              <p className="text-[11px] text-(--c-ink-8)">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
