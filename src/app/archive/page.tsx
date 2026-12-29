import type { Metadata } from "next";
import { Shield } from "lucide-react";
import { ArchiveExplorer } from "@/components/archive/ArchiveExplorer";
import { CharacterSlot } from "@/components/character/CharacterSlot";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill, PlaceholderNotice } from "@/components/ui/Primitives";
import { contentRepo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cyber Archive",
  description:
    "Investigative cybersecurity library — CTF writeups, web security investigations, cryptography & PQC notes, networking traces, and competition history.",
};

export default async function CyberArchivePage() {
  const [writeups, investigations, competitions] = await Promise.all([
    contentRepo.getWriteups(),
    contentRepo.getInvestigations(),
    contentRepo.getCompetitions(),
  ]);

  return (
    <ZoneShell zone="archive">
      <Container className="py-14 sm:py-20">
        <div className="grid items-center gap-10 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <Pill tone="blue">
              <Shield className="h-3 w-3" />
              Zone · The Investigative Library
            </Pill>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
              Cyber Archive
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.72] text-[var(--text-secondary)]">
              A structured digital knowledge space for CTF writeups, web security audits,
              cryptography &amp; post-quantum experiments, networking traces, Linux internals, and
              shorter technical investigations.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono-tech text-xs text-[var(--text-muted)]">
              <span>Priority: <strong className="text-[var(--accent-ice)]">Web Security</strong></span>
              <span>Writeups: {writeups.length} template</span>
              <span>Investigations: {investigations.length} template</span>
              <span>Competitions: {competitions.length} slot</span>
            </div>
          </div>

          <div className="hidden lg:block lg:ml-auto lg:w-[290px]">
            <CharacterSlot
              pose="Focused at laptop investigating logs & traces"
              outfit="cybersecurity"
              aspect="wide"
              note="Subtle desk lamp / screen blue reflection against midnight library tones. Optional Crypty micro-detail reserved for Phase 4 scene art only."
            />
          </div>
        </div>

        <div className="my-8">
          <PlaceholderNotice message="All entries currently inside the Cyber Archive are synthetic technical templates illustrating Markdown formatting, Shiki syntax highlighting, filtering, and reader layouts. Real writeups will be authored and published via Sanity CMS in Phase 5." />
        </div>

        <ArchiveExplorer
          writeups={writeups}
          investigations={investigations}
          competitions={competitions}
        />
      </Container>
    </ZoneShell>
  );
}
