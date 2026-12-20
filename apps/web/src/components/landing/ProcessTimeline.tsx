import { SectionVisual } from "@/components/brand/SectionVisual";
import { Accent, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Stagger, StaggerItem } from "./Stagger";

const STEPS = [
  {
    step: "01",
    title: "Talk it through",
    text: "A relaxed call about your idea, your customers and what success looks like.",
  },
  {
    step: "02",
    title: "Get a clear plan",
    text: "A written plan with the price, the timeline and exactly what you'll get.",
  },
  {
    step: "03",
    title: "Watch it come alive",
    text: "We design and build in short rounds, and you try it out every week.",
  },
  {
    step: "04",
    title: "Launch and grow",
    text: "We go live together, then keep improving it as your business grows.",
  },
] as const;

export function ProcessTimeline() {
  return (
    <section id="process" className="landing-section-gap scroll-mt-28">
      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From first chat
                <br />
                <Accent>to launch day.</Accent>
              </>
            }
            lead="Four simple steps. No jargon, no guesswork — you always know what happens next."
          />
          <Reveal>
            <SectionVisual name="home-process" alt="A path from idea to launch" size="hero" />
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <StaggerItem key={step.step} className="h-full">
              <article
                className={`relative h-full overflow-hidden rounded-[26px] border p-7 ${
                  index === 3
                    ? "border-[#ff6b00] bg-[#ff6b00] text-white shadow-[0_26px_60px_-30px_rgba(255,107,0,0.7)]"
                    : "border-(--c-line)/[0.06] bg-(--c-card)/85 shadow-[0_22px_55px_-38px_rgba(120,72,42,0.5)]"
                }`}
              >
                <span
                  className={`font-[family-name:var(--font-family-display)] text-5xl font-extrabold tracking-[-0.04em] ${
                    index === 3 ? "text-white/90" : "text-[#ff6b00]/85"
                  }`}
                >
                  {step.step}
                </span>
                <h3
                  className={`mt-6 font-[family-name:var(--font-family-display)] text-xl font-bold tracking-[-0.02em] ${
                    index === 3 ? "text-white" : "text-(--c-ink)"
                  }`}
                >
                  {step.title}
                </h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${index === 3 ? "text-white/85" : "text-(--c-ink-6)"}`}>
                  {step.text}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
