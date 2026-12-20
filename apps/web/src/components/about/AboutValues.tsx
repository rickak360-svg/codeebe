"use client";

import { motion } from "framer-motion";
import { whyCodeebeItems } from "@/data/landing";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";

export function AboutValues() {
  return (
    <section className="border-y border-(--c-line)/[0.08] bg-(--c-surface-4) py-16 sm:py-20">
      <div className="site-container">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <div className="text-center lg:text-left">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]/80">Why Codeebe</p>
            <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold leading-tight text-(--c-ink) sm:text-4xl">
              Built for founders who need a <span className="text-[#ff6b00]">steady product partner</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[14px] leading-relaxed text-(--c-ink-6) lg:mx-0">
              Six promises we make to every client, from the first call to long after launch.
            </p>
          </div>
          <SectionVisual
            name="about-values"
            alt="Why founders choose Codeebe"
            size="hero"
            className="hidden lg:block"
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyCodeebeItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.38 }}
              className="group relative overflow-hidden rounded-2xl border border-(--c-line)/[0.08] bg-(--c-bg) p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff6b00]/30 hover:shadow-[0_18px_36px_-24px_rgba(255,107,0,0.5)]"
            >
              <span className="pointer-events-none absolute right-4 top-3 font-[family-name:var(--font-family-display)] text-5xl font-extrabold text-(--c-ink)/[0.04]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff6b00]/12 text-[#ff6b00] transition-colors group-hover:bg-[#ff6b00] group-hover:text-white">
                <MaterialIcon name={item.icon} className="!text-[22px]" />
              </div>
              <h3 className="mb-1.5 text-[15px] font-semibold text-(--c-ink)">{item.title}</h3>
              <p className="text-[13px] leading-relaxed text-(--c-ink-6)">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
