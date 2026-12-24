"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";

import { REVEAL_EVENT } from "@/components/landing/usePreloaderDone";

const SEEN_KEY = "codeebe-preloader-seen";
const DURATION_MS = 2600; // length of the build-up
const MAX_WAIT_MS = 5000; // never hold visitors longer than this

const STAGES = [
  { label: "Idea", icon: "lightbulb", at: 8 },
  { label: "Design", icon: "draw", at: 36 },
  { label: "Build", icon: "code", at: 66 },
  { label: "Launch", icon: "rocket_launch", at: 96 },
] as const;

// Fixed positions (no randomness) so server and client markup match.
const SPARKS = [
  { left: "12%", size: 4, delay: 0.1, dur: 4.2 },
  { left: "24%", size: 6, delay: 1.2, dur: 5 },
  { left: "38%", size: 3, delay: 0.6, dur: 3.8 },
  { left: "55%", size: 5, delay: 1.8, dur: 4.6 },
  { left: "68%", size: 3, delay: 0.3, dur: 4 },
  { left: "79%", size: 6, delay: 1.5, dur: 5.2 },
  { left: "90%", size: 4, delay: 0.9, dur: 4.4 },
] as const;

/** Tells page sections they can start their own entrance animations. */
function announceReveal() {
  document.documentElement.classList.add("revealed");
  window.dispatchEvent(new Event(REVEAL_EVENT));
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Full-screen intro shown once per browser session: an "idea → launch"
 * journey with a live percentage, ending in a rocket launch and a split-curtain
 * reveal. Skipped for returning visitors (see the inline script in layout.tsx,
 * which hides it before first paint) and for reduced-motion users.
 */
export function PreloaderJourney() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exit" | "done">("loading");
  const loaded = useRef(false);

  useEffect(() => {
    const skip =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      sessionStorage.getItem(SEEN_KEY) === "1";
    if (skip) {
      document.documentElement.classList.remove("preloading");
      announceReveal();
      setPhase("done");
      return;
    }

    document.documentElement.classList.add("preloading");

    const onLoad = () => { loaded.current = true; };
    if (document.readyState === "complete") loaded.current = true;
    else window.addEventListener("load", onLoad);

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / DURATION_MS, 1);
      // Hold at 98% until the page has really finished loading (or the cap hits).
      const ceiling = loaded.current || elapsed > MAX_WAIT_MS ? 100 : 98;
      const value = Math.min(Math.round(easeOutCubic(t) * 100), ceiling);
      setProgress(value);
      if (value >= 100) {
        setPhase("exit");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      document.documentElement.classList.remove("preloading");
    };
  }, []);

  useEffect(() => {
    if (phase !== "exit") return;
    const revealTimer = setTimeout(announceReveal, 450);
    const t = setTimeout(() => {
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode */ }
      document.documentElement.classList.remove("preloading");
      setPhase("done");
    }, 1250);
    return () => {
      clearTimeout(revealTimer);
      clearTimeout(t);
    };
  }, [phase]);

  if (phase === "done") return null;

  const exiting = phase === "exit";
  const curtain = { duration: 0.95, ease: [0.76, 0, 0.24, 1] as const, delay: 0.35 };

  return (
    <div
      id="site-preloader"
      className="fixed inset-0 z-[3000] overflow-hidden"
      role="status"
      aria-live="polite"
      aria-label="Loading Codeebe"
    >
      {/* Split curtain: the two halves slide apart to reveal the site */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-[#120d0a]"
        animate={{ y: exiting ? "-101%" : "0%" }}
        transition={curtain}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#120d0a]"
        animate={{ y: exiting ? "101%" : "0%" }}
        transition={curtain}
      />
      {/* Orange seam that flashes as the curtain opens */}
      <motion.div
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#ff6b00] to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={exiting ? { scaleX: [0.2, 1, 1], opacity: [1, 1, 0] } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
      />

      {/* Content */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6"
        animate={exiting ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay: exiting ? 0.15 : 0 }}
      >
        {/* Backdrop: grid + breathing glow + rising sparks */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(ellipse at center, #000 20%, transparent 70%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, #000 20%, transparent 70%)",
            }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6b00]/25 blur-[110px]"
            animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
          {SPARKS.map((s, i) => (
            <motion.span
              key={i}
              className="absolute bottom-[-10px] rounded-full bg-[#ff9a4d]"
              style={{ left: s.left, width: s.size, height: s.size }}
              animate={{ y: [0, -900], opacity: [0, 0.9, 0] }}
              transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: "easeOut" }}
            />
          ))}
        </div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="relative"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Codeebe" width={1856} height={474} className="h-10 w-auto sm:h-12" />
          <motion.span
            aria-hidden
            className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            initial={{ left: "-40%" }}
            animate={{ left: "140%" }}
            transition={{ duration: 1.1, delay: 0.8, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Idea → Launch track */}
        <div className="relative mt-14 w-full max-w-[400px]">
          {/* rail */}
          <div className="absolute left-[22px] right-[22px] top-[22px] h-[3px] -translate-y-1/2 rounded-full bg-white/10" />
          <div
            className="absolute left-[22px] top-[22px] h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ffb36b] shadow-[0_0_14px_rgba(255,107,0,0.8)]"
            style={{ width: `calc((100% - 44px) * ${progress / 100})` }}
          />

          <ol className="relative flex items-start justify-between">
            {STAGES.map((s, i) => {
              const active = progress >= s.at;
              const isLast = i === STAGES.length - 1;
              return (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.12, duration: 0.5, ease: "easeOut" }}
                  className="flex w-11 flex-col items-center gap-2"
                >
                  <span className="relative flex h-11 w-11 items-center justify-center">
                    {active && (
                      <motion.span
                        className="absolute inset-0 rounded-full border border-[#ff6b00]"
                        initial={{ scale: 1, opacity: 0.8 }}
                        animate={{ scale: 1.9, opacity: 0 }}
                        transition={{ duration: 1.1, ease: "easeOut" }}
                      />
                    )}
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                        active
                          ? "scale-100 border-[#ff6b00] bg-[#ff6b00] text-white shadow-[0_0_24px_rgba(255,107,0,0.65)]"
                          : "scale-90 border-white/15 bg-[#1b1410] text-white/40"
                      }`}
                    >
                      <motion.span
                        className="flex"
                        animate={exiting && isLast ? { y: -900, scale: 1.4, opacity: [1, 1, 0] } : { y: 0 }}
                        transition={{ duration: 0.85, ease: [0.5, 0, 0.9, 0.4] }}
                      >
                        <MaterialIcon name={s.icon} className="!text-[21px]" />
                      </motion.span>
                    </span>
                  </span>
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                      active ? "text-white" : "text-white/35"
                    }`}
                  >
                    {s.label}
                  </span>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Percentage + line of copy */}
        <div className="relative mt-12 flex flex-col items-center">
          <p className="font-[family-name:var(--font-family-display)] text-6xl font-extrabold leading-none tracking-tight text-white tabular-nums sm:text-7xl">
            {progress}
            <span className="ml-1 text-3xl text-[#ff6b00] sm:text-4xl">%</span>
          </p>
          <p className="mt-4 text-sm font-medium text-white/55">
            {progress < 40
              ? "Starting with your idea…"
              : progress < 70
                ? "Shaping the design…"
                : progress < 100
                  ? "Putting it all together…"
                  : "Launching!"}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
