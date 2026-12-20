import { SectionVisual } from "@/components/brand/SectionVisual";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { Accent, SectionHeading } from "./SectionHeading";
import { Stagger, StaggerItem } from "./Stagger";

const FEATURES = [
  {
    image: "home-look",
    title: "Get found. Get trusted.",
    text: "Customers decide in seconds. We make sure they find you, like what they see and feel safe choosing you.",
    points: [
      "Custom design that matches your brand",
      "Loads fast on any phone, even on slow networks",
      "Set up to show on Google search and Maps",
      "Reviews and photos that build trust",
    ],
  },
  {
    image: "home-grow",
    title: "Turn visitors into regulars.",
    text: "A good website doesn't stop at the first sale. It helps you serve customers and bring them back.",
    points: [
      "Easy payments by UPI, cards and wallets",
      "Automatic WhatsApp and email updates",
      "Customer accounts, offers and repeat orders",
      "Simple reports on what's selling",
    ],
  },
] as const;

export function HomeFeaturePair() {
  return (
    <section className="landing-section-gap">
      <div className="site-container">
        <SectionHeading
          align="center"
          eyebrow="Why it works"
          title={
            <>
              Made to impress.
              <br />
              <Accent>Built to grow.</Accent>
            </>
          }
          lead="Looks that win trust, plus the tools that keep customers coming back."
        />

        <Stagger className="mt-14 grid gap-6 lg:grid-cols-2">
          {FEATURES.map((feature) => (
            <StaggerItem key={feature.title} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[32px] border border-(--c-line)/[0.06] bg-(--c-card)/85 shadow-[0_28px_70px_-40px_rgba(120,72,42,0.5)]">
                <SectionVisual name={feature.image} alt={feature.title} size="card" />
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <h3 className="font-[family-name:var(--font-family-display)] text-3xl font-extrabold tracking-[-0.03em] text-(--c-ink) sm:text-[2.2rem]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-(--c-ink-5)">{feature.text}</p>
                  <ul className="mt-6 space-y-3">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-center gap-3 text-[15px] text-(--c-ink-3)">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ff6b00] text-white">
                          <MaterialIcon name="check" className="!text-[15px]" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
