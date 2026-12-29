"use client";

import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ChibiReaction } from "@/components/character/ChibiSlot";
import { Pill } from "@/components/ui/Primitives";
import { PROJECT_CATEGORY_META, PROJECT_LIFECYCLE_META } from "@/lib/constants";
import type { ProjectCategory, ProjectEntry } from "@/types/ratyverse";

const ORDERED_CATEGORIES: ProjectCategory[] = [
  "personal",
  "cybersecurity",
  "ctf",
  "experiment",
  "research",
  "creative",
  "pfe",
];

export function ProjectsCatalog({
  projects,
  initialCategory = "all",
}: {
  projects: ProjectEntry[];
  initialCategory?: string;
}) {
  const validInitial = ORDERED_CATEGORIES.includes(initialCategory as ProjectCategory)
    ? (initialCategory as ProjectCategory)
    : "all";
  const [category, setCategory] = useState<ProjectCategory | "all">(validInitial);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (q) {
        const hay = `${p.title} ${p.summary} ${p.technologies.join(" ")} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, category, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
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
            All ({projects.length})
          </button>
          {ORDERED_CATEGORIES.map((c) => {
            const count = projects.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`font-mono-tech rounded-full border px-3 py-1 text-xs transition ${
                  category === c
                    ? "border-[var(--border-electric)] bg-[rgba(52,125,246,0.18)] text-[var(--accent-ice-soft)]"
                    : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-subtle)]"
                }`}
              >
                {PROJECT_CATEGORY_META[c]}
                {count > 0 ? ` (${count})` : ""}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter projects..."
            aria-label="Filter projects"
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[rgba(7,13,28,0.82)] py-2 pr-3 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-electric)] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[rgba(7,13,28,0.55)] p-10">
          <ChibiReaction
            mood="curious"
            message={
              projects.length === 0
                ? "No published projects yet — new personal, cybersecurity, CTF, and research entries will appear here as they are released."
                : "No projects match this category or search query."
            }
          />
          {category !== "all" || query ? (
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
              className="mt-5 block rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--accent-ice)] hover:bg-[rgba(52,125,246,0.12)]"
            >
              Reset filters
            </button>
          ) : null}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className={`surface-panel surface-panel-hover group flex flex-col justify-between overflow-hidden rounded-2xl ${
                idx === 0 && category === "all" && filtered.length >= 3
                  ? "md:col-span-2 lg:flex-row"
                  : ""
              }`}
            >
              {project.coverImage ? (
                <div
                  className={`relative overflow-hidden border-b border-[var(--border-hairline)] ${
                    idx === 0 && category === "all" && filtered.length >= 3
                      ? "aspect-[16/10] lg:w-[46%] lg:border-r lg:border-b-0"
                      : "aspect-[16/10] w-full"
                  }`}
                >
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              ) : null}

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Pill tone="blue">{PROJECT_CATEGORY_META[project.category]}</Pill>
                    <Pill tone="muted">{PROJECT_LIFECYCLE_META[project.projectStatus]}</Pill>
                    {project.featured ? <Pill tone="pink">Featured</Pill> : null}
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent-ice-soft)]">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="font-mono-tech rounded-md border border-[var(--border-hairline)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-ice)]">
                    Details {idx === 0 ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowUpRight className="h-3.5 w-3.5" />}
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
