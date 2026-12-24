"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { ProjectScreenshotsModal } from "@/components/projects/ProjectScreenshotsModal";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 3)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function PortfolioProjectCard({
  project,
  featured = false,
  lead = false,
  priority = false,
}: {
  project: Project;
  featured?: boolean;
  lead?: boolean;
  priority?: boolean;
}) {
  const cover = project.screenshots?.[0];
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [ratio, setRatio] = useState(1024 / 530);
  const imageRef = useRef<HTMLImageElement>(null);

  const syncRatio = (img: HTMLImageElement | null) => {
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setRatio(img.naturalWidth / img.naturalHeight);
    }
  };

  useEffect(() => {
    syncRatio(imageRef.current);
  }, [cover]);

  return (
    <>
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-[28px] border border-(--c-line)/[0.07] bg-(--c-card) shadow-[0_22px_50px_-36px_rgba(70,40,20,0.45)] transition duration-300 hover:-translate-y-1 hover:border-[#ff6b00]/30 hover:shadow-[0_30px_60px_-32px_rgba(70,40,20,0.5)] ${
          lead ? "lg:grid lg:grid-cols-[1.35fr_0.85fr]" : ""
        }`}
      >
        <Link
          href={`/projects/${project.slug}`}
          className={`relative block overflow-hidden bg-(--c-bg) ${lead ? "lg:self-start" : ""}`}
          style={{ aspectRatio: String(ratio) }}
        >
          {cover ? (
            <Image
              ref={imageRef}
              src={cover}
              alt={`${project.name} website`}
              fill
              priority={priority}
              sizes={lead ? "(max-width: 1024px) 100vw, 760px" : "(max-width: 768px) 100vw, 520px"}
              className="object-contain object-center"
              onLoad={(event) => syncRatio(event.currentTarget)}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,rgba(255,107,0,0.16),transparent_60%)]">
              <span className="font-[family-name:var(--font-family-display)] text-3xl font-bold text-[#ff6b00]">
                {initials(project.name)}
              </span>
            </div>
          )}
          <span className="absolute left-4 top-4 rounded-full bg-(--c-card)/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-(--c-ink) shadow-sm backdrop-blur-sm">
            {project.category}
          </span>
        </Link>

        <div className={`flex flex-1 flex-col ${lead ? "justify-center px-6 py-7 sm:px-8" : "px-5 py-5"}`}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff6b00]">
            {featured ? "Featured project" : project.category}
          </p>
          <h3
            className={`mt-2 font-[family-name:var(--font-family-display)] font-bold leading-[1.05] tracking-[-0.03em] text-(--c-ink) ${
              lead ? "text-[2rem] sm:text-[2.4rem]" : "text-[1.35rem] sm:text-[1.55rem]"
            }`}
          >
            {project.name}
          </h3>
          <p className="mt-3 text-[14.5px] leading-relaxed text-(--c-ink-6)">
            {project.shortDescription}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href={`/projects/${project.slug}`}
              className="group/link inline-flex items-center gap-2 text-sm font-semibold text-(--c-ink) transition-colors hover:text-[#ff6b00]"
            >
              View case study
              <span className="transition-transform group-hover/link:translate-x-1" aria-hidden>
                →
              </span>
            </Link>
            {project.screenshots?.length ? (
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                className="text-sm font-medium text-(--c-ink-6) transition-colors hover:text-[#ff6b00]"
              >
                View images
              </button>
            ) : null}
          </div>
        </div>
      </article>

      <ProjectScreenshotsModal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        projectName={project.name}
        screenshots={project.screenshots ?? []}
      />
    </>
  );
}
