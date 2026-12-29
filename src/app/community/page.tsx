import type { Metadata } from "next";
import { Users } from "lucide-react";
import { ZoneShell } from "@/components/layout/ZoneShell";
import {
  Container,
  MediaPlaceholder,
  Pill,
  PlaceholderNotice,
} from "@/components/ui/Primitives";
import { COMMUNITY_TYPE_META } from "@/lib/constants";
import { contentRepo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Community",
  description: "Student clubs, technical communities, workshops, events, organization, and volunteering.",
};

export default async function CommunityPage() {
  const entries = await contentRepo.getCommunityEntries();

  return (
    <ZoneShell zone="community">
      <Container className="py-14 sm:py-20">
        <header className="max-w-3xl border-b border-[var(--border-hairline)] pb-10">
          <Pill tone="blue">
            <Users className="h-3 w-3" />
            Zone · Constellation Network
          </Pill>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            Community Contributions
          </h1>
          <p className="mt-4 text-base leading-[1.72] text-[var(--text-secondary)]">
            Student clubs, workshops, technical communities, competitions, event organization,
            collaborations, and volunteering — highlighting exact roles and real contributions.
          </p>
        </header>

        <div className="my-8">
          <PlaceholderNotice message="No club names, event participations, or roles are fabricated. Each slot awaits verified details, posters, and links in Phase 5." />
        </div>

        <div className="space-y-8">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="surface-panel grid gap-7 overflow-hidden rounded-2xl p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center"
            >
              <div>
                {entry.poster ? (
                  <MediaPlaceholder asset={entry.poster} />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
                    No poster uploaded
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="blue">{COMMUNITY_TYPE_META[entry.entryType]}</Pill>
                  <Pill tone="placeholder">Placeholder Slot</Pill>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {entry.dateLabel}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                    {entry.title}
                  </h2>
                  <p className="mt-1 font-mono-tech text-xs text-[var(--accent-ice)]">
                    {entry.role}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entry.description}
                </p>

                <div className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(6,12,26,0.68)] p-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Personal Contribution
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#cad6ea]">
                    {entry.personalContribution}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </ZoneShell>
  );
}
