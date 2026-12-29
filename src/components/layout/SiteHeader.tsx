"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchPalette } from "@/components/layout/SearchPalette";
import { CONTACT_NAV, EXPLORE_NAV, PRIMARY_NAV } from "@/lib/constants";
import type { SearchDocument } from "@/types/content";

export function SiteHeader({ searchDocs }: { searchDocs: SearchDocument[] }) {
  const pathname = usePathname();
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isExploreActive = EXPLORE_NAV.some((item) => pathname.startsWith(item.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setExploreOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setExploreOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent-electric)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--border-hairline)] bg-[rgba(5,10,22,0.84)] backdrop-blur-xl"
            : "border-b border-transparent bg-[rgba(5,10,22,0.34)] backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Brand identity: R4T3DJ primary, Ratyverse subtitle */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 focus-visible:outline-offset-4"
            aria-label="R4T3DJ — The Ratyverse Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[linear-gradient(145deg,rgba(47,124,246,0.22),rgba(10,18,38,0.92))] transition group-hover:border-[var(--border-electric)]">
              <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
                <ellipse
                  cx="14"
                  cy="14"
                  rx="11.5"
                  ry="4.2"
                  transform="rotate(-24 14 14)"
                  stroke="#9ec5ff"
                  strokeWidth="1.2"
                />
                <circle cx="14" cy="14" r="4.6" fill="#2f7cf6" fillOpacity="0.88" />
                <circle cx="12.5" cy="12.5" r="1.4" fill="#e8eef7" />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-semibold tracking-[0.06em] text-[var(--text-primary)]">
                R4T3DJ
              </span>
              <span className="mt-1 font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Ratyverse
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — Exact Approved Structure */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-lg px-3 py-2 text-[13.5px] font-medium transition ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[rgba(158,197,255,0.06)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-active-orbit"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-3 bottom-1 left-3 h-[2px] rounded-full bg-[var(--accent-electric-bright)]"
                    />
                  ) : null}
                </Link>
              );
            })}

            {/* Explore Dropdown: Research, Journal, Community */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setExploreOpen((v) => !v)}
                aria-expanded={exploreOpen}
                aria-haspopup="menu"
                className={`relative inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-medium transition ${
                  isExploreActive || exploreOpen
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[rgba(158,197,255,0.06)] hover:text-[var(--text-primary)]"
                }`}
              >
                Explore
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    exploreOpen ? "rotate-180 text-[var(--accent-ice)]" : ""
                  }`}
                />
                {isExploreActive ? (
                  <motion.span
                    layoutId="nav-active-orbit"
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-3 bottom-1 left-3 h-[2px] rounded-full bg-[var(--accent-electric-bright)]"
                  />
                ) : null}
              </button>

              <AnimatePresence>
                {exploreOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    role="menu"
                    className="absolute top-[calc(100%+10px)] right-0 w-72 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#081226]/95 p-2 shadow-[var(--shadow-panel)] backdrop-blur-xl"
                  >
                    {EXPLORE_NAV.map((item) => {
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          className={`block rounded-xl px-3.5 py-2.5 transition ${
                            active
                              ? "bg-[rgba(47,124,246,0.16)] text-[var(--text-primary)]"
                              : "hover:bg-[rgba(158,197,255,0.07)]"
                          }`}
                        >
                          <p className="text-sm font-medium text-[var(--text-primary)]">
                            {item.label}
                          </p>
                          {item.description ? (
                            <p className="mt-0.5 text-xs leading-snug text-[var(--text-muted)]">
                              {item.description}
                            </p>
                          ) : null}
                        </Link>
                      );
                    })}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right controls: Quick search + Contact pill + mobile trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Ratyverse (Ctrl+K)"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[rgba(10,19,38,0.65)] px-2.5 text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)] sm:px-3"
            >
              <Search className="h-3.5 w-3.5 text-[var(--accent-ice)]" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-[var(--border-hairline)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)] xl:inline">
                Ctrl K
              </kbd>
            </button>

            <Link
              href={CONTACT_NAV.href}
              className={`hidden h-9 items-center rounded-lg border px-3.5 text-[13px] font-medium transition sm:inline-flex ${
                isActive(CONTACT_NAV.href)
                  ? "border-[var(--accent-electric)] bg-[var(--accent-electric)] text-white"
                  : "border-[var(--border-electric)] bg-[rgba(47,124,246,0.14)] text-[var(--accent-ice-soft)] hover:bg-[rgba(47,124,246,0.24)]"
              }`}
            >
              {CONTACT_NAV.label}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[rgba(10,19,38,0.65)] text-[var(--text-primary)] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Menu — Keeps Archive, Projects, Contact 1 tap away */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[var(--border-hairline)] bg-[#060d1e]/98 backdrop-blur-xl lg:hidden"
            >
              <div className="mx-auto max-w-[1240px] space-y-5 px-5 py-6">
                {/* Fast recruiter strip */}
                <div className="grid grid-cols-3 gap-2">
                  <Link
                    href="/archive"
                    className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(47,124,246,0.1)] px-2.5 py-2.5 text-center text-xs font-medium text-[var(--accent-ice-soft)]"
                  >
                    Cyber Archive
                  </Link>
                  <Link
                    href="/projects"
                    className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(12,23,46,0.7)] px-2.5 py-2.5 text-center text-xs font-medium text-[var(--text-primary)]"
                  >
                    Projects
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-xl border border-[var(--border-electric)] bg-[rgba(47,124,246,0.16)] px-2.5 py-2.5 text-center text-xs font-medium text-[var(--accent-ice-soft)]"
                  >
                    Contact
                  </Link>
                </div>

                <div className="grid gap-1">
                  {PRIMARY_NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-xl px-3.5 py-2.5 text-[15px] font-medium ${
                        isActive(item.href)
                          ? "bg-[rgba(47,124,246,0.14)] text-[var(--accent-ice-soft)]"
                          : "text-[var(--text-secondary)] hover:bg-[rgba(158,197,255,0.06)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="border-t border-[var(--border-hairline)] pt-4">
                  <p className="px-3.5 font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Explore
                  </p>
                  <div className="mt-2 grid gap-1">
                    {EXPLORE_NAV.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`rounded-xl px-3.5 py-2.5 text-[15px] font-medium ${
                          isActive(item.href)
                            ? "bg-[rgba(47,124,246,0.14)] text-[var(--accent-ice-soft)]"
                            : "text-[var(--text-secondary)] hover:bg-[rgba(158,197,255,0.06)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.description ? (
                          <span className="mt-0.5 block text-xs font-normal text-[var(--text-muted)]">
                            {item.description}
                          </span>
                        ) : null}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} documents={searchDocs} />
    </>
  );
}
