"use client";

import { motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";

const SERVICES = [
  {
    icon: "web",
    image: "service-saas",
    title: "Web apps and subscriptions",
    desc: "Give customers a polished place to sign in, manage their account, and pay for what they use. We build the screens your team and customers rely on every day.",
    includes: ["Customer accounts", "Online payments", "Team permissions", "Connected tools", "Admin overview"],
  },
  {
    icon: "auto_awesome",
    image: "service-ai",
    title: "Smart helpers and automations",
    desc: "Let routine work happen on its own. We set up helpful assistants, sort incoming documents, and connect the steps your team repeats every week.",
    includes: ["Smart replies", "Document sorting", "Customer assistants", "Data cleanup", "Repeat-task automation"],
  },
  {
    icon: "storefront",
    image: "service-commerce",
    title: "Online stores and marketplaces",
    desc: "Sell with confidence. We design product pages, a smooth checkout, and simple tools for orders, payments, and sellers.",
    includes: ["Product pages", "Cart and checkout", "Secure payments", "Order tracking", "Seller areas"],
  },
  {
    icon: "phone_iphone",
    image: "service-mobile",
    title: "iPhone and Android apps",
    desc: "Put your service in people’s pockets. We design and launch apps that feel natural on both phones, with alerts and accounts that stay in sync.",
    includes: ["iPhone and Android", "Helpful alerts", "Works offline", "Account sync", "Store launch"],
  },
  {
    icon: "edit_note",
    image: "service-cms",
    title: "Websites your team can update",
    desc: "A beautiful site should stay easy to manage. We build pages your team can edit, with clear training so you are never stuck waiting on a developer.",
    includes: ["Custom design", "Easy editing", "Fast pages", "Search-friendly pages", "Handover training"],
  },
  {
    icon: "hub",
    image: "service-api",
    title: "Reliable systems behind the scenes",
    desc: "Keep the parts of your business talking to each other. We connect sign-in, payments, schedules, and live updates so everything stays in step.",
    includes: ["Secure sign-in", "Connected services", "Scheduled tasks", "Live updates", "Usage limits"],
  },
];

export function ServicesGrid() {
  return (
    <section id="capabilities" className="scroll-mt-28 pt-10 pb-20 sm:pt-12 sm:pb-24">
      <div className="site-container">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]/80">What we offer</p>
          <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-semibold text-(--c-ink) sm:text-4xl">
            Services built around your customers
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--c-ink-6)">
            From a first website to a product people use every day, each service is shaped around a clear outcome.
          </p>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc, i) => (
            <motion.article
              key={svc.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-(--c-line)/[0.06] bg-(--c-surface) shadow-[0_18px_40px_-28px_rgba(120,72,42,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-26px_rgba(120,72,42,0.5)]"
            >
              <SectionVisual name={svc.image} alt={`${svc.title} illustration`} size="card" />
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#ff6b00]/10">
                    <MaterialIcon name={svc.icon} className="!text-[20px] text-[#ff6b00]" />
                  </div>
                  <h3 className="font-[family-name:var(--font-family-display)] text-[1.15rem] font-semibold leading-snug text-(--c-ink)">
                    {svc.title}
                  </h3>
                </div>
                <p className="mb-5 flex-1 text-[14px] leading-relaxed text-(--c-ink-6)">{svc.desc}</p>
                <ul className="flex flex-wrap gap-2">
                  {svc.includes.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-(--c-tint-2) px-3 py-1 text-[12px] font-medium text-(--c-pill-ink)"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
