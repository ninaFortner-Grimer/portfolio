import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, GitBranch } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { ZoneShell } from "@/components/layout/ZoneShell";
import {
  Container,
  MediaPlaceholder,
  Pill,
  PlaceholderNotice,
} from "@/components/ui/Primitives";
import { PROJECT_DOMAIN_META } from "@/lib/constants";
import { contentRepo } from "@/lib/content";

export async function generateStaticParams() {
  const projects = await contentRepo.getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await contentRepo.getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await contentRepo.getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <ZoneShell zone="projects">
      <Container narrow className="py-12 sm:py-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-ice)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Projects
        </Link>

        <header className="mt-6 border-b border-[var(--border-hairline)] pb-9">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="blue">{PROJECT_DOMAIN_META[project.domain]}</Pill>
            <Pill tone="muted">{project.projectStatus}</Pill>
            {project.isPlaceholder ? <Pill tone="placeholder">Template Dossier</Pill> : null}
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.7)] px-2.5 py-1 text-xs text-[var(--accent-ice-soft)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-[var(--text-primary)] hover:border-[var(--border-electric)]"
              >
                <GitBranch className="h-3.5 w-3.5" /> GitHub Repository
              </a>
            ) : (
              <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border-hairline)] px-3 py-1.5 text-[var(--text-muted)]">
                <GitBranch className="h-3.5 w-3.5" /> Repo link pending Phase 5
              </span>
            )}
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-electric)] px-3.5 py-2 text-[var(--accent-ice-soft)]"
              >
                Live Demo <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </header>

        {project.isPlaceholder ? (
          <div className="my-7">
            <PlaceholderNotice />
          </div>
        ) : null}

        <div className="mt-8 space-y-12">
          {/* Motivation & Objectives */}
          <section className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.68)] p-6">
              <h2 className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
                Problem / Motivation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.motivation}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.68)] p-6">
              <h2 className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
                Objectives
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.objectives.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-electric-bright)]" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Architecture */}
          <section>
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              Architecture
            </h2>
            <div className="mt-3">
              <MarkdownRenderer content={project.architectureMarkdown} />
            </div>
          </section>

          {/* Implementation & Contribution */}
          <section className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.62)] p-6">
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Implementation Notes
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.implementationMarkdown}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.62)] p-6">
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Personal Contribution
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.personalContribution}
              </p>
            </div>
          </section>

          {/* Challenges, Results, Lessons */}
          <section className="grid gap-6 border-t border-[var(--border-hairline)] pt-8 md:grid-cols-3">
            <div>
              <h3 className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--accent-ice)] uppercase">
                Challenges
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.challenges.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--accent-ice)] uppercase">
                Results
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.results}
              </p>
            </div>
            <div>
              <h3 className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--accent-ice)] uppercase">
                Lessons Learned
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.lessonsLearned.map((l) => (
                  <li key={l}>• {l}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Gallery */}
          {project.gallery.length > 0 ? (
            <section className="border-t border-[var(--border-hairline)] pt-8">
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Screenshots &amp; Diagrams
              </h2>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {project.gallery.map((asset) => (
                  <MediaPlaceholder key={asset.id} asset={asset} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </Container>
    </ZoneShell>
  );
}
