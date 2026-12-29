"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { DIFFICULTY_META } from "@/lib/constants";
import type { DifficultyLevel } from "@/types/ratyverse";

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
      className={`mx-auto w-full px-5 sm:px-8 ${narrow ? "max-w-[880px]" : "max-w-[1240px]"} ${className}`}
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
        <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--accent-ice)] uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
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
  tone?: "default" | "blue" | "violet" | "pink" | "muted";
  className?: string;
}) {
  const toneClasses = {
    default: "border-[var(--border-hairline)] bg-[rgba(10,19,38,0.68)] text-[var(--text-secondary)]",
    blue: "border-[rgba(52,125,246,0.38)] bg-[rgba(52,125,246,0.12)] text-[var(--accent-ice-soft)]",
    violet: "border-[rgba(123,92,245,0.4)] bg-[rgba(123,92,245,0.14)] text-[var(--accent-violet-soft)]",
    pink: "border-[rgba(212,138,184,0.36)] bg-[var(--accent-pink-soft)] text-[#efd0e3]",
    muted: "border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)]",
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
