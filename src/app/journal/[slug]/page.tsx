import type { Metadata } from "next";
import { ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill, PlaceholderNotice } from "@/components/ui/Primitives";
import { JOURNAL_CATEGORY_META, formatShortDate } from "@/lib/constants";
import { contentRepo } from "@/lib/content";

export async function generateStaticParams() {
  const posts = await contentRepo.getJournalPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await contentRepo.getJournalBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    contentRepo.getJournalBySlug(slug),
    contentRepo.getJournalPosts(),
  ]);
  if (!post) notFound();

  const related = allPosts.filter(
    (p) => p.slug !== post.slug && post.relatedPostSlugs.includes(p.slug),
  );

  return (
    <ZoneShell zone="journal">
      <Container narrow className="py-12 sm:py-16">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-ice)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Journal
        </Link>

        <header className="mt-6 border-b border-[var(--border-hairline)] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="blue">{JOURNAL_CATEGORY_META[post.category]}</Pill>
            {post.isPlaceholder ? <Pill tone="placeholder">Template</Pill> : null}
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              {formatShortDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--text-muted)]">
              <Clock className="h-3 w-3" /> {post.readingTimeMinutes} min read
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {post.excerpt}
          </p>
        </header>

        {post.isPlaceholder ? (
          <div className="my-6">
            <PlaceholderNotice />
          </div>
        ) : null}

        <div className="mt-8">
          <MarkdownRenderer content={post.bodyMarkdown} />
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-6">
          {post.tags.map((t) => (
            <Pill key={t} tone="muted">
              #{t}
            </Pill>
          ))}
        </div>

        {related.length > 0 ? (
          <section className="mt-12 border-t border-[var(--border-hairline)] pt-8">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Related Posts
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/journal/${r.slug}`}
                  className="surface-panel surface-panel-hover rounded-xl p-5"
                >
                  <p className="font-mono-tech text-[11px] text-[var(--accent-ice)]">
                    {JOURNAL_CATEGORY_META[r.category]}
                  </p>
                  <p className="mt-2 font-display text-base font-semibold text-[var(--text-primary)]">
                    {r.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </ZoneShell>
  );
}
