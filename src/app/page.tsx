import { ArrowRight, ArrowUpRight, BookOpen, FolderKanban, Shield, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ChibiReaction } from "@/components/character/ChibiSlot";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { AcademicTimeline } from "@/components/timeline/AcademicTimeline";
import {
  Container,
  DifficultyBadge,
  Pill,
  Reveal,
  SectionHeading,
} from "@/components/ui/Primitives";
import { PROJECT_CATEGORY_META, formatDisplayDate } from "@/lib/constants";
import { getPublicBundle } from "@/lib/content/repository";

export const revalidate = 60;

export default async function HomePage() {
  const bundle = await getPublicBundle();
  const { settings, timeline, contacts, achievements, projects, writeups } = bundle;

  const featuredWriteups = (
    writeups.some((w) => w.featured) ? writeups.filter((w) => w.featured) : writeups
  ).slice(0, 3);

  const featuredProjects = (
    projects.some((p) => p.featured) ? projects.filter((p) => p.featured) : projects
  ).slice(0, 3);

  const featuredAchievements = (
    achievements.some((a) => a.featured) ? achievements.filter((a) => a.featured) : achievements
  ).slice(0, 3);

  const researchItems = projects.filter((p) => p.category === "research").slice(0, 2);
  const primaryContacts = contacts.slice(0, 3);

  return (
    <ZoneShell zone="entrance">
      {/* === 1. CINEMATIC HERO — 70% VISUAL STORYTELLING === */}
      <section className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        {/* Full-bleed painted deep-space observatory backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/environments/hero-space.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-58 sm:opacity-72 lg:opacity-82"
          />
          {/* Carefully sculpted left/bottom gradient preserving text legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, rgba(3,6,15,0.95) 0%, rgba(4,8,20,0.82) 38%, rgba(5,9,20,0.38) 72%, rgba(5,9,20,0.52) 100%), linear-gradient(180deg, rgba(3,6,15,0.35) 0%, transparent 32%, rgba(5,9,20,0.94) 100%)",
            }}
          />
        </div>

        <Container className="relative z-10 py-14 sm:py-18 lg:py-22">
          <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <Pill tone="blue">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-electric-bright)] animate-subtle-pulse" />
                  {settings.universeName}
                </Pill>
                <Pill tone="pink">Cybersecurity · Research</Pill>
              </div>

              <h1 className="mt-6 font-display text-5xl font-bold tracking-[-0.04em] text-[var(--text-primary)] sm:text-6xl lg:text-[76px] lg:leading-[0.98]">
                {settings.handle}
              </h1>

              <p className="mt-4 font-display text-lg font-medium tracking-[-0.015em] text-[var(--accent-ice-soft)] sm:text-xl">
                {settings.heroTagline}
              </p>

              <p className="mt-4 max-w-lg text-[15px] leading-[1.72] text-[var(--text-secondary)]">
                {settings.heroIntro}
              </p>

              {/* Immediate primary destinations */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/writeups"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent-electric)] bg-[linear-gradient(135deg,#347df6,#5b4be3)] px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_32px_rgba(52,125,246,0.34)] transition hover:brightness-110"
                >
                  <BookOpen className="h-4 w-4" />
                  Explore Writeups
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(7,13,28,0.72)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] backdrop-blur-md transition hover:border-[var(--border-active)] hover:bg-[rgba(14,25,48,0.86)]"
                >
                  <FolderKanban className="h-4 w-4 text-[var(--accent-ice)]" />
                  Projects &amp; Research
                </Link>
              </div>
            </div>

            {/* Integrated Original Main Character Illustration */}
            <div className="relative mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0 lg:max-w-[430px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full opacity-55 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle at 55% 40%, rgba(52,125,246,0.35), rgba(123,92,245,0.22) 52%, transparent 76%)",
                }}
              />
              <div
                className="relative aspect-[3/4] overflow-hidden rounded-[26px] border border-[rgba(166,203,255,0.18)] shadow-[0_28px_80px_rgba(1,3,10,0.75)]"
                style={{
                  maskImage: "linear-gradient(180deg, black 82%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(180deg, black 82%, transparent 100%)",
                }}
              >
                <Image
                  src="/images/character/hero-main.jpg"
                  alt="R4T3DJ — original anime protagonist portrait inside THE RATYVERSE"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 430px"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 35%, transparent 55%, rgba(4,8,20,0.5) 100%), linear-gradient(180deg, transparent 70%, rgba(5,9,20,0.85) 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* === 2. FLAGSHIP WRITEUPS ENTRY (VISUAL FEATURE) === */}
      <section className="py-20">
        <Container>
          <Reveal>
            <div className="grid items-center gap-8 overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[linear-gradient(155deg,rgba(9,18,38,0.88),rgba(4,8,20,0.95))] lg:grid-cols-[1.08fr_0.92fr]">
              <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[360px]">
                <Image
                  src="/images/character/writeups-interface.jpg"
                  alt="R4T3DJ investigating orbital geometric interfaces inside the Ratyverse archive"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 62%, rgba(5,10,22,0.96) 100%), linear-gradient(180deg, transparent 72%, rgba(5,10,22,0.75) 100%)",
                  }}
                />
              </div>

              <div className="p-7 sm:p-10 lg:pl-6">
                <Pill tone="violet">
                  <Shield className="h-3 w-3" />
                  Independent Publication
                </Pill>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                  Writeups Archive
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Technical CTF analyses, methodology breakdowns, observations, and references —
                  organized separately from projects with search, category, difficulty, and
                  platform filtering.
                </p>

                {featuredWriteups.length > 0 ? (
                  <ul className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                    {featuredWriteups.map((w) => (
                      <li key={w.id}>
                        <Link
                          href={`/writeups/${w.slug}`}
                          className="group flex items-center justify-between gap-3 py-3 text-sm"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-ice-soft)]">
                              {w.title}
                            </p>
                            <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                              {w.category.toUpperCase()} · {formatDisplayDate(w.publishedDate)}
                            </p>
                          </div>
                          <DifficultyBadge difficulty={w.difficulty} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-6">
                    <ChibiReaction
                      mood="curious"
                      message="First writeups are being prepared and will appear here directly once published."
                    />
                  </div>
                )}

                <div className="mt-7">
                  <Link
                    href="/writeups"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-electric)] bg-[rgba(52,125,246,0.14)] px-4.5 py-2.5 text-sm font-medium text-[var(--accent-ice-soft)] transition hover:bg-[rgba(52,125,246,0.24)]"
                  >
                    Open Writeups Archive
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* === 3. ABOUT / IDENTITY PREVIEW === */}
      <section className="border-t border-[var(--border-hairline)] py-20">
        <Container>
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--accent-ice)] uppercase">
                  Identity · 01
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
                  {settings.aboutHeadline}
                </h2>
              </div>
              <div className="space-y-5">
                <p className="text-[15.5px] leading-[1.78] text-[var(--text-secondary)]">
                  {settings.aboutBody.split("\n\n")[0]}
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ice)] transition hover:text-[var(--accent-ice-soft)]"
                >
                  Read About / Identity <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* === 4. SELECTED PROJECTS & RESEARCH === */}
      <section className="border-t border-[var(--border-hairline)] py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Technical Work · 02"
              title="Projects & Research"
              description="Personal software builds, cybersecurity tools, CTF work, experiments, and research explorations."
              action={
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ice)] hover:text-[var(--accent-ice-soft)]"
                >
                  View all <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          {featuredProjects.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="surface-panel surface-panel-hover group flex flex-col justify-between overflow-hidden rounded-2xl"
                >
                  {project.coverImage ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)]">
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <Pill tone="blue">{PROJECT_CATEGORY_META[project.category]}</Pill>
                      <h3 className="mt-3.5 font-display text-xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-ice-soft)]">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm text-[var(--text-secondary)]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-muted)]">
                      <span>{project.projectDate || project.projectStatus}</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--accent-ice)]" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[rgba(7,13,28,0.56)] p-8 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <p className="font-display text-lg font-medium text-[var(--text-primary)]">
                  Projects are intentionally kept empty until real work is published.
                </p>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  No fabricated demos or filler cards. New personal, cybersecurity, CTF, and
                  research entries appear here as they are published.
                </p>
              </div>
              <Link
                href="/projects"
                className="shrink-0 rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--accent-ice-soft)] transition hover:border-[var(--border-electric)]"
              >
                Open Projects →
              </Link>
            </div>
          )}

          {researchItems.length > 0 ? (
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
              <span className="font-mono-tech uppercase">Research spotlight:</span>
              {researchItems.map((r) => (
                <Link
                  key={r.id}
                  href={`/projects/${r.slug}`}
                  className="text-[var(--accent-ice)] hover:underline"
                >
                  {r.title}
                </Link>
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      {/* === 5. CYBERSECURITY ACHIEVEMENTS === */}
      <section className="border-t border-[var(--border-hairline)] py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Verified Milestones · 03"
              title="Cybersecurity Achievements"
              description="Only real, verified milestones published directly by R4T3DJ."
            />
          </Reveal>

          {featuredAchievements.length > 0 ? (
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {featuredAchievements.map((ach) => (
                <div
                  key={ach.id}
                  className="surface-panel flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Trophy className="h-4 w-4 text-[var(--accent-ice)]" />
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {ach.dateLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                      {ach.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {ach.description}
                    </p>
                  </div>
                  {ach.proofUrl ? (
                    <a
                      href={ach.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-ice)] hover:underline"
                    >
                      Verify <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[rgba(7,13,28,0.5)] px-6 py-7">
              <p className="text-sm text-[var(--text-secondary)]">
                No public achievements listed yet — intentionally free of invented awards, badges,
                or rankings.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* === 6. MINIMAL 5-YEAR ACADEMIC TIMELINE === */}
      <section id="timeline" className="scroll-mt-24 border-t border-[var(--border-hairline)] py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Progression · 04"
              title="Academic Timeline"
              description="Five-year cycle toward Security Engineering — concise by design."
            />
          </Reveal>
          <div className="mt-10">
            <AcademicTimeline entries={timeline} />
          </div>
        </Container>
      </section>

      {/* === 7. CONTACT & EXTERNAL PROFILES === */}
      <section className="border-t border-[var(--border-hairline)] pt-20 pb-8">
        <Container>
          <div className="flex flex-col gap-8 rounded-[26px] border border-[var(--border-subtle)] bg-[linear-gradient(135deg,rgba(12,24,52,0.82)_0%,rgba(6,11,24,0.92)_62%,rgba(42,24,72,0.36)_100%)] p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--accent-ice)] uppercase">
                Connect · 05
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
                Open channel for thoughtful conversations.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {settings.availabilityNote}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent-electric)] bg-[var(--accent-electric)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--accent-electric-bright)]"
              >
                Contact &amp; Profiles
                <ArrowRight className="h-4 w-4" />
              </Link>
              {primaryContacts.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.url.startsWith("http") ? "_blank" : undefined}
                  rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[rgba(6,12,26,0.7)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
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
