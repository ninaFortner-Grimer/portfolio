import Image from "next/image";

type ChibiMood = "curious" | "amused" | "celebrate";

const MOOD_META: Record<ChibiMood, { caption: string; badge: string }> = {
  curious: {
    caption: "Nothing here yet — still charting this sector.",
    badge: "?",
  },
  amused: {
    caption: "Some answers are hidden in the questions never asked.",
    badge: "✦",
  },
  celebrate: {
    caption: "Signal received cleanly.",
    badge: "!",
  },
};

/**
 * Miniature chibi personality micro-component.
 * Renders a crisp stylized mini-emblem of the protagonist cleanly with zero
 * failed asset requests or dev-facing labels in Public Mode.
 * Pass `src` (e.g. "/images/chibi/curious.png") once optional chibi raster
 * illustrations are added under `public/images/chibi/`.
 */
export function ChibiReaction({
  mood = "curious",
  message,
  src,
  compact = false,
}: {
  mood?: ChibiMood;
  message?: string;
  src?: string;
  compact?: boolean;
}) {
  const meta = MOOD_META[mood];

  return (
    <div
      className={`inline-flex items-center gap-3.5 ${
        compact
          ? ""
          : "rounded-2xl border border-[var(--border-hairline)] bg-[rgba(8,15,31,0.72)] px-4 py-3"
      }`}
    >
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#060c1d]">
        {src ? (
          <Image
            src={src}
            alt={`Miniature R4T3DJ chibi reaction (${mood})`}
            width={48}
            height={48}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
            <circle
              cx="24"
              cy="24"
              r="16"
              fill="#0d1832"
              stroke="rgba(166,203,255,0.38)"
              strokeWidth="1.2"
            />
            <path d="M13 22 C14 13, 34 13, 35 22 L33 19 C28 16, 20 16, 15 19 Z" fill="#2c1d18" />
            <rect x="15.5" y="22.5" width="7" height="5" rx="1.6" stroke="#c8dcff" strokeWidth="1.1" />
            <rect x="25.5" y="22.5" width="7" height="5" rx="1.6" stroke="#c8dcff" strokeWidth="1.1" />
            <line x1="22.5" y1="25" x2="25.5" y2="25" stroke="#c8dcff" strokeWidth="1.1" />
            <circle cx="19" cy="25" r="1.4" fill="#a87447" />
            <circle cx="29" cy="25" r="1.4" fill="#a87447" />
            {mood === "curious" ? (
              <path
                d="M22.5 32 Q24 31 25.5 32"
                stroke="#dce7f7"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            ) : mood === "amused" ? (
              <path
                d="M21 31.5 Q24.5 33.5 27.5 30.8"
                stroke="#dce7f7"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M21 31 Q24 34.5 27 31"
                stroke="#dce7f7"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            )}
            <text
              x="36"
              y="14"
              fill={mood === "celebrate" ? "#d48ab8" : "#a6cbff"}
              fontSize="10"
              fontFamily="monospace"
            >
              {meta.badge}
            </text>
          </svg>
        )}
      </div>
      <p className="text-left text-xs leading-relaxed text-[var(--text-secondary)]">
        {message ?? meta.caption}
      </p>
    </div>
  );
}
