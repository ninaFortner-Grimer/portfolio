import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, FileText, GitBranch } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill } from "@/components/ui/Primitives";
import { PROJECT_CATEGORY_META, PROJECT_LIFECYCLE_META } from "@/lib/constants";
import { getPublishedProjectBySlug } from "@/lib/content/repository";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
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
            <Pill tone="blue">{PROJECT_CATEGORY_META[project.category]}</Pill>
            <Pill tone="muted">{PROJECT_LIFECYCLE_META[project.projectStatus]}</Pill>
            {project.projectDate ? (
              <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                {project.projectDate}
              </span>
            ) : null}
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          {project.technologies.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.75)] px-2.5 py-1 text-xs text-[var(--accent-ice-soft)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-[var(--text-primary)] hover:border-[var(--border-electric)]"
              >
                <GitBranch className="h-3.5 w-3.5" /> Source Repository
              </a>
            ) : null}
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-electric)] bg-[rgba(52,125,246,0.14)] px-3.5 py-2 text-[var(--accent-ice-soft)]"
              >
                Live Demo <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {project.docsUrl ? (
              <a
                href={project.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3.5 py-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <FileText className="h-3.5 w-3.5" /> Documentation
              </a>
            ) : null}
          </div>
        </header>

        {project.coverImage ? (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--border-hairline)]">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes="(max-width: 900px) 100vw, 880px"
              className="object-cover"
            />
          </div>
        ) : null}

        {project.bodyMarkdown ? (
          <div className="mt-10">
            <MarkdownRenderer content={project.bodyMarkdown} />
          </div>
        ) : null}

        {project.galleryUrls.length > 0 ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {project.galleryUrls.map((url, idx) => (
              <div
                key={url}
                className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border-hairline)]"
              >
                <Image
                  src={url}
                  alt={`${project.title} screenshot ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 440px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}
      </Container>
    </ZoneShell>
  );
}
