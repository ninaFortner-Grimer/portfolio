"use client";

import { motion } from "framer-motion";
import { ImageIcon, Info } from "lucide-react";
import type { ReactNode } from "react";
import { DIFFICULTY_META } from "@/lib/constants";
import type { DifficultyLevel, MediaAssetPlaceholder } from "@/types/content";

export function Container({
  children,
  className = "",
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 ${narrow ? "max-w-[900px]" : "max-w-[1240px]"} ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className = "",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Pill({
  children,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  tone?: "default" | "blue" | "purple" | "muted" | "placeholder";
  className?: string;
}) {
  const toneClasses = {
    default: "border-[var(--border-hairline)] bg-[rgba(12,23,46,0.65)] text-[var(--text-secondary)]",
    blue: "border-[rgba(47,124,246,0.36)] bg-[rgba(47,124,246,0.12)] text-[var(--accent-ice-soft)]",
    purple: "border-[rgba(94,62,145,0.42)] bg-[rgba(69,46,107,0.22)] text-[#cabcf0]",
    muted: "border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)]",
    placeholder: "border-[rgba(140,162,196,0.26)] bg-[var(--status-placeholder-bg)] text-[var(--status-placeholder)]",
  };
  return (
    <span
      className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] tracking-[0.02em] ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: DifficultyLevel }) {
  const meta = DIFFICULTY_META[difficulty];
  return (
    <span
      className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
      style={{
        color: meta.color,
        backgroundColor: meta.bg,
        borderColor: `color-mix(in srgb, ${meta.color} 35%, transparent)`,
      }}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: meta.color }}
      />
      {meta.label}
    </span>
  );
}

export function PlaceholderNotice({ message }: { message?: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[rgba(140,162,196,0.22)] bg-[rgba(10,19,38,0.68)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ice)]" />
      <p>
        {message ??
          "Prototype placeholder data is shown here to demonstrate structure and interactions. Real verified content will be managed via Sanity CMS in Phase 5."}
      </p>
    </div>
  );
}

export function MediaPlaceholder({ asset }: { asset: MediaAssetPlaceholder }) {
  const aspectMap: Record<MediaAssetPlaceholder["aspect"], string> = {
    "16/9": "aspect-video",
    "16/10": "aspect-[16/10]",
    "4/3": "aspect-[4/3]",
    "3/4": "aspect-[3/4]",
    "1/1": "aspect-square",
  };
  return (
    <figure className="space-y-2.5">
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[var(--border-subtle)] bg-[linear-gradient(155deg,rgba(12,23,46,0.65),rgba(5,10,22,0.9))] p-6 text-center ${aspectMap[asset.aspect]}`}
        role="img"
        aria-label={asset.alt}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(47,124,246,0.35), transparent 55%)",
          }}
        />
        <ImageIcon className="relative z-10 h-6 w-6 text-[var(--accent-ice)] opacity-70" />
        <p className="relative z-10 mt-2.5 font-mono-tech text-[11px] tracking-[0.06em] text-[var(--accent-ice)] uppercase">
          {asset.kind} slot
        </p>
        <p className="relative z-10 mt-1 text-xs text-[var(--text-secondary)]">
          {asset.label}
        </p>
      </div>
      <figcaption className="text-xs text-[var(--text-muted)]">{asset.caption}</figcaption>
    </figure>
  );
}
