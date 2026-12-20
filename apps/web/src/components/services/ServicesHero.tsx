"use client";

import { motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";

export function ServicesHero() {
  return (
    <section className="pt-[9rem] pb-8 sm:pt-[10rem]">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid items-center gap-8 border-b border-(--c-line)/[0.08] pb-8 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div>
            <div className="mb-3 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-8 bg-[#ff6b00]/30" />
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#ff6b00]/70">
                What We Build
              </p>
              <span className="h-px w-8 bg-[#ff6b00]/30 lg:hidden" />
            </div>

            <h1 className="text-center font-[family-name:var(--font-family-display)] text-3xl font-bold leading-tight text-(--c-ink) sm:text-4xl lg:text-left lg:text-5xl">
              End-to-end{" "}
              <span className="bg-gradient-to-r from-[#ff6b00] to-[#ff9a00] bg-clip-text text-transparent">
                digital products
              </span>
            </h1>

            <p className="mx-auto mt-3 max-w-lg text-center text-[13.5px] leading-relaxed text-(--c-ink-6) lg:mx-0 lg:text-left">
              From a first idea to something customers can use. We design, build, check, and launch
              it with you, so you can stay focused on the business.
            </p>

            <div className="mt-5 flex items-center justify-center gap-2 lg:justify-start">
              <div className="flex items-center gap-1.5 rounded-lg border border-(--c-line)/[0.1] bg-(--c-surface) px-3 py-1.5">
                <MaterialIcon name="widgets" className="!text-[13px] text-[#ff6b00]/60" />
                <span className="text-[11px] text-(--c-ink-6)">6 core services</span>
              </div>
              <div className="h-3 w-px bg-(--c-surface-3)" />
              <div className="flex items-center gap-1.5 rounded-lg border border-(--c-line)/[0.1] bg-(--c-surface) px-3 py-1.5">
                <MaterialIcon name="rocket_launch" className="!text-[13px] text-[#ff6b00]/60" />
                <span className="text-[11px] text-(--c-ink-6)">idea to launch</span>
              </div>
            </div>
          </div>

          <SectionVisual
            name="services-hero"
            alt="Phone apps shown together on a warm cream background"
            priority
            size="hero"
          />
        </motion.div>
      </div>
    </section>
  );
}
