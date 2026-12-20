"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { usePreloaderDone } from "./usePreloaderDone";
import { useReducedMotion } from "./useReducedMotion";

type Scene = {
  id: string;
  tab: string;
  tabIcon: string;
  brand: string;
  url: string;
  hero: { eyebrow: string; title: string; cta: string; bg: string; eyebrowColor: string };
  items: ReadonlyArray<{ name: string; meta: string; tone: string; icon: string }>;
  phone: { tone: string; title: string; sub: string; button: string; note: string; noteIcon: string };
  notif: { icon: string; tone: string; title: string; sub: string };
  price: string;
  progress: { week: string; percent: number };
};

// Tailwind needs full class names, so tones are written out in full.
const SCENES: Scene[] = [
  {
    id: "store",
    tab: "Online store",
    tabIcon: "storefront",
    brand: "Meena Sarees",
    url: "meenasarees.in",
    hero: { eyebrow: "New arrivals", title: "Festive collection", cta: "Shop now", bg: "from-[#ffe7d1] to-[#ffd0a8]", eyebrowColor: "text-[#c2410c]" },
    items: [
      { name: "Silk saree", meta: "₹2,499", tone: "from-rose-300 to-rose-500", icon: "checkroom" },
      { name: "Cotton kurta", meta: "₹899", tone: "from-amber-200 to-amber-400", icon: "styler" },
      { name: "Dupatta", meta: "₹649", tone: "from-sky-200 to-sky-400", icon: "dry_cleaning" },
    ],
    phone: { tone: "from-rose-300 to-rose-500", title: "Silk saree", sub: "₹2,499", button: "Pay with UPI", note: "Secure checkout", noteIcon: "verified" },
    notif: { icon: "shopping_bag", tone: "bg-emerald-100 text-emerald-600", title: "New order!", sub: "₹2,499 · paid by UPI" },
    price: "₹25,000",
    progress: { week: "Week 3 of 6", percent: 55 },
  },
  {
    id: "salon",
    tab: "Salon & spa",
    tabIcon: "content_cut",
    brand: "Glow Salon",
    url: "glowsalon.in",
    hero: { eyebrow: "Book online", title: "Look your best", cta: "Book a slot", bg: "from-[#fde2f3] to-[#f9c6e4]", eyebrowColor: "text-[#be185d]" },
    items: [
      { name: "Haircut", meta: "₹499", tone: "from-fuchsia-300 to-pink-500", icon: "content_cut" },
      { name: "Facial", meta: "₹999", tone: "from-amber-200 to-orange-300", icon: "spa" },
      { name: "Bridal", meta: "₹7,999", tone: "from-violet-300 to-purple-500", icon: "celebration" },
    ],
    phone: { tone: "from-fuchsia-300 to-pink-500", title: "Haircut · today", sub: "5:30 PM with Priya", button: "Confirm booking", note: "WhatsApp reminder sent", noteIcon: "notifications_active" },
    notif: { icon: "event_available", tone: "bg-pink-100 text-pink-600", title: "New booking!", sub: "Anita · 5:30 PM today" },
    price: "₹15,000",
    progress: { week: "Week 2 of 5", percent: 40 },
  },
  {
    id: "clinic",
    tab: "Clinic",
    tabIcon: "stethoscope",
    brand: "CityCare Clinic",
    url: "citycareclinic.in",
    hero: { eyebrow: "5,000+ happy patients", title: "Book your visit", cta: "Book appointment", bg: "from-[#dbeafe] to-[#bfdbfe]", eyebrowColor: "text-[#1d4ed8]" },
    items: [
      { name: "Dr. Mehta", meta: "General · 10 AM", tone: "from-sky-300 to-blue-500", icon: "stethoscope" },
      { name: "Dr. Rao", meta: "Dental · 12 PM", tone: "from-teal-200 to-teal-400", icon: "medical_services" },
      { name: "Dr. Shah", meta: "Skin · 4 PM", tone: "from-cyan-200 to-cyan-400", icon: "healing" },
    ],
    phone: { tone: "from-sky-300 to-blue-500", title: "Dr. Mehta", sub: "Tomorrow, 10:00 AM", button: "Confirm visit", note: "Reminder on WhatsApp", noteIcon: "notifications_active" },
    notif: { icon: "calendar_month", tone: "bg-sky-100 text-sky-600", title: "New appointment", sub: "Ravi K. · tomorrow 10 AM" },
    price: "₹12,000",
    progress: { week: "Week 2 of 4", percent: 50 },
  },
  {
    id: "restaurant",
    tab: "Restaurant",
    tabIcon: "restaurant",
    brand: "Spice Garden",
    url: "spicegarden.in",
    hero: { eyebrow: "Order online", title: "Hot, fresh, delivered", cta: "Order now", bg: "from-[#fef3c7] to-[#fde68a]", eyebrowColor: "text-[#b45309]" },
    items: [
      { name: "Paneer tikka", meta: "₹240", tone: "from-orange-300 to-red-400", icon: "restaurant" },
      { name: "Biryani", meta: "₹320", tone: "from-yellow-200 to-amber-400", icon: "rice_bowl" },
      { name: "Cold coffee", meta: "₹120", tone: "from-stone-300 to-amber-700", icon: "local_cafe" },
    ],
    phone: { tone: "from-orange-300 to-red-400", title: "Biryani + Tikka", sub: "₹640 · 30 min delivery", button: "Pay with UPI", note: "Live order tracking", noteIcon: "local_shipping" },
    notif: { icon: "delivery_dining", tone: "bg-amber-100 text-amber-600", title: "Order #128", sub: "₹640 · paid by UPI" },
    price: "₹20,000",
    progress: { week: "Week 4 of 8", percent: 50 },
  },
];

const INTERVAL_MS = 5600;
const spring = { type: "spring", stiffness: 150, damping: 17 } as const;

// ── Animation variants ────────────────────────────────────────────────────────
// Every element has its own entrance; the scene root staggers them in order.
const sceneV: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
  exit: { opacity: 0, scale: 0.97, transition: { duration: 0.28 } },
};
const laptopV: Variants = {
  hidden: { opacity: 0, x: -48, y: 14, rotate: -7 },
  visible: { opacity: 1, x: 0, y: 0, rotate: 0, transition: spring },
};
const phoneV: Variants = {
  hidden: { opacity: 0, x: 48, y: 50, rotate: 8 },
  visible: { opacity: 1, x: 0, y: 0, rotate: 0, transition: spring },
};
const popV: Variants = {
  hidden: { opacity: 0, scale: 0.6, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 220, damping: 14 } },
};
// Inside the laptop / phone: contents build up piece by piece.
const innerV: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.28 } },
};
const riseV: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};
const tileV: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.85 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

export function HeroStage() {
  const reduced = useReducedMotion();
  // Wait for the intro preloader so the entrance animation is actually seen.
  const ready = usePreloaderDone();
  const [index, setIndex] = useState(0);
  const scene = SCENES[index];

  // Auto-advance; picking a tab resets the timer because `index` changes.
  useEffect(() => {
    if (reduced || !ready) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % SCENES.length), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [index, reduced, ready]);

  const startState = reduced ? false : "hidden";

  return (
    <div className="mx-auto w-full max-w-[540px] lg:mx-0">
      <div
        className="relative h-[400px] w-full sm:h-[500px] lg:h-[520px]"
        role="img"
        aria-label={`Illustration: a ${scene.tab.toLowerCase()} website on a laptop and phone, with a new customer notification, a locked price and weekly build progress`}
      >
        {/* Backdrop panel (draws in once) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={ready || reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-2 inset-y-4 overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-[#ff9a4d] via-[#ff6b00] to-[#b93a0a] shadow-[0_40px_90px_-40px_rgba(255,107,0,0.9)] sm:inset-x-4"
        >
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 540" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <defs>
              <pattern id="hs-dots" width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.4" fill="#fff" fillOpacity="0.22" />
              </pattern>
              <radialGradient id="hs-glow" cx="70%" cy="20%" r="60%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="500" height="540" fill="url(#hs-dots)" />
            <rect width="500" height="540" fill="url(#hs-glow)" />
            <g fill="none" stroke="#fff" strokeOpacity="0.3">
              <motion.circle
                cx="400" cy="120" r="120"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: ready || reduced ? 1 : 0 }}
                transition={{ duration: 1.6, delay: 0.3, ease: "easeInOut" }}
              />
              <motion.circle
                cx="400" cy="120" r="180" strokeDasharray="4 8"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: ready || reduced ? 1 : 0 }}
                transition={{ duration: 1.2, delay: 0.9 }}
              />
              <motion.path
                d="M-20 430 C 120 360, 220 470, 340 410 S 480 360, 540 390" strokeWidth="1.5"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: ready || reduced ? 1 : 0 }}
                transition={{ duration: 1.8, delay: 0.5, ease: "easeInOut" }}
              />
            </g>
            <path d="M0 470 Q 120 430 250 462 T 500 448 V540 H0Z" fill="#000" fillOpacity="0.14" />
          </svg>
        </motion.div>

        {/* Scene: swaps every few seconds, each element re-animates in */}
        <AnimatePresence mode="wait">
          {(ready || reduced) && (
          <motion.div
            key={scene.id}
            variants={sceneV}
            initial={startState}
            animate="visible"
            exit="exit"
            className="absolute inset-0"
          >
            {/* Laptop / browser */}
            <motion.div variants={laptopV} className="absolute left-0 top-12 w-[68%] sm:left-1 sm:top-14">
              <div className="hero-float -rotate-[3deg] overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-1.5 bg-zinc-100 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="ml-2 flex-1 truncate rounded-md bg-white px-2 py-0.5 text-[9px] font-medium text-zinc-400 sm:text-[10px]">
                    🔒 {scene.url}
                  </span>
                </div>
                <motion.div variants={innerV} className="p-3 sm:p-4">
                  <motion.div variants={riseV} className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold tracking-tight text-zinc-900 sm:text-xs">{scene.brand}</span>
                    <span className="flex items-center gap-1 rounded-full bg-zinc-900 px-2 py-0.5 text-[8px] font-semibold text-white sm:text-[9px]">
                      <MaterialIcon name="menu" className="!text-[10px]" /> Menu
                    </span>
                  </motion.div>
                  <motion.div variants={riseV} className={`mt-2.5 rounded-lg bg-gradient-to-r ${scene.hero.bg} p-3`}>
                    <p className={`text-[9px] font-semibold uppercase tracking-wider sm:text-[10px] ${scene.hero.eyebrowColor}`}>
                      {scene.hero.eyebrow}
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold leading-tight text-zinc-900 sm:text-base">{scene.hero.title}</p>
                    <span className="mt-1.5 inline-block rounded-full bg-zinc-900 px-2.5 py-1 text-[8px] font-bold text-white sm:text-[9px]">
                      {scene.hero.cta}
                    </span>
                  </motion.div>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {scene.items.map((p) => (
                      <motion.div key={p.name} variants={tileV}>
                        <div className={`flex aspect-[4/5] items-center justify-center rounded-md bg-gradient-to-br ${p.tone}`}>
                          <MaterialIcon name={p.icon} className="!text-[26px] text-white/90 drop-shadow sm:!text-[30px]" />
                        </div>
                        <p className="mt-1 truncate text-[8px] font-semibold text-zinc-800 sm:text-[9px]">{p.name}</p>
                        <p className="truncate text-[8px] font-bold text-[#ff6b00] sm:text-[9px]">{p.meta}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div variants={phoneV} className="absolute bottom-6 right-4 w-[30%] sm:bottom-8 sm:right-8 sm:w-[28%]">
              <div className="hero-float-delay-2 aspect-[9/18.5] rotate-[4deg] rounded-[1.6rem] border-[5px] border-zinc-900 bg-white shadow-[0_30px_60px_-18px_rgba(0,0,0,0.6)]">
                <div className="mx-auto mt-1.5 h-1.5 w-1/3 rounded-full bg-zinc-900" />
                <motion.div variants={innerV} className="space-y-1.5 p-2.5">
                  <motion.div variants={riseV} className={`flex aspect-[4/3] items-center justify-center rounded-lg bg-gradient-to-br ${scene.phone.tone}`}>
                    <MaterialIcon name={scene.items[0].icon} className="!text-[28px] text-white/90 drop-shadow" />
                  </motion.div>
                  <motion.p variants={riseV} className="truncate text-[9px] font-bold text-zinc-900 sm:text-[10px]">{scene.phone.title}</motion.p>
                  <motion.p variants={riseV} className="text-[8px] font-extrabold leading-snug text-[#ff6b00] sm:text-[9px]">{scene.phone.sub}</motion.p>
                  <motion.div variants={riseV} className="rounded-md bg-[#ff6b00] py-1 text-center text-[8px] font-bold text-white sm:text-[9px]">
                    {scene.phone.button}
                  </motion.div>
                  <motion.div variants={riseV} className="flex items-center justify-center gap-1 text-[7px] font-semibold text-emerald-600 sm:text-[8px]">
                    <MaterialIcon name={scene.phone.noteIcon} className="!text-[11px]" />
                    <span className="truncate">{scene.phone.note}</span>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Floating card: new customer */}
            <motion.div variants={popV} className="absolute right-0 top-2 sm:right-1 sm:top-3">
              <div className="hero-float-delay-1 flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)]">
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${scene.notif.tone}`}>
                  <MaterialIcon name={scene.notif.icon} className="!text-[19px]" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] font-bold text-zinc-900">{scene.notif.title}</span>
                  <span className="block text-[10px] font-medium text-zinc-500">{scene.notif.sub}</span>
                </span>
              </div>
            </motion.div>

            {/* Floating card: locked price */}
            <motion.div variants={popV} className="absolute bottom-2 left-0 sm:bottom-4 sm:left-1">
              <div className="hero-float-delay-3 flex items-center gap-2.5 rounded-2xl bg-zinc-900 px-3.5 py-3 text-white shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff6b00]">
                  <MaterialIcon name="lock" className="!text-[18px]" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[10px] font-medium text-zinc-400">Starting from</span>
                  <span className="block text-sm font-extrabold">{scene.price}</span>
                </span>
              </div>
            </motion.div>

            {/* Floating card: weekly progress */}
            <motion.div variants={popV} className="absolute bottom-[26%] left-[30%] hidden sm:block">
              <div className="hero-float-delay-4 w-[170px] rounded-2xl bg-white px-3.5 py-3 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between text-[10px] font-semibold text-zinc-500">
                  <span>{scene.progress.week}</span>
                  <span className="text-[#ff6b00]">Building</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-200">
                  <motion.div
                    variants={{
                      hidden: { width: "0%" },
                      visible: { width: `${scene.progress.percent}%`, transition: { delay: 0.5, duration: 1.2, ease: "easeOut" } },
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ffb36b]"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[9px] font-semibold text-zinc-400">
                  <span className="text-emerald-600">Design ✓</span>
                  <span className="text-[#ff6b00]">Build</span>
                  <span>Launch</span>
                </div>
              </div>
            </motion.div>

            {/* Live badge */}
            <motion.div variants={popV} className="absolute left-[40%] top-1 sm:left-[44%] sm:top-2">
              <span className="hero-float flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-emerald-600 shadow-lg">
                <span className="relative flex h-2 w-2">
                  {!reduced && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Live
              </span>
            </motion.div>
          </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Business picker with a story-style timer */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start" role="tablist" aria-label="Example businesses">
        <span className="mr-1 hidden text-xs font-medium text-(--c-ink-6) sm:inline">Built for</span>
        {SCENES.map((s, i) => {
          const on = i === index;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setIndex(i)}
              className={`relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                on
                  ? "border-[#ff6b00]/60 bg-[#ff6b00]/12 text-(--c-ink)"
                  : "border-(--c-line)/12 bg-(--c-card)/70 text-(--c-ink-3) hover:border-[#ff6b00]/40"
              }`}
            >
              <MaterialIcon name={s.tabIcon} className={`!text-[15px] ${on ? "text-[#ff6b00]" : ""}`} />
              {s.tab}
              {on && !reduced && (
                <motion.span
                  key={`bar-${index}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: INTERVAL_MS / 1000, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#ff6b00]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
