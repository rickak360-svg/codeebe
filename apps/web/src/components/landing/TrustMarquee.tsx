"use client";

import { motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { useReducedMotion } from "./useReducedMotion";

const groups = [
  {
    icon: "devices",
    title: "Screens people enjoy",
    detail: "Web and mobile experiences that feel simple",
    items: ["Web", "Mobile"],
  },
  {
    icon: "dns",
    title: "Work that stays reliable",
    detail: "Sign-in, updates, and daily operations",
    items: ["Sign-in", "Updates"],
  },
  {
    icon: "database",
    title: "Information in order",
    detail: "Records and reports that stay easy to find",
    items: ["Records", "Reports"],
  },
  {
    icon: "hub",
    title: "Room to grow",
    detail: "Stores, subscriptions, and helpful automation",
    items: ["Stores", "Subscriptions", "Automation", "Support"],
  },
] as const;

export function TrustMarquee() {
  const reduced = useReducedMotion();

  return (
    <section className="landing-section-alt border-y py-12 sm:py-16">
      <div className="site-container">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff6b00]">
              How we work
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-family-display)] text-2xl font-semibold text-[var(--landing-on-surface)] sm:text-3xl">
              Built so launches stay calm
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--landing-on-surface-variant)]">
            The same care goes into websites, stores, and products people use every day.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {groups.map((group, index) => (
            <motion.article
              key={group.title}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: reduced ? 0 : index * 0.06, duration: 0.4 }}
              className="rounded-[22px] border border-[var(--landing-border)] bg-[var(--landing-card-bg)] p-5 shadow-[0_12px_32px_-24px_rgba(47,38,32,0.45)]"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff6b00]/12">
                <MaterialIcon name={group.icon} className="!text-[22px] text-[#ff6b00]" />
              </div>
              <h3 className="text-[15px] font-semibold text-[var(--landing-on-surface)]">{group.title}</h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--landing-on-surface-variant)]">
                {group.detail}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--landing-border)] bg-[var(--landing-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--landing-on-surface-soft)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
