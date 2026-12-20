"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import {
  buildContactUrl,
  buildEstimateUrl,
  calculateEstimate,
  formatINR,
  getServicePlans,
  services,
  type PlanId,
  type Service,
  type ServiceId,
  type ServicePlan,
} from "@/data/configurator";

const PRIMARY = "#FF7A00";
const SUCCESS = "#22C55E";

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [breakpoint]);

  return isMobile;
}

function ProgressIndicator({
  currentStep,
  steps,
}: {
  currentStep: number;
  steps: { num: number; label: string; done: boolean }[];
}) {
  return (
    <div className="mb-10 flex items-center justify-center gap-0 sm:gap-2">
      {steps.map((step, index) => (
        <div key={step.label} className="flex items-center">
          <div
            className="flex items-center gap-2 rounded-full border px-3 py-1.5 sm:px-4 sm:py-2"
            style={{
              background:
                currentStep === step.num
                  ? "rgba(255,122,0,0.12)"
                  : step.done
                    ? "rgba(34,197,94,0.08)"
                    : "color-mix(in srgb, var(--c-line) 4%, transparent)",
              borderColor:
                currentStep === step.num
                  ? "rgba(255,122,0,0.4)"
                  : step.done
                    ? "rgba(34,197,94,0.3)"
                    : "color-mix(in srgb, var(--c-line) 8%, transparent)",
            }}
          >
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold"
              style={{
                background:
                  currentStep === step.num ? PRIMARY : step.done ? SUCCESS : "color-mix(in srgb, var(--c-line) 8%, transparent)",
                color: currentStep === step.num || step.done ? "#090909" : "var(--c-ink-6)",
              }}
            >
              {step.done && currentStep !== step.num ? <MaterialIcon name="check" className="!text-[14px]" /> : step.num}
            </span>
            <span className="hidden text-[12px] font-medium sm:inline" style={{ color: currentStep === step.num ? "var(--c-ink)" : "var(--c-ink-6)" }}>
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className="mx-1 h-px w-6 sm:mx-2 sm:w-12"
              style={{ background: step.done ? SUCCESS : "color-mix(in srgb, var(--c-line) 8%, transparent)" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function StepHeader({
  step,
  title,
  subtitle,
  selectedLabel,
}: {
  step: number;
  title: string;
  subtitle: string;
  selectedLabel?: string;
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl text-[13px] font-bold" style={{ background: "rgba(255,122,0,0.15)", color: PRIMARY }}>
          {step}
        </span>
        {selectedLabel && <span className="rounded-full bg-(--c-surface-2) px-3 py-1 text-[12px] text-(--c-ink-5)">{selectedLabel}</span>}
      </div>
      <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold tracking-[-0.03em] text-(--c-ink) sm:text-4xl">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-(--c-ink-6)">{subtitle}</p>
    </motion.div>
  );
}

function ServiceCard({
  service,
  selected,
  onSelect,
  index,
}: {
  service: Service;
  selected: boolean;
  onSelect: () => void;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      whileHover={{ y: -4 }}
      onClick={onSelect}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] p-6 transition-shadow duration-300"
      style={{
        background: selected ? "linear-gradient(135deg, rgba(255,122,0,0.12) 0%, var(--c-surface) 60%)" : "color-mix(in srgb, var(--c-surface) 90%, transparent)",
        border: selected ? `1.5px solid ${PRIMARY}` : "1px solid color-mix(in srgb, var(--c-line) 8%, transparent)",
        boxShadow: selected ? "0 0 48px -12px rgba(255,122,0,0.45), 0 24px 48px -24px rgba(0,0,0,0.5)" : "0 8px 32px -16px rgba(0,0,0,0.35)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="relative flex flex-1 flex-col">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: "rgba(255,122,0,0.12)" }}>
            <MaterialIcon name={service.icon} className="!text-[24px]" style={{ color: PRIMARY }} />
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: selected ? PRIMARY : "color-mix(in srgb, var(--c-line) 6%, transparent)" }}>
            {selected && <MaterialIcon name="check" className="!text-[16px] text-[#090909]" />}
          </span>
        </div>

        <h3 className="mb-2 font-[family-name:var(--font-family-display)] text-lg font-bold text-(--c-ink) sm:text-xl">{service.title}</h3>
        <p className="mb-5 text-[13px] leading-relaxed text-(--c-ink-6)">{service.description}</p>

        <div className="mt-auto flex items-baseline justify-between border-t border-(--c-line)/[0.08] pt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[10px] uppercase tracking-wider text-(--c-ink-6)">From</span>
            <span className="font-[family-name:var(--font-family-display)] text-lg font-bold text-(--c-ink)">{formatINR(service.startingPrice)}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-(--c-ink-6)">
            <MaterialIcon name="inventory_2" className="!text-[13px]" style={{ color: PRIMARY }} />
            {service.plans.length} packages
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function PlanCard({
  plan,
  selected,
  onSelect,
  index,
}: {
  plan: ServicePlan;
  selected: boolean;
  onSelect: () => void;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      whileHover={{ y: -5 }}
      onClick={onSelect}
      className="relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[28px] p-6 transition-all duration-300 sm:p-7"
      style={{
        background: selected ? "linear-gradient(180deg, rgba(255,122,0,0.14), var(--c-surface))" : "color-mix(in srgb, var(--c-surface) 92%, transparent)",
        border: selected || plan.popular ? `1.5px solid ${PRIMARY}` : "1px solid color-mix(in srgb, var(--c-line) 8%, transparent)",
        boxShadow: selected || plan.popular ? "0 18px 48px -24px rgba(255,122,0,0.55)" : "0 12px 36px -24px rgba(0,0,0,0.45)",
      }}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <span className="mb-3 inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]" style={{ background: "rgba(255,122,0,0.12)", color: PRIMARY }}>
            {plan.badge}
          </span>
          <h3 className="font-[family-name:var(--font-family-display)] text-2xl font-bold text-(--c-ink)">{plan.name}</h3>
          <p className="mt-1 text-[13px] text-(--c-ink-6)">{plan.tagline}</p>
        </div>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ background: selected ? PRIMARY : "color-mix(in srgb, var(--c-line) 6%, transparent)" }}>
          {selected && <MaterialIcon name="check" className="!text-[16px] text-[#090909]" />}
        </span>
      </div>

      <div className="mb-5">
        <p className="font-[family-name:var(--font-family-display)] text-3xl font-bold tracking-[-0.04em]" style={{ color: PRIMARY }}>
          {formatINR(plan.price)}
        </p>
        <p className="mt-1 text-[12px] text-(--c-ink-6)">{plan.timeline}</p>
      </div>

      <p className="mb-5 text-[13px] leading-relaxed text-(--c-ink-5)">{plan.deliverables}</p>

      <ul className="mb-6 space-y-2.5">
        {plan.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2 text-[13px] text-(--c-ink-4)">
            <MaterialIcon name="check_circle" className="!text-[16px]" style={{ color: SUCCESS }} />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto grid grid-cols-2 gap-2 border-t border-(--c-line)/[0.08] pt-5 text-[12px] text-(--c-ink-6)">
        <span>Hosting: <strong className="text-(--c-ink-3)">{plan.hosting}</strong></span>
        <span>Support: <strong className="text-(--c-ink-3)">{plan.support}</strong></span>
      </div>
    </motion.article>
  );
}

function StickySummary({
  serviceTitle,
  packageName,
  priceFormatted,
  timeline,
  hosting,
  support,
  estimateUrl,
  contactUrl,
}: {
  serviceTitle: string;
  packageName: string;
  priceFormatted: string;
  timeline: string;
  hosting: string;
  support: string;
  estimateUrl: string;
  contactUrl: string;
}) {
  return (
    <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[24px] border border-(--c-line)/[0.12] bg-(--c-surface)/95 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em]" style={{ color: PRIMARY }}>Selected package</p>
            <h3 className="mt-1 font-[family-name:var(--font-family-display)] text-xl font-bold text-(--c-ink)">{serviceTitle} - {packageName}</h3>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <SummaryItem label="Price" value={priceFormatted} highlight />
            <SummaryItem label="Timeline" value={timeline} />
            <SummaryItem label="Hosting" value={hosting} />
            <SummaryItem label="Support" value={support} />
          </div>

          <div className="flex shrink-0 flex-wrap gap-2 sm:gap-3">
            <Link href={estimateUrl} className="flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-colors sm:flex-none" style={{ background: PRIMARY, color: "#090909", boxShadow: "0 8px 32px -8px rgba(255,122,0,0.5)" }}>
              <MaterialIcon name="arrow_forward" className="!text-[16px]" />
              Continue
            </Link>
            <Link href={contactUrl} className="flex flex-1 items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm font-medium text-(--c-ink-3) transition-all hover:border-(--c-line)/20 hover:text-(--c-ink) sm:flex-none" style={{ borderColor: "color-mix(in srgb, var(--c-line) 12%, transparent)" }}>
              <MaterialIcon name="support_agent" className="!text-[16px]" />
              Talk to Expert
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SummaryItem({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-(--c-ink-6)">{label}</p>
      <p className="text-[13px] font-medium" style={{ color: highlight ? PRIMARY : "var(--c-ink)" }}>{value}</p>
    </div>
  );
}

export function PackageConfigurator() {
  const isMobile = useIsMobile();
  const [serviceId, setServiceId] = useState<ServiceId | null>(null);
  const [planId, setPlanId] = useState<PlanId | null>(null);
  const [mobileStep, setMobileStep] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeStep = serviceId ? 2 : 1;
  const displayStep = isMobile ? mobileStep : activeStep;
  const selectedService = services.find((service) => service.id === serviceId);
  const plans = serviceId ? getServicePlans(serviceId) : [];
  const selectedPlan = plans.find((plan) => plan.id === planId);
  const activeEstimate = serviceId && planId ? calculateEstimate(serviceId, planId) : null;
  const showSticky = !!(serviceId && planId && selectedService && selectedPlan && activeEstimate);

  const progressSteps = useMemo(
    () => [
      { num: 1, label: "Service", done: !!serviceId },
      { num: 2, label: "Package", done: !!planId },
    ],
    [serviceId, planId],
  );

  function handleServiceSelect(id: ServiceId) {
    setServiceId(id);
    setPlanId(null);
    if (isMobile) setMobileStep(2);
    window.setTimeout(() => document.getElementById("choose-package")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  }

  function handlePlanSelect(id: PlanId) {
    setPlanId(id);
  }

  const showStep = (step: number) => !isMobile || displayStep === step;
  const planGridClass = plans.length === 2 ? "grid items-start gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl" : "grid items-start gap-6 lg:grid-cols-3";

  return (
    <section id="plans" className={`relative scroll-mt-28 pt-4 sm:pt-6 ${showSticky ? "pb-44 sm:pb-48" : "pb-24 sm:pb-32"}`}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px]" style={{ background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255,122,0,0.08), transparent)" }} />

      <div className="site-container relative">
        <ProgressIndicator currentStep={displayStep} steps={progressSteps} />

        {isMobile && displayStep > 1 && (
          <button type="button" onClick={() => setMobileStep((step) => Math.max(1, step - 1))} className="mb-6 flex items-center gap-1.5 text-[13px] text-(--c-ink-6) transition-colors hover:text-(--c-ink)">
            <MaterialIcon name="arrow_back" className="!text-[16px]" />
            Back
          </button>
        )}

        <AnimatePresence mode="wait">
          {showStep(1) && (
            <motion.div key="choose-service" id="choose-service" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mb-12 scroll-mt-28">
              <StepHeader step={1} title="Choose your service" subtitle="Select the category that best matches your project vision." />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service, index) => (
                  <ServiceCard key={service.id} service={service} selected={serviceId === service.id} onSelect={() => handleServiceSelect(service.id)} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {serviceId && selectedService && showStep(2) && (
            <motion.div key="choose-package" id="choose-package" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="scroll-mt-28">
              <StepHeader step={2} title="Choose your package" subtitle="Pick the package that fits your scope, timeline, and budget." selectedLabel={selectedService.title} />
              <div className={planGridClass}>
                {plans.map((plan, index) => (
                  <PlanCard key={plan.id} plan={plan} selected={planId === plan.id} onSelect={() => handlePlanSelect(plan.id)} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {showSticky && serviceId && planId && selectedService && selectedPlan && activeEstimate && (
              <StickySummary
                serviceTitle={selectedService.title}
                packageName={selectedPlan.name}
                priceFormatted={activeEstimate.priceFormatted}
                timeline={activeEstimate.timeline}
                hosting={activeEstimate.hosting}
                support={activeEstimate.support}
                estimateUrl={buildEstimateUrl(serviceId, planId)}
                contactUrl={buildContactUrl(serviceId, planId)}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
