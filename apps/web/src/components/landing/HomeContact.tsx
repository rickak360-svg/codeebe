import { SectionVisual } from "@/components/brand/SectionVisual";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/config/site";
import { Accent, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const CHANNELS = [
  { icon: "mail", label: "Email us", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: "call", label: "Call us", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: "chat", label: "WhatsApp", value: "Chat with us now", href: siteConfig.whatsappUrl },
  { icon: "event", label: "Free call", value: "Book a 30-minute chat", href: siteConfig.calendlyUrl },
] as const;

export function HomeContact() {
  return (
    <section id="contact" className="landing-section-gap scroll-mt-28">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Say hello"
              title={
                <>
                  Got an idea?
                  <br />
                  <Accent>Let&apos;s talk.</Accent>
                </>
              }
              lead="Tell us a little about it. We reply within one working day with honest next steps."
            />
            <Reveal className="mt-8">
              <SectionVisual name="home-contact" alt="A message being sent" size="card" className="rounded-[28px]" />
            </Reveal>
            <Reveal className="mt-8 grid gap-3 sm:grid-cols-2">
              {CHANNELS.map((channel) => {
                const external = channel.href.startsWith("http");
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-3 rounded-2xl border border-(--c-line)/[0.08] bg-(--c-card)/75 p-4 transition-colors hover:border-[#ff6b00]/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--c-tint) text-[#ff6b00] transition-colors group-hover:bg-[#ff6b00] group-hover:text-white">
                      <MaterialIcon name={channel.icon} className="!text-[20px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-(--c-ink-8)">
                        {channel.label}
                      </span>
                      <span className="block truncate text-sm font-semibold text-(--c-ink)">{channel.value}</span>
                    </span>
                  </a>
                );
              })}
            </Reveal>
          </div>

          <Reveal className="lg:pt-4">
            <div className="rounded-[32px] border border-(--c-line)/[0.06] bg-(--c-card)/90 p-6 shadow-[0_34px_80px_-44px_rgba(120,72,42,0.6)] sm:p-9">
              <h3 className="font-[family-name:var(--font-family-display)] text-2xl font-bold tracking-[-0.02em] text-(--c-ink) sm:text-3xl">
                Tell us about your project
              </h3>
              <p className="mt-2 text-[15px] text-(--c-ink-6)">A few lines is plenty. No commitment.</p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
