import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink, Wrench } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { ZoneShell } from "@/components/layout/ZoneShell";
import {
  Container,
  DifficultyBadge,
  MediaPlaceholder,
  Pill,
  PlaceholderNotice,
} from "@/components/ui/Primitives";
import { CYBER_CATEGORY_META, formatShortDate } from "@/lib/constants";
import { contentRepo } from "@/lib/content";
import { estimateReadingTime, extractToc } from "@/lib/markdown/utils";

export async function generateStaticParams() {
  const writeups = await contentRepo.getWriteups();
  return writeups.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const writeup = await contentRepo.getWriteupBySlug(slug);
  if (!writeup) return { title: "Writeup Not Found" };
  return { title: writeup.title, description: writeup.summary };
}

export default async function WriteupDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [writeup, allWriteups] = await Promise.all([
    contentRepo.getWriteupBySlug(slug),
    contentRepo.getWriteups(),
  ]);

  if (!writeup) notFound();

  const toc = extractToc(writeup.bodyMarkdown);
  const readingMinutes = estimateReadingTime(writeup.bodyMarkdown);
  const related = allWriteups.filter(
    (w) => w.slug !== writeup.slug && writeup.relatedWriteupSlugs.includes(w.slug),
  );

  return (
    <ZoneShell zone="archive">
      <Container className="py-12 sm:py-16">
        <Link
          href="/archive"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-ice)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Cyber Archive
        </Link>

        {/* Writeup Header Ledger */}
        <header className="mt-6 border-b border-[var(--border-hairline)] pb-10">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="blue">{CYBER_CATEGORY_META[writeup.category].label}</Pill>
            <DifficultyBadge difficulty={writeup.difficulty} />
            {writeup.isPlaceholder ? <Pill tone="placeholder">Template Entry</Pill> : null}
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            {writeup.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {writeup.summary}
          </p>

          <dl className="mt-8 grid gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.7)] p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Competition
              </dt>
              <dd className="mt-1 text-sm text-[var(--text-primary)]">
                {writeup.competitionName}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Date
              </dt>
              <dd className="mt-1 font-mono-tech text-sm text-[var(--text-primary)]">
                {formatShortDate(writeup.date)}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Read Time
              </dt>
              <dd className="mt-1 font-mono-tech text-sm text-[var(--text-primary)]">
                ~{readingMinutes} min
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Tags
              </dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {writeup.tags.map((t) => (
                  <span key={t} className="font-mono-tech text-[11px] text-[var(--accent-ice)]">
                    #{t}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {writeup.isPlaceholder ? (
            <div className="mt-6">
              <PlaceholderNotice />
            </div>
          ) : null}
        </header>

        {/* Main Reading Layout with Sticky TOC Rail */}
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0">
            {/* Challenge Briefing */}
            <section className="mb-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.62)] p-5">
                <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
                  Challenge Description
                </p>
                <div className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] [&_strong]:font-semibold [&_strong]:text-[var(--text-primary)] [&_code]:rounded [&_code]:border [&_code]:border-[rgba(158,197,255,0.16)] [&_code]:bg-[rgba(158,197,255,0.09)] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono-tech [&_code]:text-[12px] [&_code]:text-[var(--accent-ice-soft)]">
                  <ReactMarkdown>{writeup.challengeDescription}</ReactMarkdown>
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.62)] p-5">
                <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
                  Objective
                </p>
                <div className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] [&_strong]:font-semibold [&_strong]:text-[var(--text-primary)] [&_code]:rounded [&_code]:border [&_code]:border-[rgba(158,197,255,0.16)] [&_code]:bg-[rgba(158,197,255,0.09)] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono-tech [&_code]:text-[12px] [&_code]:text-[var(--accent-ice-soft)]">
                  <ReactMarkdown>{writeup.objective}</ReactMarkdown>
                </div>
              </div>
            </section>

            <section className="mb-10 rounded-xl border-l-2 border-[var(--accent-electric)] bg-[rgba(47,124,246,0.06)] px-5 py-4">
              <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
                Initial Observations
              </p>
              <div className="mt-1.5 text-sm leading-relaxed text-[#c6d6ee] [&_strong]:font-semibold [&_strong]:text-[var(--text-primary)] [&_code]:rounded [&_code]:border [&_code]:border-[rgba(158,197,255,0.16)] [&_code]:bg-[rgba(158,197,255,0.09)] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono-tech [&_code]:text-[12px] [&_code]:text-[var(--accent-ice-soft)]">
                <ReactMarkdown>{writeup.initialObservations}</ReactMarkdown>
              </div>
            </section>

            {/* Full Markdown + Shiki Body */}
            <MarkdownRenderer content={writeup.bodyMarkdown} />

            {/* Gallery / Screenshot Slots */}
            {writeup.gallery.length > 0 ? (
              <section className="mt-12 border-t border-[var(--border-hairline)] pt-8">
                <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Screenshots &amp; Diagrams
                </h2>
                <div className="mt-5 grid gap-6">
                  {writeup.gallery.map((asset) => (
                    <MediaPlaceholder key={asset.id} asset={asset} />
                  ))}
                </div>
              </section>
            ) : null}

            {/* Lessons Learned */}
            <section className="mt-12 border-t border-[var(--border-hairline)] pt-8">
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Lessons Learned
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {writeup.lessonsLearned.map((lesson) => (
                  <li key={lesson} className="flex gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-electric-bright)]" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* References */}
            {writeup.references.length > 0 ? (
              <section className="mt-10 border-t border-[var(--border-hairline)] pt-8">
                <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  References
                </h2>
                <ul className="mt-4 space-y-2">
                  {writeup.references.map((ref) => (
                    <li key={ref.url}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--accent-ice)] hover:underline"
                      >
                        {ref.label}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </article>

          {/* Right Sticky Rail: TOC + Tools + Concepts */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {toc.length > 0 ? (
              <nav
                aria-label="Table of contents"
                className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(7,14,29,0.72)] p-5"
              >
                <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  On this page
                </p>
                <ul className="mt-3 space-y-2 text-xs">
                  {toc.map((item) => (
                    <li key={item.id} className={item.level === 3 ? "pl-3" : ""}>
                      <a
                        href={`#${item.id}`}
                        className="text-[var(--text-secondary)] transition hover:text-[var(--accent-ice)]"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(7,14,29,0.72)] p-5">
              <p className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                <Wrench className="h-3 w-3" /> Tools Used
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {writeup.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[rgba(4,9,20,0.65)] px-2 py-1 text-[11px] text-[var(--text-secondary)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <p className="mt-5 font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                Core Concepts
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
                {writeup.concepts.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Related Writeups */}
        {related.length > 0 ? (
          <section className="mt-16 border-t border-[var(--border-hairline)] pt-10">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Related Writeups
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/archive/writeups/${item.slug}`}
                  className="surface-panel surface-panel-hover group rounded-xl p-5"
                >
                  <div className="flex items-center gap-2">
                    <Pill>{CYBER_CATEGORY_META[item.category].shortLabel}</Pill>
                    <DifficultyBadge difficulty={item.difficulty} />
                  </div>
                  <p className="mt-3 font-display text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-ice-soft)]">
                    {item.title}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs text-[var(--accent-ice)]">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </ZoneShell>
  );
}
