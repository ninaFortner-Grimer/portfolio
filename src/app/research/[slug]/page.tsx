import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill } from "@/components/ui/Primitives";
import { RESEARCH_MATURITY_META, formatShortDate } from "@/lib/constants";
import { contentRepo } from "@/lib/content";

export async function generateStaticParams() {
  const entries = await contentRepo.getResearchEntries();
  return entries.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await contentRepo.getResearchBySlug(slug);
  if (!entry) return { title: "Research Entry Not Found" };
  return { title: entry.title, description: entry.summary };
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await contentRepo.getResearchBySlug(slug);
  if (!entry) notFound();

  const stage = RESEARCH_MATURITY_META[entry.maturityStage];

  return (
    <ZoneShell zone="research">
      <Container narrow className="py-12 sm:py-16">
        <Link
          href="/research"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-ice)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Research
        </Link>

        <header className="mt-6 border-b border-[var(--border-hairline)] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="purple">{stage.label}</Pill>
            <Pill tone="muted">{entry.topicArea.toUpperCase()}</Pill>
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              {formatShortDate(entry.date)}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
            {entry.title}
          </h1>
          <p className="mt-2 text-xs text-[var(--text-muted)]">{stage.note}</p>
          <div className="mt-5 rounded-xl border-l-2 border-[var(--accent-purple-muted)] bg-[rgba(69,46,107,0.14)] px-5 py-4">
            <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#cbbef0] uppercase">
              Core Question
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#e0daf5]">{entry.coreQuestion}</p>
          </div>
        </header>

        <div className="mt-8">
          <MarkdownRenderer content={entry.bodyMarkdown} />
        </div>

        {entry.nextSteps.length > 0 ? (
          <section className="mt-12 border-t border-[var(--border-hairline)] pt-8">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Next Study Steps
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              {entry.nextSteps.map((step) => (
                <li key={step}>• {step}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {entry.references.length > 0 ? (
          <section className="mt-10 border-t border-[var(--border-hairline)] pt-6">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              References &amp; Papers
            </h2>
            <ul className="mt-3 space-y-2">
              {entry.references.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--accent-ice)] hover:underline"
                  >
                    {r.label} <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </ZoneShell>
  );
}
