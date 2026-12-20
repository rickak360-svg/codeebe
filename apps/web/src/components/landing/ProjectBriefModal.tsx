"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { api } from "@/lib/api";
import { formatInrCompact } from "@/lib/analyzeRequirement";
import { useReducedMotion } from "./useReducedMotion";
import { siteConfig } from "@/config/site";

// ─── Step definitions ──────────────────────────────────────────────────────────

type SingleOption = { value: string; label?: string; icon: string; desc: string; color: string };

type Step =
  | { id: string; question: string; subtitle: string; type: "single"; options: SingleOption[] }
  | { id: string; question: string; subtitle: string; type: "multi"; options: string[] }
  | { id: string; question: string; subtitle: string; type: "contact" }
  | { id: string; question: string; subtitle: string; type: "form" };

const STEPS: Step[] = [
  {
    id: "contact",
    question: "Let's start with you",
    subtitle: "Where should we send your free estimate? We'll never spam you.",
    type: "contact",
  },
  {
    id: "projectType",
    question: "What do you need?",
    subtitle: "Tap the one that sounds closest. Not sure? Pick the last option.",
    type: "single",
    options: [
      { value: "Landing Page",        icon: "web",             desc: "Single page to promote your brand",        color: "#3b82f6" },
      { value: "Business Website",    icon: "business",        desc: "Multi-page company or portfolio site",      color: "#8b5cf6" },
      { value: "WordPress Website",   label: "Easy-to-edit website", icon: "article", desc: "A site your team can update", color: "#0ea5e9" },
      { value: "eCommerce",           label: "Online store", icon: "storefront", desc: "Online store with cart and checkout", color: "#10b981" },
      { value: "SaaS MVP",            label: "Subscription product", icon: "rocket_launch", desc: "A product customers sign in and pay for", color: "#ff6b00" },
      { value: "Marketplace",         icon: "diversity_3",     desc: "Connect buyers & sellers on one platform",  color: "#a855f7" },
      { value: "CRM/Admin Dashboard", label: "Team dashboard", icon: "dashboard", desc: "An internal tool for your team", color: "#06b6d4" },
      { value: "Booking Platform",    icon: "event_available", desc: "Appointments, reservations or ticketing",   color: "#f59e0b" },
      { value: "Mobile App",          label: "Mobile app", icon: "phone_iphone", desc: "An app for iPhone, Android, or both", color: "#ec4899" },
      { value: "Automation Workflow", label: "Smart automation", icon: "auto_awesome", desc: "Helpers and steps that run on their own", color: "#6366f1" },
      { value: "Portfolio / Blog",    icon: "feed",            desc: "Personal site, blog or case studies",       color: "#14b8a6" },
      { value: "Custom Software",     label: "Not sure / something else", icon: "help", desc: "Tell us your idea and we'll suggest the best option", color: "#94a3b8" },
    ],
  },
  {
    id: "features",
    question: "What should it do?",
    subtitle: "Pick everything that applies. You can change this later.",
    type: "multi",
    options: [
      "Customer sign-in",
      "Admin Panel",
      "Online payments",
      "Booking / Calendar",
      "WhatsApp messages",
      "Email Automation",
      "Blog and easy editing",
      "Product Management",
      "User Dashboard",
      "Reports",
      "Connect other tools",
      "Search-friendly pages",
      "Other (describe below)",
    ],
  },
  {
    id: "timeline",
    question: "When do you need it?",
    subtitle: "A rough idea is fine.",
    type: "single",
    options: [
      { value: "Urgent: 1-2 weeks",   label: "As soon as possible", icon: "bolt",           desc: "1–2 weeks. Rush delivery costs a bit more", color: "#ef4444" },
      { value: "Standard: 3-5 weeks", label: "Within a month or so", icon: "schedule",       desc: "3–5 weeks. Our recommended pace",          color: "#ff6b00" },
      { value: "Flexible: 6+ weeks",  label: "No rush",              icon: "calendar_month", desc: "6+ weeks. More polish, lower cost",        color: "#22c55e" },
    ],
  },
  {
    id: "budget",
    question: "What budget feels comfortable?",
    subtitle: "This only helps us suggest the right plan. It's not a commitment.",
    type: "single",
    options: [
      { value: "Below ₹25,000",         icon: "savings",        desc: "Simple pages and basics",          color: "#22c55e" },
      { value: "₹25,000 - ₹50,000",     icon: "payments",       desc: "Small business website",           color: "#14b8a6" },
      { value: "₹50,000 - ₹1,00,000",   icon: "account_balance_wallet", desc: "Website with more features", color: "#3b82f6" },
      { value: "₹1,00,000 - ₹3,00,000", icon: "trending_up",    desc: "Online store or custom tool",      color: "#8b5cf6" },
      { value: "₹3,00,000+",            icon: "rocket_launch",  desc: "Large or complex product",         color: "#ff6b00" },
      { value: "Not sure yet",          icon: "help",           desc: "Help me understand the cost",      color: "#94a3b8" },
    ],
  },
  {
    id: "describe",
    question: "Anything else we should know?",
    subtitle: "Optional. Type it, or tap the mic and just talk.",
    type: "form",
  },
];

/** Plain-language labels shown to clients; the original value is what we send to the API. */
const FEATURE_LABELS: Record<string, string> = {
  "Admin Panel": "Manage my content & orders",
  "User Dashboard": "Customer account area",
  "Reports": "Reports & numbers",
  "Product Management": "Add & edit my products",
  "Connect other tools": "Connect other software",
  "Search-friendly pages": "Show up on Google",
  "Email Automation": "Automatic emails",
};

// ─── State ─────────────────────────────────────────────────────────────────────

type Answers = { projectType: string; budget: string; features: string[]; timeline: string; otherFeature: string };
const defaultAnswers: Answers = { projectType: "", budget: "", features: [], timeline: "", otherFeature: "" };

type Contact = { fullName: string; phone: string; email: string; companyName: string };
const defaultContact: Contact = { fullName: "", phone: "", email: "", companyName: "" };

const inputClass =
  "w-full rounded-2xl border border-(--c-line-solid) bg-(--c-surface-2) py-3.5 pl-12 pr-4 text-[15px] text-(--c-ink) placeholder:text-(--c-ink-9) transition-[border-color,background-color,box-shadow] focus:border-[#ff6b00] focus:bg-(--c-card) focus:outline-none focus:ring-4 focus:ring-[#ff6b00]/15";

// Minimal typing for the browser speech API (not in lib.dom everywhere).
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognition(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

type Props = {
  open: boolean;
  onClose: () => void;
  /** Idea typed in the hero; prefilled into the final "anything else" step. */
  initialIdea?: string;
  /** Project type picked/guessed in the hero; preselected in the "what do you need" step. */
  initialType?: string;
};

// ─── Spring presets ────────────────────────────────────────────────────────────

const SPRING_MODAL  = { type: "spring", stiffness: 300, damping: 26, mass: 1 } as const;
const SPRING_CARD   = { type: "spring", stiffness: 420, damping: 28 } as const;
const SPRING_BADGE  = { type: "spring", stiffness: 500, damping: 22 } as const;
const SPRING_SLIDE  = { type: "spring", stiffness: 380, damping: 38, mass: 0.9 } as const;

// ─── Component ─────────────────────────────────────────────────────────────────

export function ProjectBriefModal({ open, onClose, initialIdea, initialType }: Props) {
  const reduced = useReducedMotion();
  // Render in <body> so the page header and hero layers can never sit above the dialog.
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<Answers>(defaultAnswers);
  const [contact, setContact] = useState<Contact>(defaultContact);
  const [leadId, setLeadId] = useState<string | undefined>(undefined);
  const [notes, setNotes] = useState("");
  const [listening, setListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ min: number; max: number; summary: string } | null>(null);
  const [advancing, setAdvancing] = useState<string | null>(null); // value being auto-advanced
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalSteps = STEPS.length;
  const step = STEPS[stepIndex];

  // Carry over what the visitor already told us on the hero.
  useEffect(() => {
    if (!open) return;
    if (initialIdea?.trim()) setNotes((n) => (n.trim() ? n : initialIdea.trim()));
    if (initialType) setAnswers((a) => (a.projectType ? a : { ...a, projectType: initialType }));
  }, [open, initialIdea, initialType]);

  // lock body scroll
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // escape to close
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, success]); // eslint-disable-line react-hooks/exhaustive-deps

  // clear auto-advance / voice input on unmount
  useEffect(() => () => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    recognitionRef.current?.stop();
  }, []);

  useEffect(() => { setVoiceSupported(getSpeechRecognition() !== null); }, []);

  function stopListening() {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  }

  function toggleVoice() {
    if (listening) { stopListening(); return; }
    const Ctor = getSpeechRecognition();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.continuous = true;
    rec.onresult = (e) => {
      let text = "";
      for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript + " ";
      const spoken = text.trim();
      if (spoken) setNotes((n) => (n ? `${n.trimEnd()} ${spoken}` : spoken));
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    try { rec.start(); setListening(true); } catch { setListening(false); }
  }

  function handleClose() {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    stopListening();
    const finished = success !== null;
    onClose();
    setTimeout(() => {
      setStepIndex(0);
      setDirection(1);
      setError(null);
      setAdvancing(null);
      // Keep what they typed if they close early, so reopening doesn't create a duplicate lead.
      if (finished) {
        setAnswers(defaultAnswers);
        setContact(defaultContact);
        setLeadId(undefined);
        setNotes("");
        setSuccess(null);
      }
    }, 350);
  }

  /** Step 1: save contact details right away so we never lose the lead. */
  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const digits = contact.phone.replace(/\D/g, "");
    if (contact.fullName.trim().length < 2) { setError("Please enter your name."); return; }
    if (digits.length < 10) { setError("Please enter a valid 10-digit mobile number."); return; }
    setSubmitting(true);
    try {
      const res = await api.captureLead({
        leadId,
        fullName: contact.fullName.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim(),
        companyName: contact.companyName.trim() || undefined,
      });
      setLeadId(res.leadId);
      goNext();
    } catch (err) {
      // Don't block the visitor if saving fails; the final submit still sends everything.
      console.error("[brief] capture failed", err);
      goNext();
    } finally {
      setSubmitting(false);
    }
  }

  function goNext() {
    setDirection(1);
    setAdvancing(null);
    setStepIndex((i) => Math.min(i + 1, totalSteps - 1));
  }

  function goBack() {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    setAdvancing(null);
    setDirection(-1);
    setStepIndex((i) => Math.max(i - 1, 0));
  }

  function canAdvance(): boolean {
    if (step.type === "single") return !!answers[step.id as keyof Answers];
    if (step.type === "multi") return true;
    return false;
  }

  function selectSingle(key: keyof Answers, value: string) {
    setAnswers((a) => ({ ...a, [key]: value }));
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    if (!reduced) {
      setAdvancing(value);
      advanceTimer.current = setTimeout(() => {
        setAdvancing(null);
        setDirection(1);
        setStepIndex((i) => Math.min(i + 1, totalSteps - 1));
      }, 420);
    } else {
      setDirection(1);
      setStepIndex((i) => Math.min(i + 1, totalSteps - 1));
    }
  }

  function toggleFeature(f: string) {
    setAnswers((a) => ({
      ...a,
      features: a.features.includes(f) ? a.features.filter((x) => x !== f) : [...a.features, f],
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    stopListening();
    const projectType = answers.projectType || "Custom Software";
    const extra = notes.trim();
    const description =
      extra || `No extra details given. The client selected: ${projectType}. Please follow up to understand the requirement.`;
    try {
      const res = await api.createLead({
        leadId,
        fullName: contact.fullName.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim(),
        companyName: contact.companyName.trim() || undefined,
        projectType,
        // Clients don't pick a tech stack; the team recommends one.
        description: `[Tech: No Preference]${answers.otherFeature ? `\n[Other feature: ${answers.otherFeature}]` : ""}\n${description}`,
        features: answers.features,
        timeline: answers.timeline || "Standard: 3-5 weeks",
        budgetRange: answers.budget || undefined,
        source: "estimate",
      });
      setSuccess({ min: res.estimate.minPrice, max: res.estimate.maxPrice, summary: res.estimate.summary });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const slideVariants = {
    enter: (dir: number) => ({ x: reduced ? 0 : dir * 36, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:  (dir: number) => ({ x: reduced ? 0 : dir * -36, opacity: 0 }),
  };

  const progress = ((stepIndex + 1) / totalSteps) * 100;
  const primaryBtn =
    "flex items-center gap-2 rounded-full bg-(--c-btn) px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(31,25,20,0.7)] transition-colors hover:bg-[#ff6b00] disabled:opacity-60";

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="pb-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            onClick={handleClose}
            className="fixed inset-0 z-[999] bg-[#1f1914]/55 backdrop-blur-sm"
            aria-hidden
          />

          {/* Modal card */}
          <motion.div
            key="pb-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Free project estimate"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 12 }}
            transition={SPRING_MODAL}
            className="fixed inset-x-3 top-1/2 z-[1000] mx-auto flex max-h-[92vh] max-w-4xl -translate-y-1/2 overflow-hidden rounded-[28px] border border-(--c-line-solid) bg-(--c-surface) shadow-[0_50px_120px_-30px_rgba(60,34,16,0.55)] sm:inset-x-6"
          >
            {/* ── Left rail (desktop) ── */}
            <aside className="relative hidden w-[290px] shrink-0 flex-col justify-between overflow-hidden bg-(--c-tint) p-8 md:flex">
              <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#ff6b00]/20 blur-3xl" aria-hidden />
              <div className="pointer-events-none absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-[#ff9a4a]/20 blur-3xl" aria-hidden />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-(--c-card) px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-(--c-accent-ink)">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b00]" />
                  Free estimate
                </span>
                <h3 className="mt-5 font-[family-name:var(--font-family-display)] text-[1.7rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-(--c-ink)">
                  Tell us about your idea
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-(--c-ink-6)">
                  Six quick questions. You get a price range and a plan, with no commitment.
                </p>

                <ol className="mt-8 space-y-3.5">
                  {STEP_LABELS.map((label, i) => {
                    const done = i < stepIndex || success !== null;
                    const current = i === stepIndex && !success;
                    return (
                      <li key={label} className="flex items-center gap-3">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-bold transition-colors ${
                            done
                              ? "bg-[#ff6b00] text-white"
                              : current
                                ? "bg-(--c-card) text-[#ff6b00] ring-2 ring-[#ff6b00]"
                                : "bg-(--c-card)/70 text-(--c-ink-8)"
                          }`}
                        >
                          {done ? <MaterialIcon name="check" className="!text-[15px]" /> : i + 1}
                        </span>
                        <span
                          className={`text-sm transition-colors ${
                            current ? "font-semibold text-(--c-ink)" : done ? "text-(--c-ink-5)" : "text-(--c-ink-8)"
                          }`}
                        >
                          {label}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="relative flex items-center gap-3 rounded-2xl bg-(--c-card)/80 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--c-tint) text-[#ff6b00]">
                  <MaterialIcon name="schedule" className="!text-[20px]" />
                </span>
                <p className="text-[13px] leading-snug text-(--c-ink-5)">
                  We reply within <strong className="text-(--c-ink)">one working day</strong>.
                </p>
              </div>
            </aside>

            {/* ── Right: steps ── */}
            <div className="flex min-w-0 flex-1 flex-col">
              {/* Top bar */}
              <div className="relative shrink-0 px-6 pt-5 sm:px-9">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-(--c-accent-ink)">
                    {success ? "All done" : `Step ${stepIndex + 1} of ${totalSteps}`}
                  </p>
                  <motion.button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close"
                    whileHover={reduced ? undefined : { scale: 1.08, rotate: 90 }}
                    whileTap={reduced ? undefined : { scale: 0.92 }}
                    transition={SPRING_CARD}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--c-surface-2) text-(--c-ink-6) hover:bg-(--c-tint) hover:text-(--c-ink)"
                  >
                    <MaterialIcon name="close" className="!text-[18px]" />
                  </motion.button>
                </div>
                <div
                  className="mt-4 h-1.5 overflow-hidden rounded-full bg-(--c-surface-3)"
                  role="progressbar"
                  aria-valuenow={stepIndex + 1}
                  aria-valuemin={1}
                  aria-valuemax={totalSteps}
                >
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff9a4a]"
                    initial={false}
                    animate={{ width: `${success ? 100 : progress}%` }}
                    transition={{ type: "spring", stiffness: 160, damping: 26 }}
                  />
                </div>
              </div>

              {/* Scrollable body */}
              <div className="modal-scroll flex-1 overflow-y-auto overscroll-contain">
                <AnimatePresence mode="wait" custom={direction}>
                  {success ? (
                    <SuccessView key="success" onClose={handleClose} min={success.min} max={success.max} summary={success.summary} reduced={reduced} />
                  ) : (
                    <motion.div
                      key={stepIndex}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={SPRING_SLIDE}
                      className="px-6 pb-6 pt-6 sm:px-9"
                    >
                      <h2 className="font-[family-name:var(--font-family-display)] text-[1.65rem] font-extrabold leading-tight tracking-[-0.03em] text-(--c-ink) sm:text-[2rem]">
                        {step.question}
                      </h2>
                      <p className="mb-6 mt-2 text-[15px] leading-relaxed text-(--c-ink-6)">{step.subtitle}</p>

                      {/* Single-select option cards */}
                      {step.type === "single" && (
                        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                          {(step.options as SingleOption[]).map((opt, i) => {
                            const selected = answers[step.id as keyof Answers] === opt.value;
                            const isAdvancing = advancing === opt.value;
                            const c = opt.color;
                            return (
                              <motion.button
                                key={opt.value}
                                type="button"
                                onClick={() => selectSingle(step.id as keyof Answers, opt.value)}
                                initial={reduced ? false : { opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: reduced ? 0 : 0.04 + i * 0.03, ...SPRING_CARD }}
                                whileTap={reduced ? undefined : { scale: 0.97 }}
                                className={`group relative flex cursor-pointer flex-col gap-3 rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 ${
                                  selected
                                    ? "border-[#ff6b00] bg-(--c-tint) shadow-[0_14px_34px_-18px_rgba(255,107,0,0.7)] ring-2 ring-[#ff6b00]/20"
                                    : "border-(--c-line-solid) bg-(--c-card) hover:border-[#ff6b00]/40 hover:shadow-[0_14px_30px_-20px_rgba(120,72,42,0.5)]"
                                }`}
                              >
                                <span
                                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                                  style={{ background: `${c}1f` }}
                                >
                                  <MaterialIcon name={opt.icon} className="!text-[22px]" style={{ color: c }} />
                                </span>
                                <span className="block space-y-1">
                                  <span className="block text-[14px] font-semibold leading-snug text-(--c-ink)">
                                    {opt.label ?? opt.value}
                                  </span>
                                  <span className="block text-[12px] leading-snug text-(--c-ink-7)">{opt.desc}</span>
                                </span>

                                <AnimatePresence>
                                  {selected && (
                                    <motion.span
                                      key="check"
                                      initial={{ scale: 0, opacity: 0 }}
                                      animate={{ scale: 1, opacity: 1 }}
                                      exit={{ scale: 0, opacity: 0 }}
                                      transition={SPRING_BADGE}
                                      className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#ff6b00] text-white"
                                    >
                                      <MaterialIcon
                                        name={isAdvancing ? "progress_activity" : "check"}
                                        className={`!text-[14px] ${isAdvancing ? "animate-spin" : ""}`}
                                      />
                                    </motion.span>
                                  )}
                                </AnimatePresence>
                              </motion.button>
                            );
                          })}
                        </div>
                      )}

                      {/* Multi-select feature chips */}
                      {step.type === "multi" && (
                        <div className="flex flex-wrap gap-2.5">
                          {(step.options as string[]).map((f, i) => {
                            const on = answers.features.includes(f);
                            return (
                              <motion.button
                                key={f}
                                type="button"
                                onClick={() => toggleFeature(f)}
                                initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: reduced ? 0 : 0.03 + i * 0.025, ...SPRING_CARD }}
                                whileTap={reduced ? undefined : { scale: 0.95 }}
                                className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                                  on
                                    ? "border-[#ff6b00] bg-(--c-tint) text-(--c-ink)"
                                    : "border-(--c-line-solid) bg-(--c-card) text-(--c-ink-5) hover:border-[#ff6b00]/40"
                                }`}
                              >
                                <span
                                  className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border transition-colors ${
                                    on ? "border-[#ff6b00] bg-[#ff6b00] text-white" : "border-(--c-line-soft) text-transparent"
                                  }`}
                                >
                                  <MaterialIcon name="check" className="!text-[12px]" />
                                </span>
                                {FEATURE_LABELS[f] ?? f}
                              </motion.button>
                            );
                          })}
                          <AnimatePresence>
                            {answers.features.includes("Other (describe below)") && (
                              <motion.div
                                key="other-input"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ type: "spring", stiffness: 400, damping: 36 }}
                                className="w-full overflow-hidden"
                              >
                                <textarea
                                  rows={2}
                                  value={answers.otherFeature}
                                  onChange={(e) => setAnswers((a) => ({ ...a, otherFeature: e.target.value }))}
                                  placeholder="Describe the feature(s) you have in mind…"
                                  className={`${inputClass} mt-1 resize-none !pl-4`}
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                          <p className="mt-1 w-full text-[12px] text-(--c-ink-8)">
                            Nothing selected is fine. We'll suggest features based on your project.
                          </p>
                        </div>
                      )}

                      {/* Step 1: contact details */}
                      {step.type === "contact" && (
                        <motion.form
                          id="contact-form"
                          onSubmit={handleContactSubmit}
                          initial={reduced ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.08, duration: 0.24 }}
                          className="grid gap-4 sm:grid-cols-2"
                        >
                          <Field label="Your name" icon="person">
                            <input
                              name="fullName"
                              required
                              autoComplete="name"
                              value={contact.fullName}
                              onChange={(e) => setContact((c) => ({ ...c, fullName: e.target.value }))}
                              placeholder="e.g. Priya Sharma"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="WhatsApp / mobile number" icon="call">
                            <input
                              name="phone"
                              type="tel"
                              required
                              inputMode="tel"
                              autoComplete="tel"
                              value={contact.phone}
                              onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
                              placeholder="10-digit number"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Email" icon="mail" className="sm:col-span-2" hint="Your estimate is sent here">
                            <input
                              name="email"
                              type="email"
                              required
                              autoComplete="email"
                              value={contact.email}
                              onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                              placeholder="you@example.com"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Business name" icon="storefront" className="sm:col-span-2" hint="Optional">
                            <input
                              name="companyName"
                              autoComplete="organization"
                              value={contact.companyName}
                              onChange={(e) => setContact((c) => ({ ...c, companyName: e.target.value }))}
                              placeholder="Your company or shop"
                              className={inputClass}
                            />
                          </Field>
                          <p className="flex items-center gap-2 text-[12px] text-(--c-ink-8) sm:col-span-2">
                            <MaterialIcon name="lock" className="!text-[14px]" />
                            Your details are private and used only to send your estimate.
                          </p>
                          {error && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700 sm:col-span-2 dark:bg-red-500/10 dark:text-red-300"
                            >
                              {error}
                            </motion.p>
                          )}
                        </motion.form>
                      )}

                      {/* Final form step */}
                      {step.type === "form" && (
                        <motion.form
                          id="brief-form"
                          onSubmit={handleSubmit}
                          initial={reduced ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.08, duration: 0.24 }}
                          className="space-y-3"
                        >
                          <div className="relative">
                            <textarea
                              name="description"
                              rows={6}
                              maxLength={3000}
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              placeholder="Example: I run a clothing shop in Pune. I want customers to order online and pay by UPI."
                              className={`${inputClass} resize-none !pl-4 ${voiceSupported ? "pr-16" : ""}`}
                            />
                            {voiceSupported && (
                              <button
                                type="button"
                                onClick={toggleVoice}
                                aria-label={listening ? "Stop voice input" : "Speak your requirement"}
                                aria-pressed={listening}
                                className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                                  listening
                                    ? "animate-pulse bg-red-500 text-white"
                                    : "bg-(--c-tint) text-[#ff6b00] hover:bg-[#ff6b00] hover:text-white"
                                }`}
                              >
                                <MaterialIcon name={listening ? "stop" : "mic"} className="!text-[20px]" />
                              </button>
                            )}
                          </div>
                          <p className="text-[12px] text-(--c-ink-8)">
                            {listening
                              ? "Listening… speak in English or Hinglish, then tap stop."
                              : "You can skip this. We'll call you to understand the details."}
                          </p>
                          {error && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300"
                            >
                              {error}
                            </motion.p>
                          )}
                        </motion.form>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer navigation */}
              <AnimatePresence>
                {!success && (
                  <motion.div
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12, duration: 0.22 }}
                    className="flex shrink-0 items-center justify-between gap-3 border-t border-(--c-line-solid) bg-(--c-surface-4) px-6 py-4 sm:px-9"
                  >
                    <AnimatePresence mode="popLayout">
                      {stepIndex > 0 ? (
                        <motion.button
                          key="back"
                          type="button"
                          onClick={goBack}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -8 }}
                          transition={SPRING_CARD}
                          className="flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-(--c-ink-5) transition-colors hover:bg-(--c-surface-3) hover:text-(--c-ink)"
                        >
                          <MaterialIcon name="arrow_back" className="!text-[16px]" />
                          Back
                        </motion.button>
                      ) : (
                        <motion.div key="placeholder" className="w-0" />
                      )}
                    </AnimatePresence>

                    {step.type === "form" || step.type === "contact" ? (
                      <motion.button
                        type="submit"
                        form={step.type === "contact" ? "contact-form" : "brief-form"}
                        disabled={submitting}
                        whileTap={reduced ? undefined : { scale: 0.97 }}
                        transition={SPRING_CARD}
                        className={primaryBtn}
                      >
                        {submitting ? (
                          <>
                            <MaterialIcon name="progress_activity" className="animate-spin !text-[16px]" />
                            {step.type === "contact" ? "Saving…" : "Sending…"}
                          </>
                        ) : step.type === "contact" ? (
                          <>
                            Continue
                            <MaterialIcon name="arrow_forward" className="!text-[16px]" />
                          </>
                        ) : (
                          <>
                            <MaterialIcon name="send" className="!text-[16px]" />
                            Get my free estimate
                          </>
                        )}
                      </motion.button>
                    ) : (
                      // Single-select auto-advances on tap; show Continue when an answer is already
                      // set (prefilled from the hero, or after going Back). Multi-select always has it.
                      (step.type === "multi" ||
                        (step.type === "single" && !!answers[step.id as keyof Answers])) && (
                        <motion.button
                          type="button"
                          onClick={goNext}
                          whileTap={reduced ? undefined : { scale: 0.97 }}
                          transition={SPRING_CARD}
                          className={primaryBtn}
                        >
                          {step.type === "multi" && answers.features.length === 0 ? "Skip" : "Continue"}
                          <MaterialIcon name="arrow_forward" className="!text-[16px]" />
                        </motion.button>
                      )
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}

const STEP_LABELS = ["About you", "Your project", "Features", "Timing", "Budget", "Final details"];

function Field({
  label, icon, hint, className = "", children,
}: {
  label: string; icon: string; hint?: string; className?: string; children: React.ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-semibold text-(--c-ink-3)">{label}</span>
        {hint ? <span className="text-[12px] text-(--c-ink-8)">{hint}</span> : null}
      </span>
      <span className="relative block">
        <MaterialIcon
          name={icon}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 !text-[19px] text-(--c-ink-8)"
        />
        {children}
      </span>
    </label>
  );
}

// ─── Success view ──────────────────────────────────────────────────────────────

function SuccessView({ min, max, summary, onClose, reduced }: {
  min: number; max: number; summary: string; onClose: () => void; reduced: boolean;
}) {
  return (
    <motion.div
      key="success"
      initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="flex flex-col items-center gap-5 px-6 py-9 text-center sm:px-9"
    >
      <motion.span
        initial={reduced ? false : { scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 400, damping: 20 }}
        className="flex h-[72px] w-[72px] items-center justify-center rounded-3xl bg-(--c-tint) text-[#ff6b00]"
      >
        <MaterialIcon name="mark_email_read" className="!text-[38px]" />
      </motion.span>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.28 }}
        className="space-y-2"
      >
        <p className="font-[family-name:var(--font-family-display)] text-[1.9rem] font-extrabold tracking-[-0.03em] text-(--c-ink)">
          Check your inbox!
        </p>
        <p className="text-[15px] text-(--c-ink-6)">We've sent your full quotation to your email with a private link.</p>
      </motion.div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.26, duration: 0.26 }}
        className="w-full rounded-2xl bg-(--c-tint) px-5 py-4"
      >
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-(--c-accent-ink)">
          Estimated investment
        </p>
        <p className="font-[family-name:var(--font-family-display)] text-[2rem] font-extrabold tracking-[-0.02em] text-[#ff6b00]">
          {formatInrCompact(min)}
          <span className="text-xl text-(--c-ink-6)"> – {formatInrCompact(max)}</span>
        </p>
        <p className="mt-1 text-[13px] text-(--c-ink-6)">{summary}</p>
      </motion.div>

      <motion.ul
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.32, duration: 0.28 }}
        className="w-full space-y-2 text-left"
      >
        {[
          "A clear project plan",
          "Phase-wise delivery roadmap",
          "Market comparison (Codeebe vs agencies)",
          "One-click to schedule a discovery call",
        ].map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-[14px] text-(--c-ink-5)">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-(--c-tint) text-[#ff6b00]">
              <MaterialIcon name="check" className="!text-[13px]" />
            </span>
            {item}
          </li>
        ))}
        <li className="pt-1 text-[12px] text-(--c-ink-8)">Link expires in 24 hours.</li>
      </motion.ul>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.26 }}
        className="flex w-full flex-col gap-2 pt-1"
      >
        <motion.a
          href={siteConfig.calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={reduced ? undefined : { scale: 0.97 }}
          transition={SPRING_CARD}
          className="flex items-center justify-center gap-2 rounded-full bg-(--c-btn) py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(31,25,20,0.7)] transition-colors hover:bg-[#ff6b00]"
        >
          <MaterialIcon name="calendar_today" className="!text-[16px]" />
          Book a free discovery call now
        </motion.a>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full py-2.5 text-[13px] font-medium text-(--c-ink-7) transition-colors hover:text-(--c-ink)"
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  );
}
