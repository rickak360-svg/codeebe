"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { engineeringProcess } from "@/data/landing";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";

const STEP_ICONS = [
  "travel_explore",
  "strategy",
  "architecture",
  "code",
  "verified",
  "rocket_launch",
] as const;

export function AboutProcess() {
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.7", "end 0.65"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.35 });
  const lastIndex = engineeringProcess.length - 1;

  return (
    <section id="process" className="scroll-mt-28 py-16 sm:py-24">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: sticky intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="text-center lg:text-left">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]/80">How We Work</p>
              <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold leading-tight text-(--c-ink) sm:text-4xl">
                How a project moves forward
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-(--c-ink-6) lg:mx-0">
                From the first chat to launch day, a clear step-by-step plan that keeps you in control.
              </p>
            </div>
            <SectionVisual
              name="about-process"
              alt="Steps from the first conversation to launch"
              size="hero"
              className="mt-8 hidden lg:block"
            />
          </div>

          {/* Right: timeline */}
          <div ref={trackRef} className="relative">
            <div className="pointer-events-none absolute bottom-6 left-[21px] top-6 w-[2px] sm:left-[23px]">
              <div className="absolute inset-0 rounded-full bg-(--c-line)/[0.08]" />
              <motion.div
                style={{ scaleY: progress }}
                className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-[#ff6b00] to-[#ff9a00]"
              />
            </div>

            <div className="space-y-4">
              {engineeringProcess.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex items-start gap-4 sm:gap-5"
                >
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#ff6b00]/30 bg-(--c-bg) text-[#ff6b00] shadow-[0_0_0_4px_var(--c-bg)] transition-all duration-300 group-hover:bg-[#ff6b00] group-hover:text-white sm:h-12 sm:w-12">
                    <MaterialIcon name={STEP_ICONS[i] ?? "check_circle"} className="!text-[20px] sm:!text-[22px]" />
                  </div>

                  <div className="min-w-0 flex-1 rounded-2xl border border-(--c-line)/[0.08] bg-(--c-surface) p-4 transition-all duration-300 group-hover:border-[#ff6b00]/25 group-hover:shadow-[0_16px_32px_-24px_rgba(255,107,0,0.5)] sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[14.5px] font-semibold text-(--c-ink) sm:text-[15px]">{step.title}</h3>
                      <span className="shrink-0 font-mono text-[11px] font-semibold tracking-widest text-[#ff6b00]/60">
                        {step.step}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-(--c-ink-6) sm:text-[13px]">
                      {step.description}
                    </p>
                    {i === lastIndex && (
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#ff6b00]/25 bg-[#ff6b00]/[0.08] px-3 py-1 text-[11px] font-medium text-[#ff6b00]">
                        <MaterialIcon name="check_circle" className="!text-[13px]" />
                        Live and supported
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
