"use client";

import { motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { SectionVisual } from "@/components/brand/SectionVisual";

const PILLARS = [
  { icon: "lightbulb", title: "Start with the outcome", body: "We begin with what your customers need to do, not a long feature list." },
  { icon: "account_tree", title: "Built to last", body: "You get something your team can extend later, without starting over." },
  { icon: "speed", title: "Launch, then grow", body: "Start with what matters now, on a base that can grow with you." },
  { icon: "handshake", title: "Open partnership", body: "Weekly updates, honest timelines and clear assumptions before we build." },
];

export function AboutMission() {
  return (
    <section id="mission" className="scroll-mt-28 py-14 sm:py-20">
      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]/80">Our Mission</p>
            <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold leading-tight text-(--c-ink) sm:text-4xl">
              A partner, <span className="text-[#ff6b00]">not just a vendor</span>
            </h2>

            <div className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-(--c-ink-5)">
              <p>
                Codeebe was born out of frustration. Too many founders came to us after agencies that
                over-promised, under-delivered and left them with something nobody could maintain.
              </p>
              <p>
                So we do it differently. We are the team you actually want: one that understands your
                business, talks in plain language and builds things that last.
              </p>
            </div>

            <figure className="mt-6 rounded-2xl border-l-4 border-[#ff6b00] bg-(--c-surface) p-4 pl-5">
              <p className="text-[14px] font-medium italic leading-relaxed text-(--c-ink-3)">
                &ldquo;We treat every project like it&apos;s our own business on the line.&rdquo;
              </p>
              <figcaption className="mt-2 text-[11.5px] text-(--c-ink-7)">Team Codeebe</figcaption>
            </figure>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["A", "R", "S"].map((l) => (
                  <div
                    key={l}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-(--c-bg) bg-[#ff6b00]/20 text-xs font-bold text-[#ff6b00]"
                  >
                    {l}
                  </div>
                ))}
              </div>
              <p className="text-[13px] text-(--c-ink-6)">
                A core team of builders, designers and product thinkers across India
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <SectionVisual
              name="about-mission"
              alt="Codeebe mission and partnership principles"
              size="hero"
            />
          </motion.div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.38 }}
              className="group rounded-2xl border border-(--c-line)/[0.08] bg-(--c-surface) p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff6b00]/30 hover:shadow-[0_18px_36px_-24px_rgba(255,107,0,0.5)]"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff6b00]/12 text-[#ff6b00]">
                <MaterialIcon name={p.icon} className="!text-[20px]" />
              </div>
              <p className="mb-1.5 text-[14px] font-semibold text-(--c-ink)">{p.title}</p>
              <p className="text-[12.5px] leading-relaxed text-(--c-ink-6)">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
