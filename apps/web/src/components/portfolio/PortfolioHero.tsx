import { Accent } from "@/components/landing/SectionHeading";

export function PortfolioHero({
  count,
  categories,
}: {
  count: number;
  categories: number;
}) {
  return (
    <section className="pt-[8.5rem] pb-4 sm:pt-[9.5rem] sm:pb-6">
      <div className="site-container">
        <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-(--c-accent-ink)">
          <span className="h-[7px] w-[7px] rounded-full bg-[#ff6b00]" aria-hidden />
          Portfolio
        </p>
        <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-family-display)] text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-(--c-ink) sm:text-5xl lg:text-[4.2rem]">
          Products built
          <br />
          <Accent>for real businesses.</Accent>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-(--c-ink-5) sm:text-lg">
          Websites, stores, and platforms we designed, built, and launched — each one with a
          full case study.
        </p>
        <p className="mt-6 text-sm font-medium text-(--c-ink-6)">
          {count} projects · {categories} categories
        </p>
      </div>
    </section>
  );
}
