"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ChibiReaction } from "@/components/character/ChibiSlot";
import { DifficultyBadge, Pill } from "@/components/ui/Primitives";
import { formatDisplayDate } from "@/lib/constants";
import type { DifficultyLevel, WriteupCategory, WriteupEntry } from "@/types/ratyverse";

export function WriteupsArchive({
  writeups,
  categories,
}: {
  writeups: WriteupEntry[];
  categories: WriteupCategory[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<DifficultyLevel | "all">("all");
  const [platform, setPlatform] = useState<string>("all");

  const platforms = useMemo(() => {
    const s = new Set<string>();
    writeups.forEach((w) => {
      if (w.platform.trim()) s.add(w.platform.trim());
    });
    return Array.from(s).sort();
  }, [writeups]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return writeups.filter((w) => {
      if (category !== "all" && w.category !== category) return false;
      if (difficulty !== "all" && w.difficulty !== difficulty) return false;
      if (platform !== "all" && w.platform !== platform) return false;
      if (q) {
        const hay =
          `${w.title} ${w.summary} ${w.platform} ${w.challengeName} ${w.category} ${w.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [writeups, query, category, difficulty, platform]);

  const hasFilters = category !== "all" || difficulty !== "all" || platform !== "all" || query.trim().length > 0;

  return (
    <div className="space-y-8">
      {/* Category pill bar */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`font-mono-tech rounded-full border px-3 py-1 text-xs transition ${
            category === "all"
              ? "border-[var(--border-electric)] bg-[rgba(52,125,246,0.18)] text-[var(--accent-ice-soft)]"
              : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-subtle)]"
          }`}
        >
          All Categories ({writeups.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setCategory(cat.slug)}
            className={`font-mono-tech rounded-full border px-3 py-1 text-xs transition ${
              category === cat.slug
                ? "border-[var(--border-electric)] bg-[rgba(52,125,246,0.18)] text-[var(--accent-ice-soft)]"
                : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-subtle)]"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Search + difficulty + platform filters */}
      <div className="grid gap-3 md:grid-cols-[1.5fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search writeups, challenges, platforms, tags..."
            aria-label="Search writeups"
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[rgba(7,13,28,0.82)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-electric)] focus:outline-none"
          />
        </div>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | "all")}
          aria-label="Filter by difficulty"
          className="rounded-xl border border-[var(--border-hairline)] bg-[#070f21] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-electric)] focus:outline-none"
        >
          <option value="all">All difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
          <option value="insane">Insane</option>
          <option value="unrated">Unrated</option>
        </select>

        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          aria-label="Filter by platform"
          className="rounded-xl border border-[var(--border-hairline)] bg-[#070f21] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-electric)] focus:outline-none"
        >
          <option value="all">All platforms</option>
          {platforms.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      {hasFilters ? (
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="font-mono-tech">Showing {filtered.length} writeup(s)</span>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
              setDifficulty("all");
              setPlatform("all");
            }}
            className="inline-flex items-center gap-1 text-[var(--accent-ice)] hover:underline"
          >
            <X className="h-3.5 w-3.5" /> Reset filters
          </button>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[rgba(7,13,28,0.58)] p-10">
          <ChibiReaction
            mood="curious"
            message={
              writeups.length === 0
                ? "The Writeups Archive is open and ready — new technical analyses and CTF walkthroughs will be published here."
                : "No writeups match your current search or filter."
            }
          />
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[rgba(6,11,24,0.72)]">
          {filtered.map((w) => (
            <Link
              key={w.id}
              href={`/writeups/${w.slug}`}
              className="group grid gap-4 p-6 transition hover:bg-[rgba(52,125,246,0.06)] md:grid-cols-[132px_1fr_auto] md:items-center"
            >
              <div className="space-y-1">
                <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {formatDisplayDate(w.publishedDate)}
                </p>
                <p className="font-mono-tech text-[11px] text-[var(--accent-ice)] uppercase">
                  {w.category}
                </p>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-ice-soft)]">
                    {w.title}
                  </h2>
                  {w.featured ? <Pill tone="pink">Featured</Pill> : null}
                </div>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  {w.summary}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {w.platform ? <span>{w.platform}</span> : null}
                  {w.challengeName ? <span>· {w.challengeName}</span> : null}
                  {w.tags.slice(0, 3).map((t) => (
                    <span key={t}>#{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 md:flex-col md:items-end">
                <DifficultyBadge difficulty={w.difficulty} />
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-ice)]">
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
