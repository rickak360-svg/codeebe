"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MaterialIcon } from "@/components/home/MaterialIcon";
import { useReducedMotion } from "@/components/landing/useReducedMotion";
import { useBrief } from "@/components/landing/BriefModalProvider";
import { ThemeToggle } from "./ThemeToggle";

type NavChild = { label: string; href: string; icon: string; desc: string };
type NavLink  = { label: string; href: string; children?: NavChild[] };

const navItems: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us",    href: "/about#mission", icon: "info",         desc: "Who we are & our mission"      },
      { label: "Our Process", href: "/about#process", icon: "account_tree", desc: "How we take a brief to launch" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services#capabilities", icon: "widgets", desc: "Websites, apps, chatbots & more"  },
      { label: "What you get", href: "/services#tech", icon: "redeem",  desc: "What you get at the end" },
      { label: "FAQ",          href: "/services#faq",  icon: "quiz",    desc: "Common questions answered" },
    ],
  },
  {
    label: "Packages",
    href: "/packages",
    children: [
      { label: "All Packages",     href: "/packages#plans",   icon: "inventory_2", desc: "Everything we offer, with prices" },
      { label: "Web Development", href: "/packages#plans",   icon: "language",    desc: "Websites for your business"   },
      { label: "E-Commerce",      href: "/packages#plans",   icon: "storefront",  desc: "Online stores that sell"     },
      { label: "Compare",         href: "/packages#compare", icon: "compare",     desc: "See the packages side by side" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact",   href: "/contact"   },
];

/* ── Per-industry header theming ──────────────────────────────────────────
   The floating pill stays dark on every page (works with the logo and looks
   premium even over the light clinic theme). Only the accent color, the pill's
   border tint and the top scrim adapt to the package landing page in view. */
type HeaderTheme = {
  /** solid color the top scrim fades from — matches the page background */
  scrim: string;
  accent: string;
  accentBg: string;
  accentRing: string;
  onAccent: string;
  pillBorder: string;
};

const HEADER_THEMES: Record<string, HeaderTheme> = {
  "/packages/car-rental": {
    scrim: "#070707", accent: "#FF8A00", accentBg: "rgba(255,138,0,0.16)", accentRing: "rgba(255,138,0,0.34)", onAccent: "#0a0a0a", pillBorder: "rgba(255,138,0,0.22)",
  },
  "/packages/gym": {
    scrim: "#070707", accent: "#A6FF00", accentBg: "rgba(166,255,0,0.16)", accentRing: "rgba(166,255,0,0.38)", onAccent: "#0a0a0a", pillBorder: "rgba(166,255,0,0.22)",
  },
  "/packages/clinic": {
    scrim: "#EEF3FB", accent: "#2563EB", accentBg: "rgba(37,99,235,0.16)", accentRing: "rgba(37,99,235,0.36)", onAccent: "#ffffff", pillBorder: "rgba(37,99,235,0.30)",
  },
  "/packages/barber": {
    scrim: "#0B0906", accent: "#D4AF37", accentBg: "rgba(212,175,55,0.18)", accentRing: "rgba(212,175,55,0.38)", onAccent: "#1a1206", pillBorder: "rgba(212,175,55,0.26)",
  },
  "/packages/event-management": {
    scrim: "#0A0710", accent: "#A855F7", accentBg: "rgba(168,85,247,0.18)", accentRing: "rgba(168,85,247,0.40)", onAccent: "#ffffff", pillBorder: "rgba(168,85,247,0.26)",
  },
};

function useHeaderTheme(pathname: string): HeaderTheme | null {
  return HEADER_THEMES[pathname] ?? null;
}

/* Same-page nav clicks (no hash) should return to the top, since the App
   Router treats a click to the current URL as a no-op and won't scroll. */
function scrollTopIfSamePath(href: string, pathname: string) {
  const [path, hashPart] = href.split("#");
  if (!hashPart && (path || "/") === pathname) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* ── Animated hamburger ↔ X (SVG morph, GPU only) ───────────────────────── */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <motion.line
        x1="3" y1="6" x2="19" y2="6"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"
        animate={open ? { x1: 4, y1: 4, x2: 18, y2: 18 } : { x1: 3, y1: 6, x2: 19, y2: 6 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.line
        x1="3" y1="11" x2="19" y2="11"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"
        animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        style={{ transformOrigin: "11px 11px" }}
      />
      <motion.line
        x1="3" y1="16" x2="19" y2="16"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"
        animate={open ? { x1: 4, y1: 18, x2: 18, y2: 4 } : { x1: 3, y1: 16, x2: 19, y2: 16 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* ── Desktop dropdown ────────────────────────────────────────────────────── */
function NavDropdown({
  item, active, openLabel, setOpenLabel,
}: {
  item: NavLink; active: boolean; openLabel: string | null; setOpenLabel: (v: string | null | ((p: string | null) => string | null)) => void;
}) {
  const open = openLabel === item.label;
  /* Another dropdown took over: hide this one instantly so they never overlap. */
  const switching = openLabel !== null && !open;
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasChildren = Boolean(item.children?.length);
  const reduced = useReducedMotion();
  const pathname = usePathname();

  const openMenu  = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpenLabel(item.label); };
  const closeMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenLabel((p) => (p === item.label ? null : p)), 180);
  };
  const linkClass = `header-nav-link ${active ? "header-nav-link--active" : open ? "header-nav-link--open" : ""}`;

  if (!hasChildren) {
    return (
      <li onMouseEnter={() => setOpenLabel(null)}>
        <Link
          href={item.href}
          className={linkClass}
          onClick={() => scrollTopIfSamePath(item.href, pathname)}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li className="group/nav relative" onMouseEnter={openMenu} onMouseLeave={closeMenu} data-switching={switching}>
      <Link
        href={item.href}
        className={linkClass}
        aria-expanded={open}
        onClick={() => scrollTopIfSamePath(item.href, pathname)}
      >
        <span>{item.label}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          className="inline-flex"
        >
          <MaterialIcon name="keyboard_arrow_down" className="header-nav-chevron !text-[14px]" />
        </motion.span>
      </Link>
      {open && <div className="absolute left-0 top-full h-3 w-full" />}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.22, ease: [0.4, 0, 0.6, 1] } }}
            style={{ transformOrigin: "top center", willChange: "opacity, transform" }}
            className={`absolute left-1/2 top-[calc(100%+12px)] z-50 -translate-x-1/2 group-data-[switching=true]/nav:invisible`}
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
          >
            <div className="mx-auto mb-[-1px] flex justify-center">
              <div className="h-2 w-4 overflow-hidden">
                <div className="mx-auto h-2.5 w-2.5 rotate-45 border-l border-t border-(--c-line-solid) bg-(--c-surface)" />
              </div>
            </div>
            <div className="w-[300px] overflow-hidden rounded-3xl border border-(--c-line-solid) bg-(--c-surface) p-2 shadow-[0_28px_60px_-24px_rgba(70,40,15,0.35),0_8px_20px_-12px_rgba(70,40,15,0.18)]">
              <div className="space-y-0.5">
                {item.children!.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="group flex items-center gap-3.5 rounded-2xl px-3 py-3 transition-colors hover:bg-(--c-tint)"
                    onClick={() => { setOpenLabel(null); scrollTopIfSamePath(child.href, pathname); }}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--c-tint) text-[#ff6b00] transition-colors group-hover:bg-[#ff6b00] group-hover:text-white">
                      <MaterialIcon name={child.icon} className="!text-[19px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold leading-tight text-(--c-ink)">{child.label}</span>
                      <span className="mt-1 block text-[12px] leading-snug text-(--c-ink-7)">{child.desc}</span>
                    </span>
                    <MaterialIcon name="arrow_forward" className="!text-[16px] shrink-0 -translate-x-1 text-[#ff6b00] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
              <Link
                href={item.href}
                onClick={() => { setOpenLabel(null); scrollTopIfSamePath(item.href, pathname); }}
                className="mt-1.5 flex items-center justify-between rounded-2xl bg-(--c-surface-2) px-4 py-3 text-[13px] font-semibold text-(--c-ink) transition-colors hover:bg-(--c-tint)"
              >
                <span>See everything in {item.label}</span>
                <MaterialIcon name="arrow_forward" className="!text-[16px] text-[#ff6b00]" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/* ── Mobile accordion sub-items ─────────────────────────────────────────── */
function MobileAccordionItem({
  item, active, onClose,
}: {
  item: NavLink; active: boolean; onClose: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = Boolean(item.children?.length);
  const pathname = usePathname();

  return (
    <li>
      <div className="flex items-center">
        <Link
          href={item.href}
          onClick={() => { if (!hasChildren) { scrollTopIfSamePath(item.href, pathname); onClose(); } }}
          className={`flex-1 py-4 font-[family-name:var(--font-family-display)] text-[1.35rem] tracking-tight transition-colors duration-150 ${
            active ? "text-[#ff6b00]" : "text-(--c-ink) hover:text-(--c-ink)"
          }`}
        >
          {item.label}
        </Link>
        {hasChildren && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-(--c-ink-6) transition-colors hover:bg-(--c-line)/[0.05] hover:text-(--c-ink)"
          >
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex"
            >
              <MaterialIcon name="keyboard_arrow_down" className="!text-[20px]" />
            </motion.span>
          </button>
        )}
      </div>
      <div className="h-px bg-(--c-line)/[0.08]" />
      <AnimatePresence initial={false}>
        {expanded && hasChildren && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            {item.children!.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => { scrollTopIfSamePath(child.href, pathname); onClose(); }}
                  className="group flex items-center gap-3 py-3 pl-4 text-(--c-ink-5) transition-colors hover:text-(--c-ink)"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-(--c-line)/[0.1] bg-(--c-surface-2) transition-colors group-hover:border-[#ff6b00]/30 group-hover:bg-[#ff6b00]/10">
                    <MaterialIcon name={child.icon} className="!text-[13px] transition-colors group-hover:text-[#ff6b00]" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-(--c-ink-3) group-hover:text-(--c-ink)">{child.label}</p>
                    <p className="text-[11px] text-(--c-ink-8)">{child.desc}</p>
                  </div>
                </Link>
              </li>
            ))}
            <li className="h-2" />
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

/* ── Hash helper ─────────────────────────────────────────────────────────── */
function useHash(pathname: string) {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);
  return hash;
}

/* ── Header ──────────────────────────────────────────────────────────────── */
export function Header() {
  const pathname = usePathname();
  const hash = useHash(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const { openBrief } = useBrief();
  const reduced = useReducedMotion();
  const ht = useHeaderTheme(pathname);

  const accentVars = ht
    ? ({
        "--header-accent": ht.accent,
        "--header-accent-bg": ht.accentBg,
        "--header-accent-ring": ht.accentRing,
      } as CSSProperties)
    : undefined;
  const scrimStyle: CSSProperties | undefined = ht
    ? { background: `linear-gradient(to bottom, ${ht.scrim}, ${ht.scrim} 32%, transparent)` }
    : undefined;
  const pillStyle: CSSProperties | undefined = ht ? { borderColor: ht.pillBorder } : undefined;
  const quoteStyle: CSSProperties | undefined = ht ? { background: ht.accent, color: ht.onAccent } : undefined;

  useEffect(() => { setMobileOpen(false); setOpenLabel(null); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  function isNavActive(item: NavLink): boolean {
    if (item.href === "/") return pathname === "/" && !hash;
    if (item.href === "/projects") return pathname === "/projects" || pathname.startsWith("/projects/");
    const cleanHref = item.href.split("#")[0];
    return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
  }

  return (
    <>
      {/* Top scrim — fades page content beneath the floating header */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-28 bg-gradient-to-b from-(--c-bg) from-25% via-(--c-bg)/70 via-60% to-transparent sm:h-32 lg:h-36"
        aria-hidden
      />

      {/* ── Floating pill header ── */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] bg-transparent pt-4 sm:pt-6 lg:pt-7" style={accentVars}>
        <motion.div
          className="floating-header-wrap pointer-events-auto"
          initial={reduced ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="floating-header-shell">
            <div className="floating-header-shadow" aria-hidden />
            <div className="floating-header-pill px-1.5 py-2 sm:py-2.5" style={pillStyle}>
              <div className="relative flex min-h-12 items-center px-3 sm:min-h-[3.25rem] sm:px-4 lg:grid lg:min-h-[3.65rem] lg:grid-cols-[minmax(11rem,1fr)_auto_minmax(11rem,1fr)] lg:px-5">

                {/* Hamburger — left on mobile */}
                <button
                  type="button"
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                  className="z-[60] flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--header-nav-fg)] transition-colors hover:bg-(--c-line)/[0.05] hover:text-(--c-ink) lg:hidden"
                >
                  <MenuIcon open={mobileOpen} />
                </button>

                {/* Logo: centered on mobile, left on desktop */}
                <div className="absolute left-1/2 top-1/2 flex h-10 -translate-x-1/2 -translate-y-1/2 items-center sm:h-11 lg:static lg:translate-x-0 lg:translate-y-0 lg:justify-self-start">
                  <BrandLogo variant="header" />
                </div>

                {/* Desktop nav */}
                <nav className="hidden items-center justify-center lg:flex" aria-label="Main">
                  <ul className="header-nav-rail">
                    {navItems.map((item) => (
                      <NavDropdown key={item.label} item={item} active={isNavActive(item)} openLabel={openLabel} setOpenLabel={setOpenLabel} />
                    ))}
                  </ul>
                </nav>

                {/* Desktop right */}
                <div className="hidden items-center justify-end gap-3 lg:flex">
                  <div className="hidden items-center gap-2 xl:flex" title="Currently accepting new projects">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-45" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-[12px] font-medium tracking-[-0.01em] text-(--c-ink-6)">Accepting projects</span>
                  </div>
                  <span className="hidden h-5 w-px bg-(--c-line)/12 xl:block" aria-hidden />
                  <ThemeToggle className="h-10 w-10" />
                  <button
                    type="button"
                    onClick={openBrief}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#ff6b00] px-4 text-[13px] font-semibold tracking-[-0.01em] text-[#1a0a00] shadow-[0_8px_18px_-10px_rgba(255,107,0,0.8)] transition-colors hover:bg-[#ff8533]"
                    style={quoteStyle}
                  >
                    <MaterialIcon name="edit_note" className="!text-[16px]" />
                    Get a Quote
                  </button>
                </div>

                {/* Right spacer so logo stays centered on mobile */}
                <ThemeToggle className="ml-auto lg:hidden" />
              </div>
            </div>
          </div>
        </motion.div>
      </header>

      {/* ── Mobile nav overlay — always in DOM, driven by CSS transition only ── */}
      <div
        aria-hidden={!mobileOpen}
        style={accentVars}
        className={[
          "fixed inset-0 z-[45] flex flex-col bg-(--c-bg) lg:hidden",
          "transition-[opacity,transform] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          "will-change-[opacity,transform]",
          mobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none",
        ].join(" ")}
      >
        {/* Background glows */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#ff6b00]/12 blur-[90px]" aria-hidden />
        <div className="pointer-events-none absolute bottom-10 right-0 h-56 w-56 rounded-full bg-[#ff6b00]/7 blur-[80px]" aria-hidden />

        {/* Dot-grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle, color-mix(in srgb, var(--c-line) 12%, transparent) 1px, transparent 1px)", backgroundSize: "28px 28px" }}
          aria-hidden
        />

        {/* Horizontal accent line — scales in from left */}
        <div
          className="pointer-events-none absolute left-6 right-6 top-24 h-px origin-left bg-gradient-to-r from-[#ff6b00]/40 via-[#ff6b00]/15 to-transparent transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transitionDelay: mobileOpen ? "120ms" : "0ms",
            transform: mobileOpen ? "scaleX(1)" : "scaleX(0)",
            opacity: mobileOpen ? 1 : 0,
          }}
          aria-hidden
        />

        {/* Decorative rings — scale in from top-right */}
        <div
          className="pointer-events-none absolute -right-10 top-20 h-44 w-44 rounded-full border border-(--c-line)/[0.08] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transitionDelay: mobileOpen ? "150ms" : "0ms",
            transform: mobileOpen ? "scale(1)" : "scale(0.4)",
            opacity: mobileOpen ? 1 : 0,
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-16 top-14 h-64 w-64 rounded-full border border-[#ff6b00]/[0.08] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transitionDelay: mobileOpen ? "200ms" : "0ms",
            transform: mobileOpen ? "scale(1)" : "scale(0.5)",
            opacity: mobileOpen ? 1 : 0,
          }}
          aria-hidden
        />

        {/* Large faded brand tagline — fades up */}
        <div
          className="pointer-events-none absolute bottom-36 left-0 right-0 select-none overflow-hidden transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transitionDelay: mobileOpen ? "180ms" : "0ms",
            transform: mobileOpen ? "translateY(0)" : "translateY(12px)",
            opacity: mobileOpen ? 1 : 0,
          }}
          aria-hidden
        >
          <p className="whitespace-nowrap text-center font-[family-name:var(--font-family-display)] text-[4.5rem] font-black uppercase leading-none tracking-[-0.04em] text-(--c-ink) opacity-[0.03]">
            CODEEBE
          </p>
        </div>

        {/* Scrollable content */}
        <div
          className={[
            "relative flex flex-1 flex-col overflow-y-auto px-6 pb-10 pt-28",
            "transition-[opacity,transform] duration-[350ms] delay-[60ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
          ].join(" ")}
        >
          {/* Orange accent line */}
          <div
            className={[
              "absolute left-6 top-28 w-px bg-gradient-to-b from-[#ff6b00]/50 via-[#ff6b00]/20 to-transparent",
              "transition-[transform,opacity] duration-[400ms] delay-[80ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              "origin-top",
              mobileOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0",
            ].join(" ")}
            style={{ bottom: "2.5rem" }}
            aria-hidden
          />

          {/* Nav items */}
          <ul className="ml-5 space-y-0" role="list">
            {navItems.map((item, i) => (
              <div
                key={item.href}
                className={[
                  "transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)]",
                  mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
                ].join(" ")}
                style={{
                  transitionDuration: "300ms",
                  transitionDelay: mobileOpen ? `${80 + i * 40}ms` : "0ms",
                }}
              >
                <MobileAccordionItem
                  item={item}
                  active={isNavActive(item)}
                  onClose={() => setMobileOpen(false)}
                />
              </div>
            ))}
          </ul>

          {/* Bottom CTA */}
          <div
            className={[
              "mt-auto pt-10",
              "transition-[opacity,transform] duration-[300ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            ].join(" ")}
            style={{ transitionDelay: mobileOpen ? `${80 + navItems.length * 40}ms` : "0ms" }}
          >
            <div className="mb-4 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              <span className="text-xs font-medium text-green-700 dark:text-green-400">Currently accepting new projects</span>
            </div>
            <button
              type="button"
              onClick={() => { setMobileOpen(false); openBrief(); }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ff6b00] py-4 text-[15px] font-semibold text-[#1a0a00] shadow-[0_12px_40px_-10px_rgba(255,107,0,0.5)] transition-colors hover:bg-[#ff8533]"
            >
              <MaterialIcon name="edit_note" className="!text-[18px]" />
              Get a Quote
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
