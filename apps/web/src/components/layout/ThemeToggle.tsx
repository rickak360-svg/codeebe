"use client";

import { useEffect, useState } from "react";
import { MaterialIcon } from "@/components/home/MaterialIcon";

export const THEME_STORAGE_KEY = "codeebe-theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`header-theme-toggle flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-(--c-line)/[0.12] transition-colors ${className}`}
    >
      <MaterialIcon name={dark ? "light_mode" : "dark_mode"} className="!text-[19px]" />
    </button>
  );
}
