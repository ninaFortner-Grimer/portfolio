"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CryptyEasterEgg } from "@/components/character/CryptyEasterEgg";
import { CONTACT_NAV, PRIMARY_NAV } from "@/lib/constants";

/**
 * Public footer — intentionally contains zero links to /admin so visitors
 * never see administrative controls. Includes subtle Crypty Easter egg.
 */
export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-24 border-t border-[var(--border-hairline)] bg-[rgba(3,6,14,0.86)] backdrop-blur-md">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-3">
            <p className="font-display text-lg font-semibold tracking-[0.07em] text-[var(--text-primary)]">
              R4T3DJ
            </p>
            <p className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--accent-ice)] uppercase">
              The Ratyverse
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Some answers are hidden in the questions never asked.
            </p>
            <div className="pt-2">
              <CryptyEasterEgg />
            </div>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[var(--text-secondary)]">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-[var(--accent-ice)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={CONTACT_NAV.href}
              className="transition hover:text-[var(--accent-ice)]"
            >
              {CONTACT_NAV.label}
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} R4T3DJ · THE RATYVERSE</p>
          <p className="font-mono-tech text-[10.5px] text-[var(--text-dim)]">
            Built for longevity, clarity &amp; quiet curiosity.
          </p>
        </div>
      </div>
    </footer>
  );
}
