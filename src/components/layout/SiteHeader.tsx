"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SearchPalette } from "@/components/layout/SearchPalette";
import { CONTACT_NAV, PRIMARY_NAV } from "@/lib/constants";
import type { SearchDocument } from "@/types/ratyverse";

export function SiteHeader({ searchDocs }: { searchDocs: SearchDocument[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Keep Public Mode completely clean inside /admin (admin renders its own shell chrome)
  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isAdminRoute) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isAdminRoute]);

  if (isAdminRoute) return null;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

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
            ? "border-b border-[var(--border-hairline)] bg-[rgba(4,8,18,0.86)] backdrop-blur-xl"
            : "border-b border-transparent bg-[rgba(4,8,18,0.28)] backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Brand: R4T3DJ — THE RATYVERSE */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 focus-visible:outline-offset-4"
            aria-label="R4T3DJ — THE RATYVERSE Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[linear-gradient(145deg,rgba(52,125,246,0.22),rgba(123,92,245,0.16),rgba(6,12,26,0.94))] transition group-hover:border-[var(--border-electric)]">
              <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
                <ellipse
                  cx="14"
                  cy="14"
                  rx="11.5"
                  ry="4.2"
                  transform="rotate(-24 14 14)"
                  stroke="#a6cbff"
                  strokeWidth="1.2"
                />
                <circle cx="14" cy="14" r="4.6" fill="#347df6" fillOpacity="0.9" />
                <circle cx="12.5" cy="12.5" r="1.35" fill="#eef3fb" />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-semibold tracking-[0.07em] text-[var(--text-primary)]">
                R4T3DJ
              </span>
              <span className="mt-1 font-mono-tech text-[9.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                The Ratyverse
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — clean, zero admin exposure */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-lg px-3.5 py-2 text-[13.5px] font-medium transition ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[rgba(166,203,255,0.06)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-active-orbit"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-3.5 bottom-1 left-3.5 h-[2px] rounded-full bg-[linear-gradient(90deg,#347df6,#7b5cf5)]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search THE RATYVERSE (Ctrl+K)"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[rgba(10,19,38,0.62)] px-2.5 text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)] sm:px-3"
            >
              <Search className="h-3.5 w-3.5 text-[var(--accent-ice)]" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-[var(--border-hairline)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)] lg:inline">
                Ctrl K
              </kbd>
            </button>

            <Link
              href={CONTACT_NAV.href}
              className={`hidden h-9 items-center rounded-lg border px-3.5 text-[13px] font-medium transition sm:inline-flex ${
                isActive(CONTACT_NAV.href)
                  ? "border-[var(--accent-electric)] bg-[var(--accent-electric)] text-white"
                  : "border-[var(--border-electric)] bg-[rgba(52,125,246,0.14)] text-[var(--accent-ice-soft)] hover:bg-[rgba(52,125,246,0.24)]"
              }`}
            >
              {CONTACT_NAV.label}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[rgba(10,19,38,0.62)] text-[var(--text-primary)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[var(--border-hairline)] bg-[#050a18]/98 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto max-w-[1240px] space-y-4 px-5 py-6">
                <div className="grid grid-cols-3 gap-2">
                  <Link
                    href="/writeups"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(52,125,246,0.12)] px-2.5 py-2.5 text-center text-xs font-medium text-[var(--accent-ice-soft)]"
                  >
                    Writeups
                  </Link>
                  <Link
                    href="/projects"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(10,19,38,0.75)] px-2.5 py-2.5 text-center text-xs font-medium text-[var(--text-primary)]"
                  >
                    Projects
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-[var(--border-electric)] bg-[rgba(52,125,246,0.16)] px-2.5 py-2.5 text-center text-xs font-medium text-[var(--accent-ice-soft)]"
                  >
                    Contact
                  </Link>
                </div>

                <div className="grid gap-1">
                  {PRIMARY_NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-3.5 py-2.5 text-[15px] font-medium ${
                        isActive(item.href)
                          ? "bg-[rgba(52,125,246,0.14)] text-[var(--accent-ice-soft)]"
                          : "text-[var(--text-secondary)] hover:bg-[rgba(166,203,255,0.06)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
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
