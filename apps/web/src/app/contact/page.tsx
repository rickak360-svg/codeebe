import { SectionVisual } from "@/components/brand/SectionVisual";
import { ContactForm } from "@/components/contact/ContactForm";
import { LiveChatButton } from "@/components/contact/LiveChatButton";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export const metadata = {
  title: "Contact — Codeebe",
  description: "Get in touch with Codeebe. Tell us about the project and we will reply within one working day.",
};

const channels = [
  {
    href: `mailto:${siteConfig.email}`,
    icon: "mail",
    title: "Email",
    detail: siteConfig.email,
    external: false,
  },
  {
    href: siteConfig.calendlyUrl,
    icon: "calendar_month",
    title: "Book a meeting",
    detail: "A 30-minute discovery call",
    external: true,
  },
  {
    href: siteConfig.whatsappUrl,
    icon: "chat",
    title: "WhatsApp",
    detail: "Quick project questions",
    external: true,
  },
  {
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    icon: "call",
    title: "Phone",
    detail: `${siteConfig.phone} · Mon–Sat, 10 AM–7 PM IST`,
    external: false,
  },
] as const;

const promises = [
  { icon: "schedule", title: "Reply in 24 hours", detail: "A real person reads every brief." },
  { icon: "handshake", title: "No commitment", detail: "Share the idea first. We reply with next steps." },
  { icon: "forum", title: "Clear conversation", detail: "Call, WhatsApp, email, or the form." },
] as const;

const nextSteps = [
  {
    step: "01",
    title: "You send the brief",
    detail: "A few lines about the product, timeline, and what success looks like are enough to start.",
  },
  {
    step: "02",
    title: "We reply within a day",
    detail: "We come back with questions, a suggested approach, or a time to talk it through.",
  },
  {
    step: "03",
    title: "You get a clear plan",
    detail: "If it is a fit, the next step is a scoped plan with price, timeline, and what you will receive.",
  },
] as const;

export default function ContactPage() {
  return (
    <main className="landing-page relative overflow-x-hidden pb-16 pt-[7.75rem] font-[family-name:var(--font-family-body)] sm:pb-24 sm:pt-[9.25rem]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -left-24 top-24 h-[380px] w-[380px] rounded-full bg-[#ff6b00]/[0.07] blur-[130px]" />
        <div className="absolute -right-20 top-10 h-[460px] w-[460px] rounded-full bg-[#ff6b00]/[0.05] blur-[150px]" />
      </div>

      <div className="site-container relative min-w-0">
        <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)] lg:gap-12">
          <div>
            <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-(--c-accent-ink)">
              <span className="h-[7px] w-[7px] rounded-full bg-[#ff6b00]" aria-hidden />
              Contact
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-family-display)] text-[2.6rem] font-extrabold leading-[0.96] tracking-[-0.045em] text-(--c-ink) sm:text-5xl lg:text-[4.15rem]">
              Let&apos;s talk
              <br />
              <span className="text-[#ff6b00]">about the work.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-(--c-ink-5) sm:text-lg">
              Tell us what you want to build. We read every message and reply within one working day with honest next steps.
            </p>
            <p className="mt-3 text-sm font-medium text-(--c-ink-6) lg:hidden">Mon–Sat, 10 AM–7 PM IST</p>

            <div className="mt-7 hidden gap-3 sm:grid-cols-3 lg:grid">
              {promises.map((item) => (
                <div key={item.title} className="rounded-2xl border border-(--c-line)/[0.08] bg-(--c-card)/80 px-4 py-4">
                  <span className="material-symbols-outlined !text-[22px] text-[#ff6b00]">{item.icon}</span>
                  <p className="mt-3 text-sm font-semibold text-(--c-ink)">{item.title}</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-(--c-ink-6)">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <SectionVisual
              name="home-contact"
              alt="A message being prepared for the Codeebe team"
              size="card"
              className="rounded-[28px] border border-(--c-line)/[0.08] shadow-[0_28px_70px_-42px_rgba(70,40,20,0.55)]"
              priority
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/40 bg-(--c-card)/92 px-4 py-3 shadow-[0_16px_40px_-24px_rgba(40,24,12,0.55)] backdrop-blur-md sm:left-auto sm:right-5 sm:w-[240px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff6b00]">Studio hours</p>
              <p className="mt-1 text-sm font-semibold text-(--c-ink)">Mon–Sat, 10 AM–7 PM IST</p>
              <p className="mt-0.5 text-[12.5px] text-(--c-ink-6)">Messages outside hours are read the next working day.</p>
            </div>
          </div>
        </section>

        <section className="mt-10 overflow-hidden rounded-[32px] border border-(--c-line)/[0.08] bg-(--c-card) shadow-[0_28px_80px_-48px_rgba(70,40,20,0.5)] lg:mt-12">
          <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
            <div className="min-w-0 border-b border-(--c-line)/[0.08] p-5 sm:p-8 lg:border-b-0 lg:border-r">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#ff6b00]">Project brief</p>
                  <h2 className="mt-2 font-[family-name:var(--font-family-display)] text-[1.7rem] font-bold tracking-[-0.03em] text-(--c-ink)">
                    Send a message
                  </h2>
                  <p className="mt-1 text-sm text-(--c-ink-6)">Name, email, phone, and a short brief are enough.</p>
                </div>
                <p className="rounded-full bg-(--c-tint) px-3 py-1 text-[12px] font-semibold text-(--c-accent-ink)">
                  Takes about 2 minutes
                </p>
              </div>
              <ContactForm />
            </div>

            <aside className="min-w-0 bg-(--c-surface)/70 p-5 sm:p-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#ff6b00]">Direct channels</p>
              <h2 className="mt-2 font-[family-name:var(--font-family-display)] text-[1.45rem] font-bold tracking-[-0.03em] text-(--c-ink)">
                Or reach us directly
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-(--c-ink-6)">
                Use whichever channel is easiest. We keep the same reply window either way.
              </p>

              <div className="mt-5 space-y-2.5">
                {channels.map((channel) => (
                  <a
                    key={channel.title}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-3.5 rounded-2xl border border-(--c-line)/[0.08] bg-(--c-card) px-3.5 py-3.5 transition-colors hover:border-[#ff6b00]/35"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--c-tint) text-[#ff6b00] transition-colors group-hover:bg-[#ff6b00] group-hover:text-white">
                      <span className="material-symbols-outlined !text-[20px]">{channel.icon}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-(--c-ink)">{channel.title}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-(--c-ink-6)">{channel.detail}</span>
                    </span>
                    <span className="material-symbols-outlined !text-[18px] text-(--c-ink-8) transition-transform group-hover:translate-x-0.5 group-hover:text-[#ff6b00]">
                      arrow_forward
                    </span>
                  </a>
                ))}
                <LiveChatButton />
              </div>

              <div className="mt-5 rounded-2xl border border-[#ff6b00]/15 bg-(--c-tint)/80 px-4 py-4">
                <p className="text-sm font-semibold text-(--c-ink)">Not sure where to start?</p>
                <p className="mt-1 text-[13px] leading-relaxed text-(--c-ink-6)">
                  Read the common questions first, or book a short call and we will help shape the brief.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                  <Link href="/services#faq" className="text-[#ff6b00] hover:underline">
                    Read the FAQ
                  </Link>
                  <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] hover:underline">
                    Book a call
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="mt-10 sm:mt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#ff6b00]">What happens next</p>
              <h2 className="mt-2 font-[family-name:var(--font-family-display)] text-[1.8rem] font-bold tracking-[-0.03em] text-(--c-ink) sm:text-[2.1rem]">
                A simple path after you write
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-(--c-ink-6)">
              No long intake form. We use the first reply to understand the work and decide the right next conversation.
            </p>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {nextSteps.map((item) => (
              <article key={item.step} className="rounded-[24px] border border-(--c-line)/[0.08] bg-(--c-card)/90 p-5 sm:p-6">
                <p className="font-[family-name:var(--font-family-display)] text-sm font-bold tracking-[0.14em] text-[#ff6b00]">
                  {item.step}
                </p>
                <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-(--c-ink)">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-(--c-ink-6)">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { value: "50+", label: "Projects delivered" },
            { value: "24h", label: "Typical first reply" },
            { value: "98%", label: "Client satisfaction" },
            { value: "1:1", label: "Dedicated support" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-(--c-line)/[0.07] bg-(--c-card)/80 px-4 py-4">
              <p className="font-[family-name:var(--font-family-display)] text-2xl font-bold tracking-[-0.03em] text-(--c-ink)">
                {item.value}
              </p>
              <p className="mt-1 text-[12.5px] text-(--c-ink-6)">{item.label}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
