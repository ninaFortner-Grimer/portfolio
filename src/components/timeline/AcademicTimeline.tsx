import { Check, CircleDot, Sparkles } from "lucide-react";
import type { TimelineEntry } from "@/types/ratyverse";

const STATUS_STYLE = {
  completed: {
    badge: "Completed",
    ring: "border-[rgba(88,176,179,0.55)] bg-[rgba(88,176,179,0.14)] text-[#8ee0e3]",
    node: "border-[#58b0b3] bg-[#0a1c26]",
    line: "from-[#58b0b3]/60 to-[#347df6]/60",
    icon: Check,
  },
  current: {
    badge: "Currently Studying",
    ring: "border-[rgba(52,125,246,0.55)] bg-[rgba(52,125,246,0.16)] text-[var(--accent-ice-soft)]",
    node: "border-[#5da0ff] bg-[#102652] shadow-[0_0_20px_rgba(52,125,246,0.45)]",
    line: "from-[#347df6]/55 to-[#7b5cf5]/30",
    icon: CircleDot,
  },
  future: {
    badge: "Future",
    ring: "border-[rgba(123,92,245,0.3)] bg-[rgba(123,92,245,0.08)] text-[var(--accent-violet-soft)]",
    node: "border-[rgba(166,203,255,0.28)] bg-[#070d1c]",
    line: "from-[rgba(166,203,255,0.15)] to-[rgba(166,203,255,0.06)]",
    icon: Sparkles,
  },
};

/**
 * Concise, minimal 5-year academic progression.
 * Intentionally avoids university module lists, grades, or dashboard clutter.
 */
export function AcademicTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="relative">
      {/* Desktop horizontal orbital track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[21px] right-4 left-4 hidden h-px bg-[linear-gradient(90deg,rgba(88,176,179,0.55)_0%,rgba(52,125,246,0.65)_30%,rgba(123,92,245,0.38)_65%,rgba(212,138,184,0.18)_100%)] lg:block"
      />

      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        {entries.map((entry) => {
          const style = STATUS_STYLE[entry.status];
          const Icon = style.icon;
          return (
            <li key={entry.id} className="relative flex flex-col">
              {/* Orbital marker node */}
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${style.node}`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      entry.status === "completed"
                        ? "text-[#78d2d5]"
                        : entry.status === "current"
                          ? "text-[#9ec5ff]"
                          : "text-[#9f8fe0]"
                    }`}
                  />
                </span>
                <span
                  className={`font-mono-tech rounded-full border px-2.5 py-0.5 text-[10px] tracking-[0.06em] uppercase ${style.ring}`}
                >
                  {style.badge}
                </span>
              </div>

              {/* Minimal stage info */}
              <div
                className={`flex-1 rounded-2xl border p-5 transition ${
                  entry.status === "current"
                    ? "border-[rgba(52,125,246,0.38)] bg-[linear-gradient(160deg,rgba(14,29,60,0.78),rgba(6,12,26,0.88))]"
                    : entry.status === "completed"
                      ? "border-[rgba(88,176,179,0.24)] bg-[rgba(7,14,29,0.72)]"
                      : "border-[var(--border-hairline)] bg-[rgba(6,11,24,0.52)]"
                }`}
              >
                <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {entry.label}
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{entry.cycle}</p>
                {entry.specialization ? (
                  <p className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 font-mono-tech text-[11px] text-[var(--accent-violet-soft)]">
                    Direction · {entry.specialization}
                  </p>
                ) : null}
                {entry.note ? (
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {entry.note}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
