"use client";

import { useEffect, useState } from "react";

/** Fired by the Preloader the moment its curtain starts to open. */
export const REVEAL_EVENT = "codeebe:reveal";

/**
 * True once the intro preloader is lifting (or immediately if there is none,
 * e.g. returning visitors or reduced motion). Use it to hold a section's
 * entrance animation until the visitor can actually see it.
 */
export function usePreloaderDone(): boolean {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("preloading") || root.classList.contains("revealed")) {
      setDone(true);
      return;
    }
    const reveal = () => setDone(true);
    window.addEventListener(REVEAL_EVENT, reveal, { once: true });
    // Safety net: never leave the page hidden if the preloader fails to signal.
    const fallback = setTimeout(reveal, 8000);
    return () => {
      window.removeEventListener(REVEAL_EVENT, reveal);
      clearTimeout(fallback);
    };
  }, []);

  return done;
}
