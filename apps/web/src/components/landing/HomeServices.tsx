import Link from "next/link";
import { SectionVisual } from "@/components/brand/SectionVisual";
import { Accent, SectionHeading } from "./SectionHeading";
import { Stagger, StaggerItem } from "./Stagger";

const SERVICES = [
  {
    image: "service-saas",
    label: "Web applications",
    title: "Custom software for your business",
    text: "Booking systems, client portals, membership sites and admin dashboards — built for how you work.",
  },
  {
    image: "service-commerce",
    label: "E-commerce",
    title: "Online stores that sell",
    text: "Your products online with secure payments, delivery tracking and stock management.",
  },
  {
    image: "service-cms",
    label: "Websites",
    title: "Business websites you can edit",
    text: "A modern company website with a simple editor, so you can change text and photos yourself.",
  },
  {
    image: "service-mobile",
    label: "Mobile apps",
    title: "iPhone & Android apps",
    text: "Your own app, published on the App Store and Google Play, with push notifications.",
  },
  {
    image: "service-ai",
    label: "AI chatbots & automation",
    title: "Chatbots that reply 24/7",
    text: "An AI assistant on your website or WhatsApp, plus automatic emails, invoices and reports.",
  },
  {
    image: "service-api",
    label: "Integrations",
    title: "Connect the tools you already use",
    text: "Link payments, WhatsApp, Google Sheets and accounting software so data moves on its own.",
  },
] as const;

export function HomeServices() {
  return (
    <section id="services" className="landing-section-gap scroll-mt-28">
      <div className="site-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we make"
            title={
              <>
                Six things we do.
                <br />
                <Accent>All of them well.</Accent>
              </>
            }
            lead="Pick the one closest to your idea — we'll shape the rest together."
          />
          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-(--c-line)/15 bg-(--c-card)/70 px-5 py-2.5 text-sm font-semibold text-(--c-ink) transition-colors hover:border-[#ff6b00]/50 hover:text-(--c-accent-ink) md:self-auto"
          >
            All services
            <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
          </Link>
        </div>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <StaggerItem key={service.image} className="h-full">
              <Link
                href="/services#capabilities"
                className="group flex h-full flex-col rounded-[28px] border border-(--c-line)/[0.06] bg-(--c-card)/85 p-3 shadow-[0_24px_60px_-36px_rgba(120,72,42,0.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-34px_rgba(194,85,26,0.5)]"
              >
                <div className="overflow-hidden rounded-[20px]">
                  <SectionVisual
                    name={service.image}
                    alt={service.title}
                    size="card"
                    className="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-(--c-accent-ink)">
                    {service.label}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-family-display)] text-[1.45rem] font-bold leading-tight tracking-[-0.02em] text-(--c-ink)">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-(--c-ink-6)">{service.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-(--c-ink) transition-colors group-hover:text-[#ff6b00]">
                    Learn more
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
