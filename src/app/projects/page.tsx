import type { Metadata } from "next";
import { FolderKanban } from "lucide-react";
import { ProjectsCatalog } from "@/components/projects/ProjectsCatalog";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill } from "@/components/ui/Primitives";
import { getPublicBundle } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Projects & Research",
  description: "Personal builds, cybersecurity projects, CTF tools, experiments, research, and PFE work.",
};

export const revalidate = 60;

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [bundle, sp] = await Promise.all([getPublicBundle(), searchParams]);

  return (
    <ZoneShell zone="projects">
      <Container className="py-14 sm:py-20">
        <header className="max-w-3xl border-b border-[var(--border-hairline)] pb-10">
          <Pill tone="blue">
            <FolderKanban className="h-3 w-3" />
            Projects &amp; Research
          </Pill>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            Technical Work
          </h1>
          <p className="mt-4 text-base leading-[1.72] text-[var(--text-secondary)]">
            Personal engineering projects, cybersecurity work, CTF tools, experiments, research
            explorations, and final-year projects (PFE) — curated honestly with zero filler.
          </p>
        </header>

        <div className="mt-10">
          <ProjectsCatalog projects={bundle.projects} initialCategory={sp.category} />
        </div>
      </Container>
    </ZoneShell>
  );
}
