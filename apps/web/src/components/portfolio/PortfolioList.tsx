"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Project } from "@/lib/projects";
import { showcaseSlugs } from "@/data/landing";
import { PortfolioProjectCard } from "./PortfolioProjectCard";

const ALL = "All projects";

function CategoryButton({
  category,
  count,
  selected,
  onSelect,
  stacked = false,
}: {
  category: string;
  count: number;
  selected: boolean;
  onSelect: () => void;
  stacked?: boolean;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onSelect}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[12.5px] font-medium transition-colors ${
        stacked ? "w-full justify-between rounded-2xl px-3.5" : "shrink-0"
      } ${
        selected
          ? "border-[#ff6b00] bg-[#ff6b00] text-[#1a0a00]"
          : "border-(--c-line)/10 bg-(--c-surface) text-(--c-ink-5) hover:border-[#ff6b00]/35 hover:text-(--c-ink)"
      }`}
    >
      <span>{category}</span>
      <span
        className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
          selected ? "bg-black/10 text-[#1a0a00]/75" : "bg-(--c-surface-2) text-(--c-ink-7)"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function FloatingPanel({
  top,
  className,
  children,
}: {
  top: number;
  className?: string;
  children: ReactNode;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState<{ mode: "static" | "fixed" | "end"; left: number; width: number; height: number }>({
    mode: "static",
    left: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const update = () => {
      const anchor = anchorRef.current;
      const panel = panelRef.current;
      const section = anchor?.closest("section");
      if (!anchor || !panel || !section) return;

      const anchorBox = anchor.getBoundingClientRect();
      const sectionBox = section.getBoundingClientRect();
      const height = panel.offsetHeight;
      const width = anchorBox.width;
      const left = anchorBox.left;

      if (anchorBox.top > top) {
        setPin({ mode: "static", left, width, height });
        return;
      }

      if (sectionBox.bottom <= top + height + 16) {
        setPin({ mode: "end", left, width, height });
        return;
      }

      setPin({ mode: "fixed", left, width, height });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const section = anchorRef.current?.closest("section");
    const observer = section ? new ResizeObserver(update) : null;
    if (section && observer) observer.observe(section);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer?.disconnect();
    };
  }, [top]);

  return (
    <div
      ref={anchorRef}
      className={`relative ${className ?? ""}`}
      style={pin.mode === "static" ? undefined : { height: pin.height }}
    >
      <div
        ref={panelRef}
        style={
          pin.mode === "fixed"
            ? { position: "fixed", top, left: pin.left, width: pin.width, zIndex: 30 }
            : pin.mode === "end"
              ? { position: "absolute", right: 0, bottom: 0, left: 0 }
              : undefined
        }
      >
        {children}
      </div>
    </div>
  );
}

export function PortfolioList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(ALL);
  const resultsRef = useRef<HTMLDivElement>(null);
  const skipScroll = useRef(true);

  useEffect(() => {
    if (skipScroll.current) {
      skipScroll.current = false;
      return;
    }
    const results = resultsRef.current;
    if (!results) return;
    const top = results.getBoundingClientRect().top;
    if (top < 132) {
      window.scrollTo({ top: window.scrollY + top - 140, behavior: "smooth" });
    }
  }, [active]);

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(projects.map((project) => project.category))).sort()],
    [projects],
  );

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = { [ALL]: projects.length };
    for (const project of projects) {
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    }
    return counts;
  }, [projects]);

  const featured = useMemo(
    () =>
      showcaseSlugs
        .map((slug) => projects.find((project) => project.slug === slug))
        .filter((project): project is Project => Boolean(project)),
    [projects],
  );

  const featuredSlugs = useMemo(() => new Set(featured.map((project) => project.slug)), [featured]);

  const filtered =
    active === ALL ? projects : projects.filter((project) => project.category === active);

  const showFeatured = active === ALL && featured.length > 0;
  const lead = showFeatured ? featured[0] : null;
  const featuredRest = showFeatured ? featured.slice(1) : [];
  const remaining = showFeatured
    ? filtered.filter((project) => !featuredSlugs.has(project.slug))
    : filtered;

  const filters = (stacked: boolean) =>
    categories.map((category) => (
      <CategoryButton
        key={category}
        category={category}
        count={countsByCategory[category] ?? 0}
        selected={active === category}
        stacked={stacked}
        onSelect={() => setActive(category)}
      />
    ));

  return (
    <section className="pb-16 sm:pb-20">
      <div className="mx-auto w-full max-w-[var(--site-max-width)] px-5">
        <FloatingPanel top={116} className="z-30 mb-6 lg:hidden">
          <div className="rounded-[22px] border border-(--c-line)/[0.08] bg-(--c-card)/92 p-2 shadow-[0_16px_40px_-28px_rgba(40,24,12,0.45)] backdrop-blur-md">
            <div
              role="tablist"
              aria-label="Project categories"
              className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {filters(false)}
            </div>
          </div>
        </FloatingPanel>

        <div className="lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-8">
          <aside className="hidden lg:block">
            <FloatingPanel top={128}>
              <div className="max-h-[calc(100vh-9rem)] overflow-y-auto rounded-[26px] border border-(--c-line)/[0.08] bg-(--c-card)/92 p-3 shadow-[0_18px_40px_-30px_rgba(40,24,12,0.4)] backdrop-blur-md">
                <p className="px-2 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--c-ink-6)">
                  Categories
                </p>
                <div role="tablist" aria-label="Project categories" className="flex flex-col gap-1.5">
                  {filters(true)}
                </div>
              </div>
            </FloatingPanel>
          </aside>

          <div ref={resultsRef}>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]">
                  {active === ALL ? "Featured" : "Filtered"}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-family-display)] text-[1.8rem] font-bold tracking-[-0.03em] text-(--c-ink) sm:text-[2.2rem]">
                  {active === ALL ? "Selected work" : active}
                </h2>
              </div>
              <p className="text-sm font-medium text-(--c-ink-6)">
                {filtered.length} {filtered.length === 1 ? "project" : "projects"}
              </p>
            </div>

            {lead ? (
              <div className="mb-6">
                <PortfolioProjectCard project={lead} featured lead priority />
              </div>
            ) : null}

            {featuredRest.length > 0 ? (
              <div className="mb-12 grid gap-5 md:grid-cols-2">
                {featuredRest.map((project, index) => (
                  <PortfolioProjectCard
                    key={project.slug}
                    project={project}
                    featured
                    priority={index < 1}
                  />
                ))}
              </div>
            ) : null}

            {remaining.length > 0 ? (
              <div>
                {showFeatured ? (
                  <div className="mb-6">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#ff6b00]">
                      More work
                    </p>
                    <h2 className="mt-2 font-[family-name:var(--font-family-display)] text-[1.8rem] font-bold tracking-[-0.03em] text-(--c-ink) sm:text-[2.2rem]">
                      Other launched products
                    </h2>
                  </div>
                ) : null}
                <div className="grid gap-5 md:grid-cols-2">
                  {remaining.map((project, index) => (
                    <PortfolioProjectCard
                      key={project.slug}
                      project={project}
                      priority={!showFeatured && index < 2}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {filtered.length === 0 ? (
              <div className="mt-8 flex flex-col items-center gap-3 rounded-[28px] border border-(--c-line)/[0.06] bg-(--c-card)/70 px-6 py-16 text-center">
                <p className="text-[15px] text-(--c-ink-6)">No projects in this category yet.</p>
                <button
                  type="button"
                  onClick={() => setActive(ALL)}
                  className="text-sm font-semibold text-[#ff6b00]"
                >
                  Show all projects
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
