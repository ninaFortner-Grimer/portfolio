import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill, PlaceholderNotice } from "@/components/ui/Primitives";
import { CYBER_CATEGORY_META, formatShortDate } from "@/lib/constants";
import { contentRepo } from "@/lib/content";

export async function generateStaticParams() {
  const items = await contentRepo.getInvestigations();
  return items.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const inv = await contentRepo.getInvestigationBySlug(slug);
  if (!inv) return { title: "Investigation Not Found" };
  return { title: inv.title, description: inv.summary };
}

export default async function InvestigationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const inv = await contentRepo.getInvestigationBySlug(slug);
  if (!inv) notFound();

  return (
    <ZoneShell zone="archive">
      <Container narrow className="py-12 sm:py-16">
        <Link
          href="/archive"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-ice)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Cyber Archive
        </Link>

        <header className="mt-6 border-b border-[var(--border-hairline)] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="blue">Investigation</Pill>
            <Pill>{CYBER_CATEGORY_META[inv.category].label}</Pill>
            <Pill tone="placeholder">Template</Pill>
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              {formatShortDate(inv.date)}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
            {inv.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {inv.summary}
          </p>
          <div className="mt-5 rounded-xl border-l-2 border-[var(--accent-electric)] bg-[rgba(47,124,246,0.06)] px-5 py-3.5">
            <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
              Guiding Question
            </p>
            <p className="mt-1 text-sm text-[#d4e0f2]">{inv.question}</p>
          </div>
        </header>

        <div className="my-6">
          <PlaceholderNotice />
        </div>

        <MarkdownRenderer content={inv.bodyMarkdown} />

        {inv.references.length > 0 ? (
          <section className="mt-12 border-t border-[var(--border-hairline)] pt-6">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              References
            </h2>
            <ul className="mt-3 space-y-2">
              {inv.references.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--accent-ice)] hover:underline"
                  >
                    {r.label}
                    <ExternalLink className="h-3.5 w-3.5" />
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
