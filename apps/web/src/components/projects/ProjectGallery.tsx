"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MaterialIcon } from "@/components/home/MaterialIcon";

type Props = {
  images: string[];
  name: string;
};

const AUTOPLAY_MS = 4500;
const DEFAULT_RATIO = 1024 / 530;

function labelFromSrc(src: string): string {
  const file = src.split("/").pop() ?? "";
  return file
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/^\d+[-_]?/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export function ProjectGallery({ images, name }: Props) {
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const valid = useMemo(() => images.filter((src) => !broken[src]), [images, broken]);

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [ratio, setRatio] = useState(DEFAULT_RATIO);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const stageImgRef = useRef<HTMLImageElement>(null);

  const count = valid.length;

  const goTo = useCallback(
    (next: number, dir: number) => {
      if (count === 0) return;
      setDirection(dir);
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useEffect(() => {
    if (index > count - 1) setIndex(Math.max(0, count - 1));
  }, [count, index]);

  useEffect(() => {
    if (paused || count <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, count]);

  const current = valid[index];

  const syncRatio = (img: HTMLImageElement | null) => {
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setRatio(img.naturalWidth / img.naturalHeight);
    }
  };

  useEffect(() => {
    syncRatio(stageImgRef.current);
  }, [current]);

  useEffect(() => {
    const track = thumbsRef.current;
    if (!track) return;
    const active = track.children[index] as HTMLElement | undefined;
    if (!active) return;

    const targetLeft =
      active.offsetLeft - track.clientWidth / 2 + active.clientWidth / 2;
    track.scrollTo({
      left: Math.max(0, Math.min(targetLeft, track.scrollWidth - track.clientWidth)),
      behavior: "smooth",
    });
  }, [index]);

  if (count === 0) return null;

  const portrait = ratio < 0.85;

  return (
    <div
      className="not-prose"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-[28px] border border-[var(--p-accent,#ff6b00)]/20 bg-(--c-card) shadow-[0_28px_70px_-40px_rgba(60,34,16,0.45)]">
        <div className="flex items-center gap-1.5 border-b border-(--c-line)/[0.06] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a5c]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffc27a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-(--c-line-soft)" />
          <span className="ml-3 truncate rounded-full bg-(--c-bg) px-3 py-0.5 text-[11px] text-(--c-ink-8)">
            {name}
          </span>
        </div>

        <div
          className="group relative mx-auto w-full overflow-hidden bg-(--c-bg)"
          style={{
            aspectRatio: String(ratio),
            maxHeight: portrait ? "78vh" : undefined,
            width: portrait ? `min(100%, calc(78vh * ${ratio}))` : "100%",
          }}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.img
              key={current}
              ref={stageImgRef}
              src={current}
              alt={`${name} — ${labelFromSrc(current)}`}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onError={() => setBroken((b) => ({ ...b, [current]: true }))}
              onLoad={(event) => syncRatio(event.currentTarget)}
              className="absolute inset-0 h-full w-full object-contain object-center"
              loading="lazy"
            />
          </AnimatePresence>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-(--c-line)/10 bg-(--c-card)/90 text-(--c-ink) shadow-md backdrop-blur-sm transition hover:border-[var(--p-accent,#ff6b00)]/40 hover:text-[var(--p-accent,#ff6b00)]"
              >
                <MaterialIcon name="chevron_left" className="!text-[22px]" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-(--c-line)/10 bg-(--c-card)/90 text-(--c-ink) shadow-md backdrop-blur-sm transition hover:border-[var(--p-accent,#ff6b00)]/40 hover:text-[var(--p-accent,#ff6b00)]"
              >
                <MaterialIcon name="chevron_right" className="!text-[22px]" />
              </button>
            </>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-(--c-line)/[0.06] px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-4 w-1 shrink-0 rounded-full bg-[var(--p-accent,#ff6b00)]" />
            <span className="truncate font-[family-name:var(--font-family-display)] text-[13px] font-bold uppercase tracking-wide text-(--c-ink) sm:text-[14px]">
              {labelFromSrc(current)}
            </span>
          </div>
          <span className="shrink-0 font-mono text-[12px] font-bold text-(--c-ink-6)">
            <span className="text-[var(--p-accent,#ff6b00)]">{String(index + 1).padStart(2, "0")}</span>
            <span className="mx-0.5 text-(--c-ink-8)">/</span>
            {String(count).padStart(2, "0")}
          </span>
        </div>
      </div>

      {count > 1 && (
        <div
          ref={thumbsRef}
          className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {valid.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(i, i > index ? 1 : -1)}
              aria-label={`View image ${i + 1}`}
              className={`relative aspect-[16/10] h-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                i === index
                  ? "border-[var(--p-accent,#ff6b00)] ring-1 ring-[var(--p-accent,#ff6b00)]/30"
                  : "border-(--c-line)/10 opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt=""
                onError={() => setBroken((b) => ({ ...b, [src]: true }))}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
