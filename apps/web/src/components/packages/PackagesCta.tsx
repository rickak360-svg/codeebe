"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";
import { siteConfig } from "@/config/site";

export function PackagesCta() {
  return (
    <section className="border-t border-(--c-line)/[0.08] py-16 sm:py-20">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[28px] border border-[#FF7A00]/20 bg-gradient-to-br from-[#FF7A00]/[0.08] to-transparent p-8 sm:p-12"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_0%_0%,rgba(255,107,0,0.14),transparent)]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="text-center lg:text-left">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7A00]/80">
                Need guidance?
              </p>
              <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold leading-tight text-(--c-ink) sm:text-4xl">
                Not sure where to start? We&apos;ll plan it with you.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-[14px] leading-relaxed text-(--c-ink-6) lg:mx-0">
                Skip the configurator and talk to our team. We&apos;ll map your scope,
                recommend the right package, and send a detailed quotation.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  href="/estimate"
                  className="flex items-center gap-2 rounded-2xl bg-[#FF7A00] px-6 py-3 text-sm font-semibold text-[#090909] shadow-[0_6px_28px_-6px_rgba(255,122,0,0.55)] transition-colors hover:bg-[#FF9333]"
                >
                  <MaterialIcon name="calculate" className="!text-[16px]" />
                  Get a Free Estimate
                </Link>
                <a
                  href={siteConfig.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-2xl border border-(--c-line)/15 px-6 py-3 text-sm font-medium text-(--c-ink-3) transition-all hover:border-[#FF7A00]/40 hover:text-(--c-ink)"
                >
                  <MaterialIcon name="calendar_today" className="!text-[16px]" />
                  Book a Discovery Call
                </a>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-2xl border border-(--c-line)/15 px-6 py-3 text-sm font-medium text-(--c-ink-3) transition-all hover:border-[#22C55E]/50 hover:text-(--c-ink)"
                >
                  <MaterialIcon name="chat" className="!text-[16px]" />
                  WhatsApp us
                </a>
              </div>
            </div>

            <SectionVisual
              name="packages-cta"
              alt="Get guidance choosing the right project package"
              className="mx-auto w-full max-w-[340px] lg:max-w-none [&_img]:aspect-[4/3]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
