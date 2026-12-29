import Link from "next/link";
import { EXPLORE_NAV, PRIMARY_NAV } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[var(--border-hairline)] bg-[rgba(3,6,14,0.82)] backdrop-blur-md">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-semibold tracking-[0.06em] text-[var(--text-primary)]">
              R4T3DJ
            </p>
            <p className="mt-1 font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
              The Ratyverse · Phase 2 Prototype
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Computer Science Engineering student at Université Saad Dahlab Blida 1 (USDB),
              Algeria — developing toward Cybersecurity Engineering.
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
              Placeholder content is clearly labeled across this prototype. Real entries,
              verified links, and final character artwork arrive in Phases 4 &amp; 5.
            </p>
          </div>

          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Core Sections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-[var(--accent-ice)]">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="transition hover:text-[var(--accent-ice)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Explore &amp; Archive
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              {EXPLORE_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-[var(--accent-ice)]">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/archive/competitions"
                  className="transition hover:text-[var(--accent-ice)]"
                >
                  CTF Competition History
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} R4T3DJ · Ratyverse. Built for clarity, curiosity &amp; longevity.</p>
          <p className="font-mono-tech text-[11px]">
            Sanity CMS planned for Phase 5 · Zero fabricated metrics
          </p>
        </div>
      </div>
    </footer>
  );
}
