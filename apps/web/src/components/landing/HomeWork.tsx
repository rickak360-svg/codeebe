"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import { showcaseSlugs } from "@/data/landing";
import { Accent, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const TINTS = [
  "bg-(--c-card-tint-1)",
  "bg-(--c-card-tint-2)",
  "bg-(--c-card-tint-3)",
  "bg-(--c-card-tint-4)",
] as const;

export function HomeWork({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.screenshots?.length).slice(0, showcaseSlugs.length);
  const [active, setActive] = useState(0);

  return (
    <section id="portfolio" className="landing-section-gap scroll-mt-28">
      <div className="site-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Real products.
                <br />
                <Accent>Real businesses.</Accent>
              </>
            }
            lead="A few of the websites and platforms we've built and launched for our clients."
          />
          <Link
            href="/portfolio"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-(--c-line)/15 bg-(--c-card)/70 px-5 py-2.5 text-sm font-semibold text-(--c-ink) transition-colors hover:border-[#ff6b00]/50 hover:text-(--c-accent-ink) md:self-auto"
          >
            See all projects
            <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
          </Link>
        </div>

        <Reveal className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
          {/* Preview — big picture of the selected project (first on phones) */}
          <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-[32px] border border-(--c-line)/[0.06] shadow-[0_30px_80px_-44px_rgba(120,72,42,0.55)] sm:aspect-[16/11] lg:order-2 lg:aspect-auto lg:min-h-[540px]">
            {featured.map((project, index) => {
              const isActive = index === active;
              const cover = project.screenshots?.[0];
              return (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  aria-hidden={!isActive}
                  tabIndex={isActive ? 0 : -1}
                  className={`group absolute inset-0 flex items-center justify-center px-5 py-8 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-10 ${TINTS[index % TINTS.length]} ${
                    isActive ? "z-10 translate-y-0 opacity-100" : "pointer-events-none z-0 translate-y-3 opacity-0"
                  }`}
                >
                  <div className="w-full max-w-[620px] overflow-hidden rounded-[18px] border border-(--c-line)/[0.08] bg-(--c-card) shadow-[0_34px_70px_-30px_rgba(60,34,16,0.55)] transition-transform duration-500 group-hover:-translate-y-1.5">
                    <div className="flex items-center gap-1.5 border-b border-(--c-line)/[0.06] px-4 py-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a5c]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ffc27a]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-(--c-line-soft)" />
                      <span className="ml-3 truncate rounded-full bg-(--c-bg) px-3 py-0.5 text-[11px] text-(--c-ink-8)">
                        {project.name}
                      </span>
                    </div>
                    <div className="relative aspect-[1024/530] w-full bg-(--c-bg)">
                      {cover ? (
                        <Image
                          src={cover}
                          alt={`${project.name} website`}
                          fill
                          priority={index === 0}
                          sizes="(max-width: 1024px) 92vw, 620px"
                          className="object-cover object-top"
                        />
                      ) : null}
                    </div>
                  </div>

                  <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-(--c-btn) px-4 py-2 text-[13px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 max-lg:opacity-100">
                    View case study
                    <span aria-hidden>↗</span>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Project list — pick one to preview it */}
          <ul className="order-2 flex flex-col gap-3 lg:order-1 lg:justify-center" role="list">
            {featured.map((project, index) => {
              const isActive = index === active;
              return (
                <li key={project.slug}>
                  <div
                    onMouseEnter={() => setActive(index)}
                    className={`rounded-[28px] border transition-[background-color,border-color,box-shadow] duration-300 ${
                      isActive
                        ? "border-(--c-line)/[0.08] bg-(--c-card) shadow-[0_24px_60px_-36px_rgba(120,72,42,0.5)]"
                        : "border-transparent hover:bg-(--c-card)/50"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      aria-expanded={isActive}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span
                        className={`font-[family-name:var(--font-family-display)] text-sm font-bold tabular-nums transition-colors ${
                          isActive ? "text-[#ff6b00]" : "text-(--c-ink-8)"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-(--c-accent-ink)">
                          {project.category}
                        </span>
                        <span
                          className={`mt-1 block font-[family-name:var(--font-family-display)] text-[1.45rem] font-bold leading-tight tracking-[-0.02em] transition-colors sm:text-[1.65rem] ${
                            isActive ? "text-(--c-ink)" : "text-(--c-ink-5)"
                          }`}
                        >
                          {project.name}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm transition-all duration-300 ${
                          isActive
                            ? "rotate-45 border-[#ff6b00] bg-[#ff6b00] text-white"
                            : "border-(--c-line)/15 text-(--c-ink-6)"
                        }`}
                      >
                        +
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-6 pl-[3.25rem] sm:px-6 sm:pl-[3.75rem]">
                          <p className="max-w-md text-[15px] leading-relaxed text-(--c-ink-6)">
                            {project.shortDescription}
                          </p>
                          <Link
                            href={`/projects/${project.slug}`}
                            tabIndex={isActive ? 0 : -1}
                            className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-(--c-ink) transition-colors hover:text-(--c-accent-ink)"
                          >
                            View case study
                            <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
