import Link from "next/link";
import { SectionVisual } from "@/components/brand/SectionVisual";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { Accent, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Stagger, StaggerItem } from "./Stagger";

const OPTIONS = [
  {
    icon: "rocket_launch",
    title: "Quick launch",
    text: "A polished first version in a few weeks, to test your idea with real customers.",
  },
  {
    icon: "inventory_2",
    title: "Fixed project",
    text: "One clear scope, one agreed price, delivered in planned stages.",
  },
  {
    icon: "groups",
    title: "Your own team",
    text: "Designers and developers working with you month to month as you grow.",
  },
  {
    icon: "healing",
    title: "Rescue & refresh",
    text: "Already have something that isn't working? We'll fix it up and make it shine.",
  },
] as const;

export function HomeWaysToWork() {
  return (
    <section className="landing-section-gap">
      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <SectionVisual name="home-shape" alt="Building blocks in different shapes" size="hero" />
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Ways to work together"
              title={
                <>
                  Choose the shape
                  <br />
                  <Accent>that suits you.</Accent>
                </>
              }
              lead="Start small or go all in. You can always change the shape later."
            />
            <Link
              href="/packages"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-(--c-btn) px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#ff6b00]"
            >
              See packages & prices
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OPTIONS.map((option) => (
            <StaggerItem key={option.title} className="h-full">
              <article className="group h-full rounded-[26px] border border-(--c-line)/[0.06] bg-(--c-card)/85 p-7 shadow-[0_22px_55px_-38px_rgba(120,72,42,0.5)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[#ff6b00]/35">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-(--c-tint) text-[#ff6b00] transition-colors group-hover:bg-[#ff6b00] group-hover:text-white">
                  <MaterialIcon name={option.icon} className="!text-[24px]" />
                </span>
                <h3 className="mt-6 font-[family-name:var(--font-family-display)] text-xl font-bold tracking-[-0.02em] text-(--c-ink)">
                  {option.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-(--c-ink-6)">{option.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
