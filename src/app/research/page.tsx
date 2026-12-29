import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { ZoneShell } from "@/components/layout/ZoneShell";
import {
  Container,
  Pill,
  PlaceholderNotice,
  Reveal,
  SectionHeading,
} from "@/components/ui/Primitives";
import { RESEARCH_MATURITY_META, formatShortDate } from "@/lib/constants";
import { contentRepo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Developing research interests in cybersecurity, cryptography, post-quantum cryptography, quantum computing, and networking.",
};

const RESEARCH_AREAS = [
  { name: "Cryptography & PQC", note: "Lattice assumptions, ML-KEM intuition, hybrid migration." },
  { name: "Quantum Computing", note: "Realistic cryptographic threat boundaries (Shor / Grover)." },
  { name: "Web & Parser Security", note: "Protocol normalization and layered trust mismatches." },
  { name: "Networking & Security", note: "Interpretable protocol telemetry & anomaly observation." },
];

export default async function ResearchPage() {
  const entries = await contentRepo.getResearchEntries();

  return (
    <ZoneShell zone="research">
      <Container className="py-14 sm:py-20">
        <header className="max-w-3xl border-b border-[var(--border-hairline)] pb-10">
          <Pill tone="purple">
            <Sparkles className="h-3 w-3" />
            Zone · Scientific Exploration Deck
          </Pill>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            Research Interests
          </h1>
          <p className="mt-4 text-base leading-[1.72] text-[var(--text-secondary)]">
            A dedicated space for questions worth investigating slowly. Every entry explicitly
            labels its maturity — separating early curiosities and reading notes from completed
            research.
          </p>
        </header>

        <div className="my-8">
          <PlaceholderNotice message="None of the entries below are presented as completed published research. They document active directions, open questions, and reading notes ready to evolve over time." />
        </div>

        {/* Core Focus Areas */}
        <section className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RESEARCH_AREAS.map((area) => (
            <div
              key={area.name}
              className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.68)] p-5"
            >
              <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                {area.name}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {area.note}
              </p>
            </div>
          ))}
        </section>

        <Reveal>
          <SectionHeading
            eyebrow="Active Index"
            title="Questions, Reading Notes & Early Explorations"
          />
        </Reveal>

        <div className="mt-8 space-y-4">
          {entries.map((entry) => (
            <Link
              key={entry.id}
              href={`/research/${entry.slug}`}
              className="surface-panel surface-panel-hover group block rounded-2xl p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="purple">{RESEARCH_MATURITY_META[entry.maturityStage].label}</Pill>
                  <Pill tone="muted">{entry.topicArea.toUpperCase()}</Pill>
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {formatShortDate(entry.date)}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)] transition group-hover:text-[var(--accent-ice-soft)]">
                {entry.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {entry.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 text-xs">
                <span className="text-[var(--text-muted)]">
                  Question: <em className="not-italic text-[#c2d2ea]">{entry.coreQuestion}</em>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--accent-ice)]">
                  Open Notes <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </ZoneShell>
  );
}
