"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";
import { siteConfig } from "@/config/site";

const CHIPS = [
  { icon: "workspace_premium", label: "Product-first" },
  { icon: "request_quote", label: "Fixed, written price" },
  { icon: "rocket_launch", label: "Launch-ready delivery" },
] as const;

export function AboutHero() {
  return (
    <section className="relative overflow-hidden pt-[8.5rem] pb-6 sm:pt-[9.5rem]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_85%_20%,rgba(255,107,0,0.12),transparent)]"
        aria-hidden
      />
      <div className="site-container relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-[#ff6b00]/25 bg-[#ff6b00]/[0.08] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff6b00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b00]" />
              About Codeebe
            </p>

            <h1 className="mt-5 font-[family-name:var(--font-family-display)] text-4xl font-bold leading-[1.1] text-(--c-ink) sm:text-5xl lg:text-[3.4rem]">
              We build products that{" "}
              <span className="bg-gradient-to-r from-[#ff6b00] to-[#ff9a00] bg-clip-text text-transparent">
                scale and last
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-(--c-ink-5) lg:mx-0">
              We are a product studio that works alongside founders and business owners to turn ideas into
              websites, stores, apps and custom software, with a clear plan and a fixed price.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="/estimate"
                className="inline-flex items-center gap-2 rounded-xl bg-[#ff6b00] px-6 py-3 text-sm font-semibold text-[#1a0a00] shadow-[0_8px_28px_-8px_rgba(255,107,0,0.6)] transition-colors hover:bg-[#ff8533]"
              >
                <MaterialIcon name="rocket_launch" className="!text-[16px]" />
                Get a free estimate
              </Link>
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-(--c-line)/15 bg-(--c-surface) px-6 py-3 text-sm font-medium text-(--c-ink-3) transition-colors hover:border-[#ff6b00]/40 hover:text-(--c-ink)"
              >
                <MaterialIcon name="calendar_today" className="!text-[16px]" />
                Book a free call
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
              {CHIPS.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5 text-[12px] text-(--c-ink-6)">
                  <MaterialIcon name={c.icon} className="!text-[15px] text-[#ff6b00]" />
                  {c.label}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <SectionVisual
              name="about-hero"
              alt="A small team gathered around a shared product"
              priority
              size="hero"
            />
            <div className="hero-float absolute -bottom-4 left-4 hidden items-center gap-2.5 rounded-2xl border border-(--c-line)/10 bg-(--c-surface) px-3.5 py-2.5 shadow-[0_14px_34px_-14px_rgba(120,72,42,0.45)] sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ff6b00]/12 text-[#ff6b00]">
                <MaterialIcon name="task_alt" className="!text-[18px]" />
              </span>
              <span>
                <span className="block text-[13px] font-bold leading-none text-(--c-ink)">50+ projects</span>
                <span className="block text-[11px] text-(--c-ink-7)">delivered and live</span>
              </span>
            </div>
            <div className="hero-float-delay-2 absolute -top-4 right-4 hidden items-center gap-2.5 rounded-2xl border border-(--c-line)/10 bg-(--c-surface) px-3.5 py-2.5 shadow-[0_14px_34px_-14px_rgba(120,72,42,0.45)] sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ff6b00]/12 text-[#ff6b00]">
                <MaterialIcon name="verified_user" className="!text-[18px]" />
              </span>
              <span>
                <span className="block text-[13px] font-bold leading-none text-(--c-ink)">100% yours</span>
                <span className="block text-[11px] text-(--c-ink-7)">you own everything</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
