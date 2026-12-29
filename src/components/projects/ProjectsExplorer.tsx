"use client";

import { ArrowRight, ArrowUpRight, FolderKanban } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Pill } from "@/components/ui/Primitives";
import { PROJECT_DOMAIN_META } from "@/lib/constants";
import type { ProjectDomain, ProjectEntry } from "@/types/content";

export function ProjectsExplorer({ projects }: { projects: ProjectEntry[] }) {
  const [domain, setDomain] = useState<ProjectDomain | "all">("all");

  const domains = useMemo(() => {
    const set = new Set<ProjectDomain>();
    projects.forEach((p) => set.add(p.domain));
    return Array.from(set);
  }, [projects]);

  const filtered = useMemo(
    () => (domain === "all" ? projects : projects.filter((p) => p.domain === domain)),
    [projects, domain],
  );

  const heroProject = domain === "all" ? filtered.find((p) => p.layoutVariant === "hero") : undefined;
  const rest = heroProject ? filtered.filter((p) => p.id !== heroProject.id) : filtered;

  return (
    <div className="space-y-8">
      {/* Domain filters */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setDomain("all")}
          className={`font-mono-tech rounded-full border px-3 py-1 text-xs transition ${
            domain === "all"
              ? "border-[var(--border-electric)] bg-[rgba(47,124,246,0.18)] text-[var(--accent-ice-soft)]"
              : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-subtle)]"
          }`}
        >
          All Domains ({projects.length})
        </button>
        {domains.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDomain(d)}
            className={`font-mono-tech rounded-full border px-3 py-1 text-xs transition ${
              domain === d
                ? "border-[var(--border-electric)] bg-[rgba(47,124,246,0.18)] text-[var(--accent-ice-soft)]"
                : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-subtle)]"
            }`}
          >
            {PROJECT_DOMAIN_META[d]}
          </button>
        ))}
      </div>

      {/* Hero Editorial Feature Band — Varied layout */}
      {heroProject ? (
        <Link
          href={`/projects/${heroProject.slug}`}
          className="surface-panel surface-panel-hover group grid gap-8 overflow-hidden rounded-2xl p-7 sm:p-10 lg:grid-cols-[1.35fr_0.65fr]"
        >
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Pill tone="blue">
                  <FolderKanban className="h-3 w-3" />
                  {PROJECT_DOMAIN_META[heroProject.domain]}
                </Pill>
                {heroProject.isPlaceholder ? <Pill tone="placeholder">Template</Pill> : null}
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {heroProject.dateRange}
                </span>
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] transition group-hover:text-[var(--accent-ice-soft)] sm:text-3xl">
                {heroProject.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {heroProject.summary}
              </p>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
              <div className="flex flex-wrap gap-2">
                {heroProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[rgba(4,9,20,0.6)] px-2.5 py-1 text-[11px] text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ice)]">
                Open Dossier <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[linear-gradient(155deg,rgba(14,28,58,0.65),rgba(4,9,20,0.9))] p-5">
            <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
              Objectives Preview
            </p>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {heroProject.objectives.map((obj) => (
                <li key={obj} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-electric-bright)]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono-tech text-[10px] text-[var(--text-muted)] uppercase">
              Status: {heroProject.projectStatus}
            </p>
          </div>
        </Link>
      ) : null}

      {/* Remaining Projects — Varied asymmetric rows */}
      <div className="grid gap-6 md:grid-cols-2">
        {rest.map((project, idx) => (
          <Link
            key={project.id}
            href={`/projects/${project.slug}`}
            className={`surface-panel surface-panel-hover group flex flex-col justify-between rounded-2xl p-7 ${
              idx === 0 && domain === "all" ? "md:col-span-2 lg:flex-row lg:items-center lg:gap-10" : ""
            }`}
          >
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Pill tone={project.isPlaceholder ? "placeholder" : "blue"}>
                  {PROJECT_DOMAIN_META[project.domain]}
                </Pill>
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {project.dateRange}
                </span>
                {project.isPlaceholder ? <Pill tone="muted">Placeholder</Pill> : null}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition group-hover:text-[var(--accent-ice-soft)]">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 lg:mt-0 lg:min-w-[260px] lg:flex-col lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="flex flex-wrap gap-1.5 lg:justify-end">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded border border-[var(--border-hairline)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-ice)]">
                Case Study <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
