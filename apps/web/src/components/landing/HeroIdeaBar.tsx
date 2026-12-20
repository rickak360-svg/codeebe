"use client";

import { useEffect, useState } from "react";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { siteConfig } from "@/config/site";
import { inferProjectType } from "@/lib/inferProjectType";
import { useReducedMotion } from "./useReducedMotion";

type Props = {
  /** Opens the estimate modal, optionally carrying the idea and a project type. */
  onLaunch: (idea?: string, projectType?: string) => void;
};

const EXAMPLES = [
  "I want to sell my sarees online…",
  "I need a booking app for my salon…",
  "I want a website for my clinic…",
  "I want to track my customers and orders…",
];

const QUICK_STARTS = [
  { label: "Website", icon: "web", type: "Business Website" },
  { label: "Online store", icon: "storefront", type: "eCommerce" },
  { label: "Booking app", icon: "event_available", type: "Booking Platform" },
  { label: "Mobile app", icon: "phone_iphone", type: "Mobile App" },
] as const;

/** Types the example ideas into the placeholder, one character at a time. */
function useTypedPlaceholder(active: boolean, reduced: boolean): string {
  const [text, setText] = useState(EXAMPLES[0]);

  useEffect(() => {
    if (!active || reduced) {
      setText(EXAMPLES[0]);
      return;
    }
    let example = 0;
    let chars = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const full = EXAMPLES[example];
      chars += deleting ? -1 : 1;
      setText(full.slice(0, chars));
      let delay = deleting ? 24 : 55;
      if (!deleting && chars === full.length) {
        deleting = true;
        delay = 1700;
      } else if (deleting && chars === 0) {
        deleting = false;
        example = (example + 1) % EXAMPLES.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [active, reduced]);

  return text || " ";
}

export function HeroIdeaBar({ onLaunch }: Props) {
  const reduced = useReducedMotion();
  const [idea, setIdea] = useState("");
  const [focused, setFocused] = useState(false);
  const placeholder = useTypedPlaceholder(!focused && idea === "", reduced);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = idea.trim();
    onLaunch(text || undefined, text ? inferProjectType(text) : undefined);
  }

  return (
    <div className="w-full max-w-[34rem]">
      <form
        onSubmit={submit}
        className="group relative flex w-full items-center gap-2 rounded-[1.4rem] border border-(--c-line)/12 bg-(--c-card)/90 p-2 shadow-[0_18px_50px_-24px_rgba(255,107,0,0.55)] backdrop-blur transition-shadow focus-within:border-[#ff6b00]/60 focus-within:shadow-[0_18px_50px_-18px_rgba(255,107,0,0.7)]"
      >
        <span className="ml-2 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff6b00]/12 text-[#ff6b00] sm:flex" aria-hidden>
          <MaterialIcon name="lightbulb" className="!text-[20px]" />
        </span>
        <label htmlFor="hero-idea" className="sr-only">
          Describe your idea in one line
        </label>
        <input
          id="hero-idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          maxLength={300}
          autoComplete="off"
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-2 py-3 text-[15px] text-(--c-ink) placeholder:text-(--c-ink-6) focus:outline-none sm:text-base"
        />
        <button
          type="submit"
          className="group/btn inline-flex shrink-0 items-center gap-1.5 rounded-[1rem] bg-[#ff6b00] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,107,0,0.9)] transition-[background-color,transform] hover:bg-[#ff8533] active:scale-[0.97] sm:px-5"
        >
          <span className="sm:hidden">Estimate</span>
          <span className="hidden sm:inline">Get free estimate</span>
          <MaterialIcon name="arrow_forward" className="!text-[18px] transition-transform group-hover/btn:translate-x-0.5" />
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-(--c-ink-6)">Or start with</span>
        {QUICK_STARTS.map((q) => (
          <button
            key={q.type}
            type="button"
            onClick={() => onLaunch(idea.trim() || undefined, q.type)}
            className="inline-flex items-center gap-1.5 rounded-full border border-(--c-line)/12 bg-(--c-card)/70 px-3 py-1.5 text-xs font-semibold text-(--c-ink-3) backdrop-blur transition-colors hover:border-[#ff6b00]/50 hover:bg-[#ff6b00]/10 hover:text-(--c-ink)"
          >
            <MaterialIcon name={q.icon} className="!text-[15px] text-[#ff6b00]" />
            {q.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <p className="flex items-center gap-1.5 text-xs text-(--c-ink-6)">
          <MaterialIcon name="schedule" className="!text-[14px]" />
          Takes 2 minutes. Free, no obligation.
        </p>
        <a
          href={siteConfig.calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-(--c-ink) transition-colors hover:text-[#ff6b00]"
        >
          <MaterialIcon name="call" className="!text-[15px] text-[#ff6b00]" />
          <span>Prefer to talk? Book a free call</span>
          <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}
