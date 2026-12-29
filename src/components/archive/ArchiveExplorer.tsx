"use client";

import {
  ArrowRight,
  ArrowUpDown,
  FileCode2,
  FlaskConical,
  Search,
  Trophy,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { DifficultyBadge, Pill } from "@/components/ui/Primitives";
import { CYBER_CATEGORY_META, formatShortDate } from "@/lib/constants";
import type {
  CtfCompetition,
  CtfWriteup,
  CyberCategory,
  DifficultyLevel,
  TechnicalInvestigation,
} from "@/types/content";

type TabMode = "writeups" | "investigations";

const ORDERED_CATEGORIES: CyberCategory[] = [
  "web",
  "crypto",
  "pqc",
  "networking",
  "linux",
  "forensics",
  "osint",
  "reverse",
  "misc",
];

export function ArchiveExplorer({
  writeups,
  investigations,
  competitions,
}: {
  writeups: CtfWriteup[];
  investigations: TechnicalInvestigation[];
  competitions: CtfCompetition[];
}) {
  const [tab, setTab] = useState<TabMode>("writeups");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CyberCategory | "all">("all");
  const [difficulty, setDifficulty] = useState<DifficultyLevel | "all">("all");
  const [competition, setCompetition] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [visibleCount, setVisibleCount] = useState(4);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    const source = tab === "writeups" ? writeups : investigations;
    source.forEach((item) => item.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [tab, writeups, investigations]);

  const filteredWriteups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return writeups
      .filter((w) => {
        if (category !== "all" && w.category !== category) return false;
        if (difficulty !== "all" && w.difficulty !== difficulty) return false;
        if (competition !== "all" && w.competitionSlug !== competition) return false;
        if (selectedTag !== "all" && !w.tags.includes(selectedTag)) return false;
        if (q) {
          const hay =
            `${w.title} ${w.summary} ${w.competitionName} ${w.tags.join(" ")} ${w.tools.join(" ")} ${w.concepts.join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) =>
        sortOrder === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
      );
  }, [writeups, query, category, difficulty, competition, selectedTag, sortOrder]);

  const filteredInvestigations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return investigations
      .filter((inv) => {
        if (category !== "all" && inv.category !== category) return false;
        if (selectedTag !== "all" && !inv.tags.includes(selectedTag)) return false;
        if (q) {
          const hay =
            `${inv.title} ${inv.summary} ${inv.question} ${inv.tags.join(" ")} ${inv.tools.join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) =>
        sortOrder === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
      );
  }, [investigations, query, category, selectedTag, sortOrder]);

  const activeFiltersCount = [
    category !== "all",
    tab === "writeups" && difficulty !== "all",
    tab === "writeups" && competition !== "all",
    selectedTag !== "all",
    query.trim().length > 0,
  ].filter(Boolean).length;

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setDifficulty("all");
    setCompetition("all");
    setSelectedTag("all");
  };

  const displayedWriteups = filteredWriteups.slice(0, visibleCount);
  const displayedInvestigations = filteredInvestigations.slice(0, visibleCount);

  return (
    <div className="space-y-8">
      {/* Mode Switcher + Competition History Link */}
      <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Archive sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "writeups"}
            onClick={() => {
              setTab("writeups");
              setSelectedTag("all");
              setVisibleCount(4);
            }}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
              tab === "writeups"
                ? "border-[var(--border-electric)] bg-[rgba(47,124,246,0.16)] text-[var(--accent-ice-soft)]"
                : "border-[var(--border-hairline)] bg-[rgba(8,16,33,0.6)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <FileCode2 className="h-4 w-4" />
            CTF Writeups
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              {writeups.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === "investigations"}
            onClick={() => {
              setTab("investigations");
              setSelectedTag("all");
              setVisibleCount(4);
            }}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
              tab === "investigations"
                ? "border-[var(--border-electric)] bg-[rgba(47,124,246,0.16)] text-[var(--accent-ice-soft)]"
                : "border-[var(--border-hairline)] bg-[rgba(8,16,33,0.6)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <FlaskConical className="h-4 w-4" />
            Investigations
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              {investigations.length}
            </span>
          </button>

          <Link
            href="/archive/competitions"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.6)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-subtle)] hover:text-[var(--accent-ice-soft)]"
          >
            <Trophy className="h-4 w-4" />
            Competition History
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              {competitions.length}
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setSortOrder((s) => (s === "newest" ? "oldest" : "newest"))}
          className="font-mono-tech inline-flex items-center gap-1.5 self-start rounded-lg border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.65)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)] sm:self-auto"
        >
          <ArrowUpDown className="h-3.5 w-3.5 text-[var(--accent-ice)]" />
          Sort: {sortOrder === "newest" ? "Newest" : "Oldest"}
        </button>
      </div>

      {/* Category Filter Strip — Web Security highlighted as priority */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`font-mono-tech rounded-full border px-3 py-1 text-xs transition ${
            category === "all"
              ? "border-[var(--border-electric)] bg-[rgba(47,124,246,0.18)] text-[var(--accent-ice-soft)]"
              : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-subtle)]"
          }`}
        >
          All Categories
        </button>
        {ORDERED_CATEGORIES.map((cat) => {
          const meta = CYBER_CATEGORY_META[cat];
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition ${
                active
                  ? "border-[var(--border-electric)] bg-[rgba(47,124,246,0.18)] text-[var(--accent-ice-soft)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
              }`}
            >
              {meta.priority ? (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-electric-bright)]"
                />
              ) : null}
              {meta.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Search & Facet Controls */}
      <div className="grid gap-3 md:grid-cols-[1.5fr_auto_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${tab === "writeups" ? "writeups, tools, concepts..." : "investigations, protocols..."}`}
            aria-label="Search archive entries"
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[rgba(7,14,29,0.8)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--border-electric)] focus:outline-none"
          />
        </div>

        {tab === "writeups" ? (
          <>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | "all")}
              aria-label="Filter by difficulty"
              className="rounded-xl border border-[var(--border-hairline)] bg-[#081226] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-electric)] focus:outline-none"
            >
              <option value="all">All difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
              <option value="insane">Insane</option>
            </select>

            <select
              value={competition}
              onChange={(e) => setCompetition(e.target.value)}
              aria-label="Filter by competition"
              className="rounded-xl border border-[var(--border-hairline)] bg-[#081226] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-electric)] focus:outline-none"
            >
              <option value="all">All competitions</option>
              {competitions.map((comp) => (
                <option key={comp.slug} value={comp.slug}>
                  {comp.name}
                </option>
              ))}
            </select>
          </>
        ) : null}

        <select
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
          aria-label="Filter by tag"
          className="rounded-xl border border-[var(--border-hairline)] bg-[#081226] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-electric)] focus:outline-none"
        >
          <option value="all">All tags</option>
          {allTags.map((tag) => (
            <option key={tag} value={tag}>
              #{tag}
            </option>
          ))}
        </select>
      </div>

      {activeFiltersCount > 0 ? (
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="font-mono-tech">
            Showing{" "}
            {tab === "writeups" ? filteredWriteups.length : filteredInvestigations.length}{" "}
            matching {tab === "writeups" ? "writeup(s)" : "investigation(s)"}
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-[var(--accent-ice)] hover:underline"
          >
            <X className="h-3.5 w-3.5" /> Reset filters
          </button>
        </div>
      ) : null}

      {/* Ledger Listing — Deliberately NOT a monotonous card grid */}
      {tab === "writeups" ? (
        displayedWriteups.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[rgba(7,14,29,0.65)] px-6 py-16 text-center">
            <p className="font-display text-lg font-medium text-[var(--text-primary)]">
              No writeups match these filters yet.
            </p>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Some categories are open slots ready for future real writeups via Sanity CMS.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--accent-ice)] hover:bg-[rgba(47,124,246,0.12)]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[rgba(6,12,26,0.72)]">
            {displayedWriteups.map((item) => (
              <Link
                key={item.id}
                href={`/archive/writeups/${item.slug}`}
                className="group grid gap-4 p-6 transition hover:bg-[rgba(47,124,246,0.06)] md:grid-cols-[128px_1fr_auto] md:items-center"
              >
                <div className="space-y-1">
                  <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {formatShortDate(item.date)}
                  </p>
                  <p className="font-mono-tech text-[11px] text-[var(--accent-ice)]">
                    {CYBER_CATEGORY_META[item.category].shortLabel}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] transition group-hover:text-[var(--accent-ice-soft)]">
                      {item.title}
                    </h3>
                    {item.isPlaceholder ? <Pill tone="placeholder">Template</Pill> : null}
                  </div>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
                    <span className="font-mono-tech">{item.competitionName}</span>
                    <span>·</span>
                    {item.tags.slice(0, 3).map((t) => (
                      <span key={t} className="font-mono-tech">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 md:flex-col md:items-end">
                  <DifficultyBadge difficulty={item.difficulty} />
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-ice)] transition group-hover:translate-x-0.5">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )
      ) : displayedInvestigations.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[rgba(7,14,29,0.65)] px-6 py-16 text-center">
          <p className="font-display text-lg font-medium text-[var(--text-primary)]">
            No investigations match these filters.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[rgba(6,12,26,0.72)]">
          {displayedInvestigations.map((item) => (
            <Link
              key={item.id}
              href={`/archive/investigations/${item.slug}`}
              className="group grid gap-4 p-6 transition hover:bg-[rgba(47,124,246,0.06)] md:grid-cols-[128px_1fr_auto] md:items-center"
            >
              <div className="space-y-1">
                <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {formatShortDate(item.date)}
                </p>
                <p className="font-mono-tech text-[11px] text-[var(--accent-ice)]">
                  {CYBER_CATEGORY_META[item.category].shortLabel}
                </p>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] transition group-hover:text-[var(--accent-ice-soft)]">
                    {item.title}
                  </h3>
                  <Pill tone="placeholder">Template</Pill>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-ice)]">
                Inspect <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* Progressive loading */}
      {tab === "writeups" && filteredWriteups.length > visibleCount ? (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 4)}
            className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(10,19,38,0.7)] px-5 py-2.5 text-sm font-medium text-[var(--accent-ice-soft)] transition hover:border-[var(--border-electric)] hover:bg-[rgba(47,124,246,0.14)]"
          >
            Load more writeups ({filteredWriteups.length - visibleCount} remaining)
          </button>
        </div>
      ) : null}
    </div>
  );
}
