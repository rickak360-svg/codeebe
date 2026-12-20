"use client";

import { motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";

const STEPS = [
  { icon: "record_voice_over", color: "#ff6b00", step: "01", title: "Discovery Call",       desc: "30-min session to understand your vision, users, and constraints. We ask the hard questions early so the build goes smoothly." },
  { icon: "assignment",        color: "#ff6b00", step: "02", title: "Plan and proposal",      desc: "We write a clear project plan with what is included, the timeline, and a line-by-line estimate before any build begins." },
  { icon: "design_services",   color: "#ff6b00", step: "03", title: "Design",                 desc: "Every screen is designed for review. You approve the flow and look before we build, so there are no surprises later." },
  { icon: "code",              color: "#ff6b00", step: "04", title: "Build in stages",        desc: "We work in short cycles with demos and a shared task board. You always know what is happening next." },
  { icon: "bug_report",        color: "#ff6b00", step: "05", title: "Careful checks",         desc: "We test the important journeys, check the experience on different devices, and review safety before launch." },
  { icon: "rocket_launch",     color: "#ff6b00", step: "06", title: "Launch and handover",    desc: "We publish the product, set up the domain, and walk you through everything with notes and a recorded tour." },
];

export function ServicesProcess() {
  return (
    <section id="process" className="scroll-mt-28 py-20 sm:py-24">
      <div className="site-container">
        <div className="mb-12 text-center">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]/80">Delivery Model</p>
          <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold text-(--c-ink) sm:text-4xl">
            How we deliver
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[14px] text-(--c-ink-6)">
            A transparent, phased process that keeps your project on track from brief to launch.
          </p>
        </div>
        <SectionVisual
          name="services-process"
          alt="Six-step delivery process from discovery to launch"
          className="mb-10"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.38 }}
              className="group relative overflow-hidden rounded-2xl border border-(--c-line)/[0.08] bg-(--c-surface) p-6"
            >
              {/* step number watermark */}
              <p className="absolute -right-2 -top-3 select-none font-mono text-6xl font-extrabold text-(--c-ink)/[0.06]">
                {step.step}
              </p>
              <div
                className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl transition-transform group-hover:scale-110"
                style={{ background: `${step.color}18` }}
              >
                <MaterialIcon name={step.icon} className="!text-[20px]" style={{ color: step.color }} />
              </div>
              <p className="mb-0.5 font-mono text-[10px] font-bold tracking-widest" style={{ color: step.color }}>
                STEP {step.step}
              </p>
              <h3 className="mb-2 text-[14px] font-semibold text-(--c-ink)">{step.title}</h3>
              <p className="text-[12.5px] leading-relaxed text-(--c-ink-6)">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
