import { Sparkles } from "lucide-react";
import type { CharacterOutfit } from "@/types/content";

interface CharacterSlotProps {
  pose: string;
  outfit: CharacterOutfit;
  aspect?: "portrait" | "hero" | "square" | "wide";
  note?: string;
  className?: string;
}

const OUTFIT_LABELS: Record<CharacterOutfit, string> = {
  cybersecurity: "Cybersecurity · Oversized Black Hoodie",
  academic: "Academic · Dark Tailored Shirt & Tie",
  casual: "Casual · Downtown Streetwear Layers",
};

const ASPECT_MAP = {
  hero: "aspect-[4/5] max-h-[540px]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  wide: "min-h-[260px] aspect-[4/3]",
};

/**
 * Compositional character placeholder for Phase 2.
 * Reserves exact framing, lighting direction, ground contact shadow,
 * and art-direction metadata so Phase 4's consistent semi-3D anime character
 * drops in naturally without shifting layouts.
 */
export function CharacterSlot({
  pose,
  outfit,
  aspect = "portrait",
  note,
  className = "",
}: CharacterSlotProps) {
  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[linear-gradient(165deg,rgba(14,27,54,0.68)_0%,rgba(6,12,26,0.92)_62%,rgba(22,14,42,0.55)_100%)] ${ASPECT_MAP[aspect]} ${className}`}
      role="img"
      aria-label={`Phase 4 character artwork slot: ${pose} (${OUTFIT_LABELS[outfit]})`}
    >
      {/* Environmental rim light matching Ratyverse scene direction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-0 h-56 w-56 rounded-full opacity-55 blur-3xl transition-opacity duration-500 group-hover:opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(47,124,246,0.38) 0%, rgba(73,48,110,0.22) 55%, transparent 78%)",
        }}
      />

      {/* Minimal abstract silhouette framing — strictly NO inconsistent face/AI stand-in */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 400"
        className="absolute inset-0 h-full w-full opacity-40"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="char-sil-grad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#9ec5ff" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#2f7cf6" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#060c1a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Subtle orbital halo behind shoulder line */}
        <ellipse
          cx="160"
          cy="148"
          rx="116"
          ry="28"
          transform="rotate(-12 160 148)"
          fill="none"
          stroke="rgba(158,197,255,0.22)"
          strokeWidth="0.9"
          strokeDasharray="4 8"
        />
        {/* Abstract head + shoulder contour */}
        <circle cx="160" cy="144" r="42" fill="url(#char-sil-grad)" stroke="rgba(158,197,255,0.28)" strokeWidth="1" />
        {/* Signature rounded-rectangle glasses outline cue */}
        <rect x="135" y="138" width="20" height="13" rx="4" fill="none" stroke="rgba(205,225,255,0.35)" strokeWidth="1" />
        <rect x="165" y="138" width="20" height="13" rx="4" fill="none" stroke="rgba(205,225,255,0.35)" strokeWidth="1" />
        <line x1="155" y1="144" x2="165" y2="144" stroke="rgba(205,225,255,0.35)" strokeWidth="1" />
        {/* Minimal shoulders */}
        <path
          d="M72 340 C82 248, 114 210, 160 210 C206 210, 238 248, 248 340"
          fill="url(#char-sil-grad)"
          stroke="rgba(158,197,255,0.2)"
          strokeWidth="1"
        />
        {/* Ground contact shadow */}
        <ellipse cx="160" cy="368" rx="92" ry="12" fill="rgba(2,4,9,0.75)" />
      </svg>

      {/* Delicate corner registration marks */}
      <span aria-hidden="true" className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[var(--border-active)] opacity-60" />
      <span aria-hidden="true" className="absolute top-3 right-3 h-3 w-3 border-t border-r border-[var(--border-active)] opacity-60" />
      <span aria-hidden="true" className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[var(--border-active)] opacity-60" />
      <span aria-hidden="true" className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[var(--border-active)] opacity-60" />

      {/* Top badge */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-4">
        <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[rgba(6,12,26,0.78)] px-2.5 py-1 text-[10px] tracking-[0.08em] text-[var(--accent-ice)] uppercase backdrop-blur-sm">
          <Sparkles className="h-3 w-3 text-[var(--accent-electric-bright)]" />
          Phase 4 Asset Slot
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
          R4T3DJ
        </span>
      </div>

      {/* Bottom art-direction metadata */}
      <div className="relative z-10 p-4 pt-12">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(5,10,22,0.82)] p-3.5 backdrop-blur-md">
          <p className="font-display text-sm font-medium leading-snug text-[var(--text-primary)]">
            {pose}
          </p>
          <p className="mt-1 font-mono-tech text-[11px] text-[var(--accent-ice)]">
            {OUTFIT_LABELS[outfit]}
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {note ??
              "Spec: dark chocolate-brown layered hair · light-brown eyes · soft-square black glasses · cream headphones · no facial marks."}
          </p>
        </div>
      </div>
    </div>
  );
}
