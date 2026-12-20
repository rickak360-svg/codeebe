"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { api } from "@/lib/api";
import {
  calculateEstimate,
  getBuildApproach,
  getPackageTier,
  getProjectType,
  getService,
  serviceNeedsBuildApproach,
  type BuildApproachId,
  type PackageTierId,
  type ServiceId,
} from "@/data/configurator";

const PRIMARY = "#FF7A00";

const INPUT_CLASS =
  "w-full rounded-2xl border border-(--c-line)/[0.1] bg-(--c-surface) px-4 py-3.5 text-[14px] text-(--c-ink) placeholder:text-(--c-ink-8) outline-none transition-all duration-200 focus:border-[#FF7A00]/50 focus:bg-(--c-surface) focus:shadow-[0_0_0_3px_rgba(255,122,0,0.12)]";

function isServiceId(v: string | null): v is ServiceId {
  return (
    !!v &&
    ["web-development", "ecommerce", "saas", "ai-solutions", "mobile-apps", "cloud-devops"].includes(
      v,
    )
  );
}

function isPackageId(v: string | null): v is PackageTierId {
  return !!v && ["basic", "professional", "enterprise"].includes(v);
}

function isBuildId(v: string | null): v is BuildApproachId {
  return !!v && ["cms", "custom"].includes(v);
}

export function PackageInquiryForm() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const selection = useMemo(() => {
    const serviceId = searchParams.get("service");
    const projectId = searchParams.get("project");
    const packageId = searchParams.get("package");
    const buildId = searchParams.get("build");

    if (!isServiceId(serviceId) || !projectId || !isPackageId(packageId)) {
      return null;
    }

    const buildApproachId =
      serviceNeedsBuildApproach(serviceId) && isBuildId(buildId) ? buildId : null;

    const service = getService(serviceId);
    const project = getProjectType(serviceId, projectId);
    const pkg = getPackageTier(packageId);
    const build = buildApproachId ? getBuildApproach(serviceId, buildApproachId) : null;

    if (!service || !project || !pkg) return null;

    const estimate = calculateEstimate(serviceId, projectId, packageId, buildApproachId);

    return {
      serviceId,
      projectId,
      packageId,
      buildApproachId,
      service,
      project,
      pkg,
      build,
      estimate,
    };
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selection) return;

    setError(null);
    setLoading(true);
    const fd = new FormData(e.currentTarget);

    const summaryLines = [
      `Package configurator inquiry`,
      `Service: ${selection.service.title}`,
      selection.build
        ? `Build: ${selection.build.label} (${selection.build.platforms.join(", ")})`
        : null,
      `Project type: ${selection.project.label}`,
      `Package: ${selection.pkg.name}`,
      `Estimated price: ${selection.estimate.priceFormatted}`,
      `Timeline: ${selection.estimate.timeline}`,
      "",
      `Message:`,
      String(fd.get("message") || ""),
    ].filter(Boolean);

    try {
      await api.createLead({
        fullName: String(fd.get("fullName")),
        email: String(fd.get("email")),
        phone: String(fd.get("phone")),
        companyName: String(fd.get("companyName") || "") || undefined,
        projectType: selection.project.label,
        description: summaryLines.join("\n"),
        features: [
          selection.service.title,
          selection.pkg.name,
          ...(selection.build ? [selection.build.label] : []),
        ],
        timeline: selection.estimate.timeline,
        budgetRange: selection.estimate.priceFormatted,
        source: "contact",
      });
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send inquiry");
    } finally {
      setLoading(false);
    }
  }

  if (!selection) {
    return (
      <EmptyState />
    );
  }

  if (success) {
    return (
      <SuccessState
        price={selection.estimate.priceFormatted}
        emailHint="Check your inbox for the quotation link."
      />
    );
  }

  const chips = [
    { label: "Service", value: selection.service.title, icon: selection.service.icon },
    ...(selection.build
      ? [{ label: "Build", value: selection.build.label, icon: selection.build.icon }]
      : []),
    { label: "Project", value: selection.project.label, icon: "category" },
    { label: "Package", value: selection.pkg.name, icon: "inventory_2" },
  ];

  return (
    <div className="relative mx-auto max-w-3xl">
      {/* Atmosphere */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-60 blur-[100px]"
        style={{
          background: "radial-gradient(ellipse, rgba(255,122,0,0.18), transparent 70%)",
        }}
        aria-hidden
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative"
      >
        {/* Back + step */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/packages#plans"
            className="inline-flex items-center gap-1.5 text-[13px] text-(--c-ink-6) transition-colors hover:text-(--c-ink)"
          >
            <MaterialIcon name="arrow_back" className="!text-[16px]" />
            Edit configuration
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-(--c-line)/[0.1] bg-(--c-surface) px-3 py-1.5 text-[11px] font-medium text-(--c-ink-6)">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            Configuration complete
          </span>
        </div>

        {/* Price hero — one composition anchor */}
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#FF7A00]/75">
            Your estimate
          </p>
          <h1 className="font-[family-name:var(--font-family-display)] text-4xl font-bold tracking-tight text-(--c-ink) sm:text-5xl lg:text-[3.5rem]">
            {selection.estimate.priceFormatted}
          </h1>
          <p className="mt-3 text-[15px] text-(--c-ink-6)">
            {selection.pkg.name} package · {selection.estimate.timeline} delivery
          </p>
        </div>

        {/* Selection strip */}
        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {chips.map((chip) => (
            <div
              key={chip.label}
              className="inline-flex items-center gap-2 rounded-2xl border border-(--c-line)/[0.1] bg-(--c-surface)/90 px-3.5 py-2 backdrop-blur-md"
            >
              <MaterialIcon
                name={chip.icon}
                className="!text-[16px]"
                style={{ color: PRIMARY }}
              />
              <div className="text-left">
                <p className="text-[9px] font-semibold uppercase tracking-wider text-(--c-ink-6)">
                  {chip.label}
                </p>
                <p className="text-[12.5px] font-medium text-(--c-ink)">{chip.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form panel */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.4 }}
          className="relative overflow-hidden rounded-[28px] border border-(--c-line)/[0.1] p-6 sm:p-8"
          style={{
            background:
              "linear-gradient(165deg, rgba(255,122,0,0.08) 0%, var(--c-surface) 28%, var(--c-surface-5) 100%)",
            boxShadow: "0 32px 80px -40px rgba(0,0,0,0.85), 0 0 0 1px color-mix(in srgb, var(--c-line) 4%, transparent) inset",
            backdropFilter: "blur(24px)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,122,0,0.45), transparent)",
            }}
            aria-hidden
          />

          <div className="mb-7">
            <h2 className="font-[family-name:var(--font-family-display)] text-xl font-bold text-(--c-ink) sm:text-2xl">
              Where should we send this?
            </h2>
            <p className="mt-1.5 text-[13.5px] text-(--c-ink-6)">
              Share your details — we&apos;ll email your estimate and notify our team.
            </p>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-red-500/20 bg-red-500/[0.07] px-4 py-3 text-[13px] text-red-600">
              <MaterialIcon name="error" className="!text-[18px] mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" required htmlFor="fullName">
              <input
                id="fullName"
                name="fullName"
                required
                autoComplete="name"
                placeholder="Ada Lovelace"
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Email" required htmlFor="email">
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Phone" required htmlFor="phone">
              <input
                id="phone"
                name="phone"
                required
                autoComplete="tel"
                placeholder="+91 98765 43210"
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Company" htmlFor="companyName">
              <input
                id="companyName"
                name="companyName"
                autoComplete="organization"
                placeholder="Optional"
                className={INPUT_CLASS}
              />
            </Field>
          </div>

          <div className="mt-4">
            <Field label="Message" required htmlFor="message">
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Goals, deadline, or anything we should know…"
                className={`${INPUT_CLASS} resize-none`}
                defaultValue={`I'd like to proceed with ${selection.service.title} — ${selection.project.label} (${selection.pkg.name}) at about ${selection.estimate.priceFormatted}.`}
              />
            </Field>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.01 }}
            whileTap={{ scale: loading ? 1 : 0.985 }}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-[15px] font-bold text-[#090909] transition-colors disabled:opacity-60"
            style={{
              background: `linear-gradient(135deg, ${PRIMARY}, #FF9333)`,
              boxShadow: "0 12px 40px -10px rgba(255,122,0,0.55)",
            }}
          >
            <MaterialIcon
              name={loading ? "hourglass_top" : "send"}
              className="!text-[18px]"
            />
            {loading ? "Sending…" : "Send my estimate"}
          </motion.button>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-(--c-ink-6)">
            <span className="inline-flex items-center gap-1.5">
              <MaterialIcon name="lock" className="!text-[14px] text-[#FF7A00]/70" />
              Private & secure
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MaterialIcon name="schedule" className="!text-[14px] text-[#FF7A00]/70" />
              Reply within 24h
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MaterialIcon name="mail" className="!text-[14px] text-[#FF7A00]/70" />
              Copy emailed to you
            </span>
          </div>

          <p className="mt-5 text-center text-[13px] leading-relaxed text-(--c-ink-6)">
            Final pricing is{" "}
            <span className="font-medium text-(--c-line)">negotiable</span>
            {" "}based on your exact scope, features, and timeline.
          </p>
        </motion.form>
      </motion.div>
    </div>
  );
}

function Field({
  label,
  required,
  htmlFor,
  children,
}: {
  label: string;
  required?: boolean;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[12px] font-medium text-(--c-ink-5)">
        {label}
        {required && <span className="text-[#FF7A00]"> *</span>}
      </label>
      {children}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="mx-auto max-w-md text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-(--c-line)/[0.1] bg-(--c-surface)">
        <MaterialIcon name="tune" className="!text-[28px] text-[#FF7A00]" />
      </div>
      <h1 className="mt-5 font-[family-name:var(--font-family-display)] text-2xl font-bold text-(--c-ink)">
        No package selected
      </h1>
      <p className="mt-2 text-[14px] text-(--c-ink-6)">
        Configure a service and package first, then we&apos;ll collect your details here.
      </p>
      <Link
        href="/packages#plans"
        className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-[#FF7A00] px-6 py-3 text-sm font-semibold text-[#090909]"
      >
        Open configurator
        <MaterialIcon name="arrow_forward" className="!text-[16px]" />
      </Link>
    </div>
  );
}

function SuccessState({ price, emailHint }: { price: string; emailHint: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative mx-auto max-w-lg overflow-hidden rounded-[28px] border border-[#22C55E]/20 p-8 text-center sm:p-10"
      style={{
        background:
          "linear-gradient(180deg, rgba(34,197,94,0.1) 0%, var(--c-surface) 40%)",
      }}
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#22C55E]/15 ring-1 ring-[#22C55E]/30">
        <MaterialIcon name="check_circle" className="!text-[36px] text-[#22C55E]" />
      </div>
      <h1 className="mt-6 font-[family-name:var(--font-family-display)] text-3xl font-bold text-(--c-ink)">
        You&apos;re all set
      </h1>
      <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-(--c-ink-6)">
        Your {price} estimate is on the way. {emailHint} Our team has been notified.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-2xl bg-[#FF7A00] px-6 py-3 text-sm font-semibold text-[#090909]"
        >
          Back to home
        </Link>
        <Link
          href="/packages#plans"
          className="rounded-2xl border border-(--c-line)/10 px-6 py-3 text-sm text-(--c-ink-3) hover:text-(--c-ink)"
        >
          Configure another
        </Link>
      </div>
    </motion.div>
  );
}
