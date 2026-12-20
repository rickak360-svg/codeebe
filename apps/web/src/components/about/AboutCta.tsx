"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";
import { siteConfig } from "@/config/site";

const PERKS = ["Free, no obligation", "Written price in 2 minutes", "Reply within 24 hours"] as const;

export function AboutCta() {
  return (
    <section className="border-t border-(--c-line)/[0.08] bg-(--c-surface-4) py-16 sm:py-20">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-[#ff6b00]/20 bg-gradient-to-br from-[#ff6b00]/[0.1] via-(--c-surface) to-(--c-surface) p-8 sm:p-12"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_100%_0%,rgba(255,107,0,0.14),transparent)]"
            aria-hidden
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div className="text-center lg:text-left">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]/80">Ready to start?</p>
              <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold leading-tight text-(--c-ink) sm:text-4xl">
                Let&apos;s build something great together
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-(--c-ink-5) lg:mx-0">
                Tell us about your idea and get an estimate, a project plan and a delivery roadmap.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  href="/estimate"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ff6b00] px-7 py-3 text-sm font-semibold text-[#1a0a00] shadow-[0_8px_28px_-8px_rgba(255,107,0,0.6)] transition-colors hover:bg-[#ff8533]"
                >
                  <MaterialIcon name="rocket_launch" className="!text-[16px]" />
                  Get a free estimate
                </Link>
                <a
                  href={siteConfig.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-(--c-line)/15 bg-(--c-surface) px-7 py-3 text-sm font-medium text-(--c-ink-3) transition-colors hover:border-[#ff6b00]/40 hover:text-(--c-ink)"
                >
                  <MaterialIcon name="calendar_today" className="!text-[16px]" />
                  Book a free call
                </a>
              </div>

              <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
                {PERKS.map((p) => (
                  <li key={p} className="flex items-center gap-1.5 text-[12px] text-(--c-ink-6)">
                    <MaterialIcon name="check_circle" className="!text-[15px] text-[#ff6b00]" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <SectionVisual
              name="about-cta"
              alt="Start a project conversation with Codeebe"
              size="hero"
              className="hidden lg:block"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
