"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";

const perks = [
  { icon: "payments", label: "Instant pricing" },
  { icon: "schedule", label: "Live timelines" },
  { icon: "verified", label: "No obligation" },
];

export function PackagesHero() {
  return (
    <section className="relative overflow-hidden pt-[7.5rem] pb-10 sm:pt-[8.5rem] sm:pb-14 lg:pb-16">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 20% 0%, rgba(255,122,0,0.08), transparent 70%), radial-gradient(ellipse 50% 50% at 90% 40%, rgba(255,147,51,0.06), transparent 70%)",
        }}
      />

      <div className="site-container relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left"
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF7A00]/25 bg-[#FF7A00]/[0.08] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#FF7A00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
              Project Configurator
            </p>

            <h1 className="font-[family-name:var(--font-family-display)] text-4xl font-bold leading-[1.1] text-(--c-ink) sm:text-5xl lg:text-[3.4rem]">
              Configure your{" "}
              <span className="bg-gradient-to-r from-[#FF7A00] to-[#FF9333] bg-clip-text text-transparent">
                perfect build
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-(--c-ink-6) lg:mx-0">
              Pick a service, choose a project type and package, and get an instant
              estimate tailored to your scope — in under a minute.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#choose-service"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#FF7A00] px-6 py-3 text-sm font-semibold text-[#090909] shadow-[0_8px_28px_-8px_rgba(255,122,0,0.6)] transition-colors hover:bg-[#FF9333]"
              >
                Start configuring
                <MaterialIcon name="arrow_downward" className="!text-[16px]" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-(--c-line)/15 px-6 py-3 text-sm font-medium text-(--c-ink-3) transition-all hover:border-[#FF7A00]/40 hover:text-(--c-ink)"
              >
                <MaterialIcon name="support_agent" className="!text-[16px]" />
                Talk to an expert
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {perks.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-1.5 rounded-xl px-3 py-1.5"
                  style={{
                    background: "color-mix(in srgb, var(--c-surface) 94%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--c-line) 8%, transparent)",
                  }}
                >
                  <MaterialIcon name={item.icon} className="!text-[14px] text-[#FF7A00]" />
                  <span className="font-mono text-[11px] text-(--c-ink-6)">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.12, duration: 0.5 }}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[460px] lg:justify-self-end"
          >
            <div
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] blur-3xl"
              style={{ background: "rgba(255,122,0,0.14)" }}
            />
            <SectionVisual
              name="packages-hero"
              alt="Three project package tiers with a recommended middle option"
              priority
              size="hero"
              className="[&_img]:aspect-[4/3]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
