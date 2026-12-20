"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultTransition } from "@/lib/motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { HeroIdeaBar } from "./HeroIdeaBar";
import { HeroStage } from "./HeroStage";
import { LandingBackdrop } from "./LandingBackdrop";
import { ProjectBriefModal } from "./ProjectBriefModal";
import { SiteContainer } from "./SiteContainer";
import { usePreloaderDone } from "./usePreloaderDone";
import { useReducedMotion } from "./useReducedMotion";

const HERO_PROMISES = [
  { icon: "payments", title: "Price agreed upfront", text: "No surprise bills later." },
  { icon: "visibility", title: "Progress every week", text: "See it grow as we build." },
  { icon: "support_agent", title: "Care after launch", text: "We stay when it goes live." },
] as const;

function HeroLines() {
  return (
    <svg
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    >
      <g fill="none" stroke="#ff6b00" strokeLinecap="round">
        <path d="M-40 620 C 260 520, 420 700, 760 560 S 1240 300, 1500 380" strokeOpacity="0.22" strokeWidth="1.4" />
        <path d="M-40 660 C 300 560, 460 740, 800 600 S 1260 360, 1500 430" strokeOpacity="0.14" strokeWidth="1.2" />
        <path d="M900 -20 C 980 140, 1180 160, 1260 300 S 1420 520, 1500 520" strokeOpacity="0.16" strokeWidth="1.2" />
      </g>
      <g fill="#ff6b00">
        <circle cx="760" cy="560" r="4" fillOpacity="0.5" />
        <circle cx="1260" cy="300" r="3" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

export function HeroPremium() {
  const reduced = useReducedMotion();
  // Hold the entrance animation until the intro preloader starts lifting.
  const ready = usePreloaderDone();
  const [modalOpen, setModalOpen] = useState(false);
  const [idea, setIdea] = useState<string | undefined>();
  const [projectType, setProjectType] = useState<string | undefined>();

  function launch(nextIdea?: string, nextType?: string) {
    setIdea(nextIdea);
    setProjectType(nextType);
    setModalOpen(true);
  }

  return (
    <section
      id="hero"
      className="relative isolate w-full overflow-x-clip border-b border-[var(--landing-border-subtle)] bg-transparent pt-36 sm:pt-40 lg:pt-44"
    >
      <LandingBackdrop glowRight subtle />
      <HeroLines />

      {/* Fade only under the floating header — keep short so the hero isn't clipped */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-24 bg-gradient-to-b from-(--c-bg)/80 from-20% via-(--c-bg)/40 to-transparent sm:h-28 lg:h-32"
        aria-hidden
      />

      {/* Soft brand glows — clipped by overflow-x-clip so they never cause horizontal scroll */}
      <div
        className="pointer-events-none absolute -left-24 top-24 h-56 w-56 rounded-full bg-[#ff6b00]/12 blur-[90px] lg:hidden"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff6b00]/40 to-transparent"
        aria-hidden
      />

      <SiteContainer className="relative z-10 pb-14 pt-4 sm:pb-16 sm:pt-6 lg:pb-24 lg:pt-8">
        <div className="grid w-full min-w-0 items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,540px)] lg:gap-10 xl:gap-16">
          {/* Copy */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={ready ? "visible" : "hidden"}
            className="order-1 flex min-w-0 w-full flex-col items-start"
          >
            <motion.p
              variants={fadeUp}
              transition={defaultTransition(reduced)}
              className="inline-flex items-center gap-2 rounded-full border border-(--c-line)/[0.08] bg-(--c-card)/70 px-3.5 py-1.5 text-[13px] font-medium text-(--c-ink-4) shadow-[0_6px_20px_-14px_rgba(120,72,42,0.5)] backdrop-blur"
            >
              <span className="relative flex h-2 w-2" aria-hidden>
                {!reduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Taking on new projects this month
            </motion.p>

            <motion.h1
              variants={fadeUp}
              transition={defaultTransition(reduced)}
              className="mt-6 w-full font-[family-name:var(--font-family-display)] text-[2.7rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-(--c-ink) sm:text-[4rem] lg:text-[4rem] xl:text-[4.5rem]"
            >
              Your idea, built properly.{" "}
              <span className="text-[#ff6b00]">Launched with a plan.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={defaultTransition(reduced)}
              className="mt-6 max-w-[48ch] text-base leading-relaxed text-(--c-ink-5) md:text-lg md:leading-[1.6]"
            >
              Tell us what you want to build in one line. We&apos;ll show you the price and the
              timeline before any work begins.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={defaultTransition(reduced)}
              className="mt-8 w-full"
            >
              <HeroIdeaBar onLaunch={launch} />
            </motion.div>

            <motion.ul
              variants={fadeUp}
              transition={defaultTransition(reduced)}
              className="mt-9 grid w-full gap-4 border-t border-(--c-line)/[0.08] pt-6 sm:grid-cols-3"
            >
              {HERO_PROMISES.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff6b00]/12 text-[#ff6b00]">
                    <MaterialIcon name={item.icon} className="!text-[19px]" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-(--c-ink)">{item.title}</span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-(--c-ink-6)">{item.text}</span>
                  </span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Visual */}
          <div className="order-2 relative z-20 w-full min-w-0 overflow-visible">
            <HeroStage />
          </div>
        </div>
      </SiteContainer>

      <ProjectBriefModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialIdea={idea}
        initialType={projectType}
      />
    </section>
  );
}
