"use client";

import { ArrowRight, Clock, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Pill } from "@/components/ui/Primitives";
import { JOURNAL_CATEGORY_META, formatShortDate } from "@/lib/constants";
import type { JournalCategory, JournalPost } from "@/types/content";

export function JournalExplorer({ posts }: { posts: JournalPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<JournalCategory | "all">("all");

  const categories = useMemo(() => {
    const s = new Set<JournalCategory>();
    posts.forEach((p) => s.add(p.category));
    return Array.from(s);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (q) {
        const hay = `${p.title} ${p.excerpt} ${p.tags.join(" ")} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, query, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
            All ({posts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`font-mono-tech rounded-full border px-3 py-1 text-xs transition ${
                category === cat
                  ? "border-[var(--border-electric)] bg-[rgba(47,124,246,0.18)] text-[var(--accent-ice-soft)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-subtle)]"
              }`}
            >
              {JOURNAL_CATEGORY_META[cat]}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter posts..."
            aria-label="Filter journal posts"
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[rgba(7,14,29,0.78)] py-2 pr-3 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-electric)] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] p-12 text-center text-sm text-[var(--text-muted)]">
          No journal entries match your filter.
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {filtered.map((post) => (
            <Link
              key={post.id}
              href={`/journal/${post.slug}`}
              className="group grid gap-3 py-7 transition hover:bg-[rgba(47,124,246,0.04)] sm:grid-cols-[140px_1fr] sm:px-3"
            >
              <div className="space-y-1.5">
                <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                  {formatShortDate(post.publishedAt)}
                </p>
                <p className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--text-dim)]">
                  <Clock className="h-3 w-3" /> {post.readingTimeMinutes} min read
                </p>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="blue">{JOURNAL_CATEGORY_META[post.category]}</Pill>
                  {post.isPlaceholder ? <Pill tone="placeholder">Template</Pill> : null}
                </div>
                <h2 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)] transition group-hover:text-[var(--accent-ice-soft)]">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  {post.excerpt}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((t) => (
                      <span key={t} className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        #{t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-ice)]">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
