import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, DifficultyBadge, Pill } from "@/components/ui/Primitives";
import { formatDisplayDate } from "@/lib/constants";
import { getPublicBundle, getPublishedWriteupBySlug } from "@/lib/content/repository";
import { extractToc } from "@/lib/markdown/utils";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const writeup = await getPublishedWriteupBySlug(slug);
  if (!writeup) return { title: "Writeup Not Found" };
  return { title: writeup.title, description: writeup.summary };
}

export default async function WriteupDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [writeup, bundle] = await Promise.all([
    getPublishedWriteupBySlug(slug),
    getPublicBundle(),
  ]);
  if (!writeup) notFound();

  const toc = extractToc(writeup.bodyMarkdown);
  const related = bundle.writeups
    .filter((w) => w.slug !== writeup.slug && w.category === writeup.category)
    .slice(0, 2);

  return (
    <ZoneShell zone="writeups">
      <Container className="py-12 sm:py-16">
        <Link
          href="/writeups"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-ice)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Writeups
        </Link>

        <header className="mt-6 border-b border-[var(--border-hairline)] pb-9">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="blue">{writeup.category.toUpperCase()}</Pill>
            <DifficultyBadge difficulty={writeup.difficulty} />
            {writeup.platform ? <Pill tone="muted">{writeup.platform}</Pill> : null}
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
            {writeup.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {writeup.summary}
          </p>

          <dl className="mt-7 grid gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[rgba(7,13,28,0.72)] p-5 sm:grid-cols-4">
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Challenge
              </dt>
              <dd className="mt-1 text-sm text-[var(--text-primary)]">
                {writeup.challengeName || "—"}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Platform
              </dt>
              <dd className="mt-1 text-sm text-[var(--text-primary)]">
                {writeup.platform || "—"}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Published
              </dt>
              <dd className="mt-1 font-mono-tech text-sm text-[var(--text-primary)]">
                {formatDisplayDate(writeup.publishedDate)}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Read Time
              </dt>
              <dd className="mt-1 font-mono-tech text-sm text-[var(--text-primary)]">
                ~{writeup.readingTimeMinutes ?? 1} min
              </dd>
            </div>
          </dl>
        </header>

        {writeup.coverImage ? (
          <div className="relative mt-8 aspect-[16/9] max-w-4xl overflow-hidden rounded-2xl border border-[var(--border-hairline)]">
            <Image
              src={writeup.coverImage}
              alt={writeup.title}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_250px]">
          <article className="min-w-0">
            <MarkdownRenderer content={writeup.bodyMarkdown} />

            {writeup.referenceLinks.length > 0 ? (
              <section className="mt-12 border-t border-[var(--border-hairline)] pt-7">
                <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  References
                </h2>
                <ul className="mt-3 space-y-2">
                  {writeup.referenceLinks.map((ref) => (
                    <li key={ref.url}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--accent-ice)] hover:underline"
                      >
                        {ref.label} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </article>

          {toc.length > 0 ? (
            <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
              <nav
                aria-label="Table of contents"
                className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(7,13,28,0.72)] p-5"
              >
                <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  On this page
                </p>
                <ul className="mt-3 space-y-2 text-xs">
                  {toc.map((item) => (
                    <li key={item.id} className={item.level === 3 ? "pl-3" : ""}>
                      <a
                        href={`#${item.id}`}
                        className="text-[var(--text-secondary)] hover:text-[var(--accent-ice)]"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          ) : null}
        </div>

        {related.length > 0 ? (
          <section className="mt-16 border-t border-[var(--border-hairline)] pt-10">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Related Writeups
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/writeups/${r.slug}`}
                  className="surface-panel surface-panel-hover rounded-xl p-5"
                >
                  <DifficultyBadge difficulty={r.difficulty} />
                  <p className="mt-3 font-display text-base font-semibold text-[var(--text-primary)]">
                    {r.title}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--accent-ice)]">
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
