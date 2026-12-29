import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Trophy } from "lucide-react";
import Link from "next/link";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill, PlaceholderNotice } from "@/components/ui/Primitives";
import { contentRepo } from "@/lib/content";

export const metadata: Metadata = {
  title: "CTF Competition History",
  description: "Honest log of CTF participations, skills explored, and verified competition results.",
};

export default async function CompetitionsPage() {
  const competitions = await contentRepo.getCompetitions();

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
          <Pill tone="blue">
            <Trophy className="h-3 w-3" /> Mission Log
          </Pill>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            CTF Competition History
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Tracks individual and team participations honestly. Rankings are displayed only when
            verified and supplied by R4T3DJ — never guessed or fabricated.
          </p>
        </header>

        <div className="my-7">
          <PlaceholderNotice message="Template entries only — no rankings, solve counts, or real competition claims have been invented." />
        </div>

        <div className="space-y-5">
          {competitions.map((comp) => (
            <article key={comp.id} className="surface-panel rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="blue">{comp.mode === "team" ? "Team" : "Individual"}</Pill>
                  <Pill tone="placeholder">Template</Pill>
                </div>
                <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                  {comp.dateLabel}
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">
                {comp.name}
              </h2>

              <dl className="mt-4 grid gap-4 border-y border-[var(--border-hairline)] py-4 text-xs sm:grid-cols-3">
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    Team
                  </dt>
                  <dd className="mt-1 text-[var(--text-primary)]">
                    {comp.teamName ?? "Solo participation"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    Verified Ranking
                  </dt>
                  <dd className="mt-1 text-[var(--text-secondary)]">
                    {comp.verifiedRanking ?? "Not yet published"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    Solved Summary
                  </dt>
                  <dd className="mt-1 text-[var(--text-secondary)]">{comp.solvedSummary}</dd>
                </div>
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {comp.lessonsLearned}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {comp.skillsExplored.map((s) => (
                    <span
                      key={s}
                      className="font-mono-tech rounded-md border border-[var(--border-hairline)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {comp.officialUrl ? (
                  <a
                    href={comp.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[var(--accent-ice)] hover:underline"
                  >
                    Official link <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </ZoneShell>
  );
}
