import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { getProjectTheme } from "@/data/projectThemes";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project — Codeebe" };
  return {
    title: `${project.name} — Codeebe`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const screenshots = project.screenshots ?? [];
  const theme = getProjectTheme(project.slug);
  const themeStyle = {
    "--p-accent": theme.accent,
    "--p-accent-alt": theme.accentAlt,
    "--p-on-accent": theme.onAccent,
  } as CSSProperties;

  return (
    <article
      className="page-below-header relative overflow-hidden pb-24"
      style={themeStyle}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-[140px]"
          style={{ background: "color-mix(in srgb, var(--p-accent) 12%, transparent)" }}
        />
      </div>

      <div className="site-container relative z-10">
        <nav className="mb-7 flex flex-wrap items-center gap-1.5 text-[12px] text-(--c-ink-6)">
          <Link href="/" className="transition-colors hover:text-(--c-ink)">Home</Link>
          <span className="text-(--c-ink-9)">/</span>
          <Link href="/portfolio" className="transition-colors hover:text-(--c-ink)">Portfolio</Link>
          <span className="text-(--c-ink-9)">/</span>
          <span className="text-[var(--p-accent)]">{project.name}</span>
        </nav>

        <header className="grid gap-6 border-b border-(--c-line)/[0.08] pb-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:items-end lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--p-accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--p-accent)]" aria-hidden />
              {project.category}
            </p>
            <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-family-display)] text-[2.35rem] font-extrabold leading-[0.96] tracking-[-0.04em] text-(--c-ink) sm:text-5xl lg:text-[3.7rem]">
              {project.name}
            </h1>
          </div>
          <div className="lg:border-l lg:border-[var(--p-accent)]/20 lg:pl-8">
            <p className="text-[15px] leading-relaxed text-(--c-ink-5)">
              {project.overview}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              {project.techStack.map((tag) => (
                <li key={tag} className="inline-flex items-center gap-2 text-[12.5px] font-medium text-(--c-ink-6)">
                  <span className="h-1 w-1 rounded-full bg-[var(--p-accent)]" aria-hidden />
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </header>

        {screenshots.length > 0 && (
          <div className="mt-10">
            <ProjectGallery images={screenshots} name={project.name} />
          </div>
        )}

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-10">
            <section>
              <div className="mb-3 flex items-center gap-2">
                <MaterialGlyph name="target" />
                <h2 className="text-lg font-semibold text-(--c-ink)">Problem solved</h2>
              </div>
              <p className="text-[14.5px] leading-relaxed text-(--c-ink-5)">{project.problemSolved}</p>
            </section>

            <section>
              <div className="mb-4 flex items-center gap-2">
                <MaterialGlyph name="bolt" />
                <h2 className="text-lg font-semibold text-(--c-ink)">Key features</h2>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.keyFeatures.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 rounded-xl border border-(--c-line)/[0.08] bg-(--c-surface) px-4 py-3 text-[13.5px] text-(--c-ink-4)"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--p-accent)]/10">
                      <span className="material-symbols-outlined !text-[14px] text-[var(--p-accent)]">check</span>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <div className="mb-3 flex items-center gap-2">
                <MaterialGlyph name="trending_up" />
                <h2 className="text-lg font-semibold text-(--c-ink)">Business value</h2>
              </div>
              <p className="text-[14.5px] leading-relaxed text-(--c-ink-5)">{project.businessValue}</p>
            </section>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--p-accent)]/15 bg-gradient-to-b from-[var(--p-accent)]/[0.08] to-transparent p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-(--c-ink-6)">
                  Similar project cost range
                </p>
                <p className="mt-2 font-[family-name:var(--font-family-display)] text-2xl font-bold text-[var(--p-accent)]">
                  {project.costRange}
                </p>
                <p className="mt-2 text-[12px] leading-relaxed text-(--c-ink-6)">
                  Indicative range based on comparable scope — final pricing depends on your requirements.
                </p>
              </div>

              <div className="rounded-2xl border border-(--c-line)/[0.1] bg-(--c-surface) p-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--c-ink-6)">
                  Built with
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-(--c-line)/10 bg-(--c-surface) px-2 py-0.5 font-mono text-[11px] text-(--c-ink-5)"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-(--c-line)/[0.1] bg-(--c-surface) p-6 text-center">
                <p className="text-[13.5px] font-medium text-(--c-ink)">Want something similar?</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-(--c-ink-6)">
                  Get a tailored estimate for your project in minutes.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/estimate"
                    className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--p-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--p-on-accent)] transition hover:opacity-90"
                  >
                    Get an estimate
                  </Link>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center justify-center gap-1 text-[13px] font-medium text-(--c-ink-6) transition-colors hover:text-[var(--p-accent)]"
                  >
                    <span className="material-symbols-outlined !text-[15px]">arrow_back</span>
                    All projects
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

function MaterialGlyph({ name }: { name: string }) {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--p-accent)]/10 ring-1 ring-[var(--p-accent)]/15">
      <span className="material-symbols-outlined !text-[16px] text-[var(--p-accent)]">{name}</span>
    </span>
  );
}
