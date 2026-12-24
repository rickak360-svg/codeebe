"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";

import { REVEAL_EVENT } from "@/components/landing/usePreloaderDone";

const SEEN_KEY = "codeebe-preloader-seen";
const DURATION_MS = 1500; // length of the logo fill
const MAX_WAIT_MS = 5000; // never hold visitors longer than this

const LOGO_W = 1856;
const LOGO_H = 474;

const SPARKS = [
  { left: "18%", size: 4, delay: 0.2, dur: 4.4 },
  { left: "33%", size: 6, delay: 1.1, dur: 5 },
  { left: "47%", size: 3, delay: 0.5, dur: 3.9 },
  { left: "61%", size: 5, delay: 1.6, dur: 4.7 },
  { left: "74%", size: 4, delay: 0.8, dur: 4.2 },
  { left: "86%", size: 6, delay: 1.3, dur: 5.1 },
] as const;

/** Tells page sections they can start their own entrance animations. */
function announceReveal() {
  document.documentElement.classList.add("revealed");
  window.dispatchEvent(new Event(REVEAL_EVENT));
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Logo-led intro, shown once per browser session: the Codeebe logo starts as a
 * dim outline and "lights up" left to right in sync with a live percentage,
 * then the screen opens like a camera iris from the logo outwards.
 * Hidden before first paint for returning visitors (inline script in
 * layout.tsx) and for reduced-motion users.
 * (The earlier "idea → launch" version lives in PreloaderJourney.tsx.)
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exit" | "done">("loading");
  const loaded = useRef(false);

  // Iris reveal: a hole in the dark overlay that grows from the centre.
  const hole = useMotionValue(0);
  const mask = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent ${hole}px, #000 ${hole}px)`;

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
    // If the page was slow to start, the visitor has already waited: keep the fill short.
    const duration = start > 1500 ? 1000 : DURATION_MS;
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Hold at 98% until the page has really finished loading (or the cap hits).
      const ceiling = loaded.current || elapsed > MAX_WAIT_MS ? 100 : 98;
      const value = Math.min(Math.round(easeInOutCubic(t) * 100), ceiling);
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
    const diagonal = Math.hypot(window.innerWidth, window.innerHeight);
    // Start the hero's entrance animations just as the iris begins to open.
    const revealTimer = setTimeout(announceReveal, 300);
    const controls = animate(hole, diagonal / 2 + 80, {
      duration: 0.8,
      delay: 0.25, // let the finished logo glow for a beat first
      ease: [0.65, 0, 0.25, 1],
      onComplete: () => {
        try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode */ }
        document.documentElement.classList.remove("preloading");
        setPhase("done");
      },
    });
    return () => {
      clearTimeout(revealTimer);
      controls.stop();
    };
  }, [phase, hole]);

  if (phase === "done") return null;

  const exiting = phase === "exit";
  const done = progress >= 100;

  return (
    <div
      id="site-preloader"
      className="fixed inset-0 z-[3000]"
      role="status"
      aria-live="polite"
      aria-label="Loading Codeebe"
    >
      {/* Dark overlay with an iris hole that opens on exit */}
      <motion.div
        className="absolute inset-0 overflow-hidden bg-[#120d0a]"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        {/* Backdrop: grid, breathing glow, rising sparks */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(ellipse at center, #000 15%, transparent 70%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, #000 15%, transparent 70%)",
            }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6b00]/25 blur-[120px]"
            animate={{ scale: done ? 1.5 : [0.9, 1.15, 0.9], opacity: done ? 1 : [0.45, 0.85, 0.45] }}
            transition={done ? { duration: 0.6 } : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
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

        {/* Logo lock-up */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
          {/* The entrance is CSS (pl-logo-in) so the logo shows before React hydrates */}
          <div className="pl-logo-in w-[min(560px,82vw)]">
          <motion.div
            animate={{ scale: exiting ? 1.06 : 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative w-full"
            style={{ aspectRatio: `${LOGO_W} / ${LOGO_H}` }}
          >
            {/* Unlit logo (dim) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Codeebe"
              width={LOGO_W}
              height={LOGO_H}
              className="absolute inset-0 h-full w-full select-none opacity-[0.14] grayscale"
              draggable={false}
            />

            {/* Lit logo, revealed left to right with the percentage */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt=""
              aria-hidden
              width={LOGO_W}
              height={LOGO_H}
              className="absolute inset-0 h-full w-full select-none drop-shadow-[0_0_22px_rgba(255,107,0,0.55)]"
              style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}
              draggable={false}
            />

            {/* Waiting for the page to start: a shimmer keeps the logo alive */}
            {progress === 0 && (
              <span
                aria-hidden
                className="pl-wait-sweep pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
            )}

            {/* Scan line riding the reveal edge */}
            {!done && (
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-y-3 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-transparent via-[#ffb36b] to-transparent shadow-[0_0_18px_6px_rgba(255,140,50,0.7)]"
                style={{ left: `${progress}%`, opacity: progress < 2 ? 0 : 1 }}
              />
            )}

            {/* Final flash once fully lit */}
            {done && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent mix-blend-overlay"
                initial={{ left: "-35%" }}
                animate={{ left: "135%" }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />
            )}
          </motion.div>
          </div>

          {/* Slim progress bar + percentage (CSS fade-in, framer only for the exit) */}
          <div className="pl-fade-in mt-10">
          <motion.div
            animate={{ opacity: exiting ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            className="flex w-[min(260px,60vw)] flex-col items-center gap-3"
          >
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ffb36b]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-[family-name:var(--font-family-mono)] text-xs font-medium tracking-[0.3em] text-white/60 tabular-nums">
              {String(progress).padStart(3, "0")}
              <span className="text-[#ff6b00]"> %</span>
            </p>
          </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
