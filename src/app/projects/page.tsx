import type { Metadata } from "next";
import { FolderKanban } from "lucide-react";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill, PlaceholderNotice } from "@/components/ui/Primitives";
import { contentRepo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software engineering, cybersecurity, networking, and academic projects by R4T3DJ.",
};

export default async function ProjectsPage() {
  const projects = await contentRepo.getProjects();

  return (
    <ZoneShell zone="projects">
      <Container className="py-14 sm:py-20">
        <header className="max-w-3xl border-b border-[var(--border-hairline)] pb-10">
          <Pill tone="blue">
            <FolderKanban className="h-3 w-3" />
            Zone · The Workshop
          </Pill>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            Projects
          </h1>
          <p className="mt-4 text-base leading-[1.72] text-[var(--text-secondary)]">
            Software builds, cybersecurity tooling experiments, networking labs, and university
            engineering work. Each entry opens into a full technical dossier.
          </p>
        </header>

        <div className="my-8">
          <PlaceholderNotice message="Template project slots are clearly labeled. Only Ratyverse itself reflects active current work; no fake completed metrics or fabricated repositories are presented." />
        </div>

        <ProjectsExplorer projects={projects} />
      </Container>
    </ZoneShell>
  );
}
