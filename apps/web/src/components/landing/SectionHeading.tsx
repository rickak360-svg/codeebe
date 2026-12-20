import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, align = "left", className = "" }: Props) {
  const centered = align === "center";

  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p
        className={`inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-(--c-accent-ink) ${centered ? "justify-center" : ""}`}
      >
        <span className="h-[7px] w-[7px] rounded-full bg-[#ff6b00]" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-[family-name:var(--font-family-display)] text-[2.3rem] font-extrabold leading-[1] tracking-[-0.04em] text-(--c-ink) sm:text-5xl lg:text-[3.6rem]">
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 max-w-xl text-base leading-relaxed text-(--c-ink-5) sm:text-lg ${centered ? "mx-auto" : ""}`}
        >
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-[#ff6b00]">{children}</span>;
}
