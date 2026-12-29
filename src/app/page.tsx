import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  GraduationCap,
  Lock,
  Network,
  Shield,
  Users,
} from "lucide-react";
import Link from "next/link";
import { CelestialScene } from "@/components/atmosphere/CelestialScene";
import { CharacterSlot } from "@/components/character/CharacterSlot";
import { ZoneShell } from "@/components/layout/ZoneShell";
import {
  Container,
  DifficultyBadge,
  Pill,
  PlaceholderNotice,
  Reveal,
  SectionHeading,
} from "@/components/ui/Primitives";
import {
  COMMUNITY_TYPE_META,
  CYBER_CATEGORY_META,
  LEARNING_STAGE_META,
  PROJECT_DOMAIN_META,
  RESEARCH_MATURITY_META,
  formatShortDate,
} from "@/lib/constants";
import { contentRepo } from "@/lib/content";

export default async function HomePage() {
  const [
    profile,
    academic,
    writeups,
    projects,
    community,
    skills,
    research,
    contactLinks,
  ] = await Promise.all([
    contentRepo.getSiteProfile(),
    contentRepo.getAcademicProfile(),
    contentRepo.getWriteups(),
    contentRepo.getProjects(),
    contentRepo.getCommunityEntries(),
    contentRepo.getSkillCategories(),
    contentRepo.getResearchEntries(),
    contentRepo.getContactLinks(),
  ]);

  const featuredWriteups = writeups.filter((w) => w.featured).slice(0, 3);
  const leadWriteup = featuredWriteups[0];
  const secondaryWriteups = featuredWriteups.slice(1);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);
  const featuredCommunity = community.filter((c) => c.featured).slice(0, 2);
  const primaryContact = contactLinks.filter((c) => c.isPrimary);

  return (
    <ZoneShell zone="entrance">
      {/* === 1. CONCISE CINEMATIC HERO === */}
      <section className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        <CelestialScene variant="hero" />

        <Container className="relative z-10 py-14 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Pill tone="blue">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-electric-bright)] animate-subtle-pulse" />
                  {profile.universeName}
                </Pill>
                <Pill tone="muted">{profile.locationLabel}</Pill>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-[62px] lg:leading-[1.04]">
                R4T3DJ
                <span className="mt-2 block text-[0.44em] font-medium tracking-[-0.015em] text-[var(--accent-ice)]">
                  Computer Science Engineering &amp; Cybersecurity Direction
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-[15.5px] leading-[1.7] text-[var(--text-secondary)] sm:text-[16.5px]">
                {profile.shortIntro}
              </p>

              {/* Immediate recruiter & technical actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/archive"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent-electric)] bg-[var(--accent-electric)] px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_28px_rgba(47,124,246,0.34)] transition hover:bg-[var(--accent-electric-bright)]"
                >
                  Enter Cyber Archive
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(10,19,38,0.72)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] backdrop-blur-md transition hover:border-[var(--border-active)] hover:bg-[rgba(16,30,58,0.85)]"
                >
                  View Projects
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--accent-ice)] transition hover:bg-[rgba(158,197,255,0.08)]"
                >
                  Contact
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Compact Academic Identity Strip visible without heavy scrolling */}
              <div className="mt-9 grid gap-4 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    University
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    USDB · Blida 1
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{academic.country}</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Academic Track
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {academic.program}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">Developing student profile</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Primary Focus
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    Web Security &amp; CTF
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">Crypto, PQC &amp; Networking</p>
                </div>
              </div>
            </div>

            {/* Integrated Phase 4 Character Composition Frame */}
            <div className="mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0">
              <CharacterSlot
                pose="Calm, observant three-quarter stance — looking slightly past the viewer toward orbital lights"
                outfit="cybersecurity"
                aspect="hero"
                note="Integrated hero framing: cool electric-blue rim light from upper right, deep midnight shadow falloff, soft-square black glasses, light-brown eyes, dusty cream headphones, zero facial marks."
              />
            </div>
          </div>

          <div className="mt-10">
            <PlaceholderNotice message={profile.honestNote} />
          </div>
        </Container>
      </section>

      {/* === 2. FEATURED CYBER ARCHIVE (FLAGSHIP) === */}
      <section className="py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Flagship Library · 01"
              title="Cyber Archive"
              description="An investigative knowledge space for CTF writeups, web security audits, cryptography notes, networking traces, and technical explorations."
              action={
                <div className="flex items-center gap-3">
                  <Link
                    href="/archive/competitions"
                    className="text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-ice)]"
                  >
                    Competition History
                  </Link>
                  <Link
                    href="/archive"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--accent-ice-soft)] transition hover:border-[var(--border-electric)] hover:bg-[rgba(47,124,246,0.12)]"
                  >
                    Browse Full Archive
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              }
            />
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
            {/* Lead featured entry */}
            {leadWriteup ? (
              <Reveal delay={0.05}>
                <Link
                  href={`/archive/writeups/${leadWriteup.slug}`}
                  className="surface-panel surface-panel-hover group flex h-full flex-col justify-between rounded-2xl p-7 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Pill tone="blue">
                        <Shield className="h-3 w-3" />
                        {CYBER_CATEGORY_META[leadWriteup.category].label}
                      </Pill>
                      <DifficultyBadge difficulty={leadWriteup.difficulty} />
                      <Pill tone="placeholder">Template</Pill>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition group-hover:text-[var(--accent-ice-soft)]">
                      {leadWriteup.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {leadWriteup.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {leadWriteup.tools.slice(0, 4).map((tool) => (
                        <span
                          key={tool}
                          className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[rgba(4,9,20,0.6)] px-2 py-1 text-[11px] text-[var(--text-muted)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-muted)]">
                    <span className="font-mono-tech">{formatShortDate(leadWriteup.date)}</span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-ice)] transition group-hover:translate-x-0.5">
                      Read Writeup <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ) : null}

            {/* Companion editorial rows */}
            <div className="flex flex-col divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[rgba(6,12,26,0.66)]">
              {secondaryWriteups.map((item, idx) => (
                <Reveal key={item.id} delay={0.08 * (idx + 1)}>
                  <Link
                    href={`/archive/writeups/${item.slug}`}
                    className="group block p-6 transition hover:bg-[rgba(47,124,246,0.06)]"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Pill>{CYBER_CATEGORY_META[item.category].shortLabel}</Pill>
                      <DifficultyBadge difficulty={item.difficulty} />
                      <span className="ml-auto font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {formatShortDate(item.date)}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)] transition group-hover:text-[var(--accent-ice-soft)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                  </Link>
                </Reveal>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2 p-5 text-xs">
                <span className="text-[var(--text-muted)]">
                  Focus: Web · Crypto/PQC · Network · Linux
                </span>
                <Link
                  href="/archive"
                  className="shrink-0 font-mono-tech text-[var(--accent-ice)] hover:underline"
                >
                  Filter all →
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* === 3. FEATURED PROJECTS === */}
      <section className="border-t border-[var(--border-hairline)] py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Selected Engineering · 02"
              title="Projects"
              description="Software engineering, security tooling labs, and academic builds — each opening into a structured technical dossier."
              action={
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ice)] transition hover:text-[var(--accent-ice-soft)]"
                >
                  All projects <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.08}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="surface-panel surface-panel-hover group flex h-full flex-col justify-between rounded-2xl p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Pill tone={project.isPlaceholder ? "placeholder" : "blue"}>
                        {PROJECT_DOMAIN_META[project.domain]}
                      </Pill>
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {project.dateRange}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition group-hover:text-[var(--accent-ice-soft)]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                          <span className="mx-1.5 text-[var(--text-dim)]">·</span>
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-ice)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* === 4. COMMUNITY CONTRIBUTIONS (EARLY & PROMINENT) === */}
      <section className="border-t border-[var(--border-hairline)] py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Collaboration & Events · 03"
              title="Community Contributions"
              description="Student clubs, technical communities, workshops, organization, and volunteering — presented with clear roles and personal contribution."
              action={
                <Link
                  href="/community"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ice)] transition hover:text-[var(--accent-ice-soft)]"
                >
                  View community <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featuredCommunity.map((entry, idx) => (
              <Reveal key={entry.id} delay={idx * 0.08}>
                <div className="surface-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Pill tone="blue">
                        <Users className="h-3 w-3" />
                        {COMMUNITY_TYPE_META[entry.entryType]}
                      </Pill>
                      <Pill tone="placeholder">Placeholder Slot</Pill>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 font-mono-tech text-xs text-[var(--accent-ice)]">
                      {entry.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-muted)]">
                    <span className="font-mono-tech">{entry.dateLabel}</span>
                    <Link
                      href="/community"
                      className="text-[var(--accent-ice)] hover:underline"
                    >
                      Details →
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* === 5. SKILLS & TECHNOLOGIES (NO FAKE % BARS) === */}
      <section className="border-t border-[var(--border-hairline)] py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Technical Foundations · 04"
              title="Skills & Technologies"
              description="Organized honestly by learning stage — coursework, exploring, practicing, or applied — without arbitrary progress bars or inflated scores."
              action={
                <Link
                  href="/engineering"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ice)] transition hover:text-[var(--accent-ice-soft)]"
                >
                  Full Engineering Profile <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--border-hairline)] md:grid-cols-2">
            {skills.map((cat) => (
              <div key={cat.id} className="bg-[#071022]/90 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {cat.name}
                  </h3>
                  {cat.slug === "cybersecurity" ? (
                    <Lock className="h-4 w-4 text-[var(--accent-ice)]" />
                  ) : cat.slug === "cs-fundamentals" ? (
                    <GraduationCap className="h-4 w-4 text-[var(--accent-ice)]" />
                  ) : (
                    <Network className="h-4 w-4 text-[var(--accent-ice)]" />
                  )}
                </div>
                <ul className="mt-4 divide-y divide-[var(--border-hairline)]">
                  {cat.items.slice(0, 4).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-2.5 text-sm"
                    >
                      <span className="text-[var(--text-primary)]">{item.name}</span>
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {LEARNING_STAGE_META[item.stage].label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* === 6. RESEARCH INTERESTS + QUIET PERSONAL IDENTITY (70/30 BALANCE) === */}
      <section className="border-t border-[var(--border-hairline)] py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <Reveal>
              <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
                Developing Curiosity · 05
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
                Research Interests
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                Early questions and reading notes — clearly distinguished from completed research.
              </p>
              <div className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {research.slice(0, 3).map((entry) => (
                  <Link
                    key={entry.id}
                    href={`/research/${entry.slug}`}
                    className="group flex flex-col gap-2 py-4 transition hover:bg-[rgba(47,124,246,0.04)] sm:flex-row sm:items-center sm:justify-between sm:px-2"
                  >
                    <div>
                      <p className="font-display text-[15.5px] font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-ice-soft)]">
                        {entry.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {entry.coreQuestion}
                      </p>
                    </div>
                    <Pill tone="purple" className="shrink-0 self-start sm:self-center">
                      {RESEARCH_MATURITY_META[entry.maturityStage].label}
                    </Pill>
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium">
                <Link href="/research" className="text-[var(--accent-ice)] hover:underline">
                  Explore Research →
                </Link>
                <Link href="/journal" className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                  <BookOpen className="h-3.5 w-3.5" /> Read Journal
                </Link>
              </div>
            </Reveal>

            {/* Quiet personal glimpse (~30% side) */}
            <Reveal delay={0.1}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[linear-gradient(160deg,rgba(20,16,40,0.45)_0%,rgba(7,13,27,0.88)_65%)] p-7">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    <Compass className="h-3.5 w-3.5 text-[var(--accent-ice)]" />
                    Behind the handle
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    Curious by default.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Beyond terminals and coursework: astronomy, mystery stories, psychology,
                    chess, literature, philosophy, and figuring out why systems — technical or
                    human — behave the way they do.
                  </p>
                </div>
                <div className="mt-7 pt-5 border-t border-[var(--border-hairline)]">
                  <Link
                    href="/identity"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ice)] transition hover:text-[var(--accent-ice-soft)]"
                  >
                    Step into Identity <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* === 7. DIRECT CONTACT BAND === */}
      <section className="border-t border-[var(--border-hairline)] pt-20 pb-8">
        <Container>
          <div className="flex flex-col gap-8 rounded-2xl border border-[var(--border-subtle)] bg-[linear-gradient(135deg,rgba(12,25,52,0.78)_0%,rgba(6,12,26,0.92)_65%,rgba(30,18,52,0.42)_100%)] p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
                Open Channel
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
                Want to collaborate, discuss security, or connect?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {profile.availabilityNote}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent-electric)] bg-[var(--accent-electric)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--accent-electric-bright)]"
              >
                Open Contact Page
                <ArrowRight className="h-4 w-4" />
              </Link>
              {primaryContact.slice(1, 3).map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[rgba(6,12,26,0.65)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </ZoneShell>
  );
}
