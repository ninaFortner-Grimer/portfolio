import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { JournalExplorer } from "@/components/journal/JournalExplorer";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill, PlaceholderNotice } from "@/components/ui/Primitives";
import { contentRepo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal",
  description: "Technical writing, cybersecurity notes, CTF reflections, dev logs, and CS concepts.",
};

export default async function JournalPage() {
  const posts = await contentRepo.getJournalPosts();

  return (
    <ZoneShell zone="journal">
      <Container narrow className="py-14 sm:py-20">
        <header className="border-b border-[var(--border-hairline)] pb-10">
          <Pill tone="blue">
            <BookOpen className="h-3 w-3" />
            Zone · Signal Log
          </Pill>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            Journal
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.72] text-[var(--text-secondary)]">
            Learning notes, technical explanations, CTF reflections, project dev logs, and
            occasional personal essays — supporting draft &amp; published states via CMS.
          </p>
        </header>

        <div className="my-8">
          <PlaceholderNotice message="Sample template posts shown (note: draft entries are automatically filtered out from public listings)." />
        </div>

        <JournalExplorer posts={posts} />
      </Container>
    </ZoneShell>
  );
}
