"use client";

import { useState } from "react";
import { api } from "@/lib/api";

const PROJECT_CHOICES = [
  "Business Website",
  "eCommerce",
  "SaaS MVP",
  "Mobile App",
  "Automation",
  "Custom Software",
] as const;

const INPUT_CLASS =
  "min-w-0 w-full max-w-full rounded-xl border border-(--c-line)/[0.12] bg-(--c-surface) py-3 pl-10 pr-3 text-sm text-(--c-ink) placeholder:text-(--c-ink-8) transition-all duration-200 focus:border-[#ff6b00]/60 focus:bg-(--c-surface) focus:shadow-[0_0_0_3px_rgba(255,107,0,0.1)] focus:outline-none sm:py-3.5 sm:pl-11 sm:pr-4";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [projectType, setProjectType] = useState<(typeof PROJECT_CHOICES)[number]>("Custom Software");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const fd = new FormData(e.currentTarget);

    try {
      await api.createLead({
        fullName: String(fd.get("fullName")),
        email: String(fd.get("email")),
        phone: String(fd.get("phone")),
        companyName: String(fd.get("companyName") || "") || undefined,
        projectType,
        description: String(fd.get("message")),
        features: [],
        timeline: "Flexible: 6+ weeks",
        source: "contact",
      });
      setSuccess(true);
      e.currentTarget.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 ring-1 ring-green-500/30">
          <span className="material-symbols-outlined !text-[32px] text-green-700 dark:text-green-400">check_circle</span>
        </div>
        <h3 className="text-xl font-semibold text-(--c-ink)">Message sent!</h3>
        <p className="max-w-sm text-sm text-(--c-ink-5)">
          Thank you — we received your message and will get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="min-w-0 space-y-4 sm:space-y-5">
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.06] px-4 py-3">
          <span className="material-symbols-outlined !text-[18px] text-red-600">error</span>
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <fieldset className="min-w-0">
        <legend className="mb-2 text-[13px] font-medium text-(--c-ink-4)">What are you building?</legend>
        <div className="flex flex-wrap gap-2">
          {PROJECT_CHOICES.map((choice) => {
            const selected = projectType === choice;
            return (
              <button
                key={choice}
                type="button"
                onClick={() => setProjectType(choice)}
                aria-pressed={selected}
                className={`rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                  selected
                    ? "border-[#ff6b00] bg-[#ff6b00] text-[#1a0a00]"
                    : "border-(--c-line)/12 bg-(--c-surface) text-(--c-ink-5) hover:border-[#ff6b00]/40 hover:text-(--c-ink)"
                }`}
              >
                {choice}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Name + Email row */}
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label className="mb-2 block text-[13px] font-medium text-(--c-ink-4)" htmlFor="fullName">
            Name <span className="text-[#ff6b00]">*</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 sm:left-3.5">
              <span className="material-symbols-outlined !text-[17px] text-(--c-ink-8) sm:!text-[18px]">person</span>
            </span>
            <input
              id="fullName"
              name="fullName"
              required
              placeholder="Enter your name"
              className={INPUT_CLASS}
            />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-[13px] font-medium text-(--c-ink-4)" htmlFor="email">
            Email <span className="text-[#ff6b00]">*</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
              <span className="material-symbols-outlined !text-[18px] text-(--c-ink-8)">mail</span>
            </span>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      {/* Phone + Company row */}
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label className="mb-2 block text-[13px] font-medium text-(--c-ink-4)" htmlFor="phone">
            Phone <span className="text-[#ff6b00]">*</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
              <span className="material-symbols-outlined !text-[18px] text-(--c-ink-8)">call</span>
            </span>
            <input
              id="phone"
              name="phone"
              required
              placeholder="Enter your phone number"
              className={INPUT_CLASS}
            />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-[13px] font-medium text-(--c-ink-4)" htmlFor="companyName">
            Company
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
              <span className="material-symbols-outlined !text-[18px] text-(--c-ink-8)">apartment</span>
            </span>
            <input
              id="companyName"
              name="companyName"
              placeholder="Enter your company name"
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="mb-2 block text-[13px] font-medium text-(--c-ink-4)" htmlFor="message">
          Message <span className="text-[#ff6b00]">*</span>
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3.5 top-4">
            <span className="material-symbols-outlined !text-[18px] text-(--c-ink-8)">edit_note</span>
          </span>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us about your project requirements..."
            className="w-full max-w-full resize-none rounded-xl border border-(--c-line)/[0.12] bg-(--c-surface) py-3 pl-10 pr-3 text-sm text-(--c-ink) placeholder:text-(--c-ink-8) transition-all duration-200 focus:border-[#ff6b00]/60 focus:bg-(--c-surface) focus:shadow-[0_0_0_3px_rgba(255,107,0,0.1)] focus:outline-none sm:py-3.5 sm:pl-11 sm:pr-4"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff6b00] px-5 py-3.5 text-sm font-semibold text-[#1a0a00] transition-colors hover:bg-[#ff8533] disabled:opacity-60 sm:py-4"
      >
        <span className="material-symbols-outlined !text-[18px]">{loading ? "hourglass_top" : "send"}</span>
        {loading ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
