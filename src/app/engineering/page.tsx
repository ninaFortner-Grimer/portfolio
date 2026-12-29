import type { Metadata } from "next";
import { Award, BookOpen, Calendar, GraduationCap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { CelestialScene } from "@/components/atmosphere/CelestialScene";
import { CharacterSlot } from "@/components/character/CharacterSlot";
import { ZoneShell } from "@/components/layout/ZoneShell";
import {
  Container,
  Pill,
  PlaceholderNotice,
  Reveal,
  SectionHeading,
} from "@/components/ui/Primitives";
import { LEARNING_STAGE_META } from "@/lib/constants";
import { contentRepo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Engineering",
  description: "Academic profile at USDB, coursework, technical skill categories, and honest learning progression.",
};

export default async function EngineeringPage() {
  const [academic, skills, timeline, certifications] = await Promise.all([
    contentRepo.getAcademicProfile(),
    contentRepo.getSkillCategories(),
    contentRepo.getTimeline(),
    contentRepo.getCertifications(),
  ]);

  return (
    <ZoneShell zone="engineering">
      <section className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        <CelestialScene variant="observatory" />
        <Container className="relative z-10 py-14 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <Pill tone="blue">Zone · The Observatory</Pill>
              <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
                Engineering Profile
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                Academic foundations in Computer Science Engineering at{" "}
                <span className="text-[var(--text-primary)]">{academic.university}</span>,{" "}
                {academic.country} — building toward Cybersecurity Engineering through honest
                coursework, structured practice, and documented exploration.
              </p>

              <div className="mt-8 grid gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[rgba(8,16,34,0.72)] p-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Institution
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {academic.university}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Program
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {academic.program}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Department / Track
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {academic.department}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Current Level
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {academic.currentLevel}
                  </p>
                </div>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[330px] lg:ml-auto lg:mr-0">
              <CharacterSlot
                pose="Focused academic posture — studying notes or tablet in observatory light"
                outfit="academic"
                aspect="portrait"
                note="Dark tailored shirt & tie silhouette, black/navy layers, subtle icy-blue lighting matching observatory geometry."
              />
            </div>
          </div>

          <div className="mt-10">
            <PlaceholderNotice message="Academic year, department specifics, coursework list, and skills below are editable template slots. Zero grades, awards, or unverified credentials are shown." />
          </div>
        </Container>
      </section>

      <Container className="space-y-20 py-16 sm:py-20">
        {/* Coursework */}
        <section>
          <Reveal>
            <SectionHeading
              eyebrow="Academic Foundations"
              title="Relevant Coursework"
              description="Core Computer Science Engineering pillars supporting software and security study."
            />
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {academic.coursework.map((course) => (
              <div
                key={course.name}
                className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.68)] p-4"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{course.name}</p>
                  <p className="mt-1 font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {course.area}
                  </p>
                </div>
                <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent-ice)] opacity-75" />
              </div>
            ))}
          </div>
        </section>

        {/* Categorized Skills — Honest Stage Legend */}
        <section>
          <Reveal>
            <SectionHeading
              eyebrow="Editable Taxonomy"
              title="Skills & Technologies"
              description="Categorized cleanly with learning-stage labels instead of fabricated percentages."
            />
          </Reveal>

          <div className="mt-6 flex flex-wrap gap-3">
            {(Object.keys(LEARNING_STAGE_META) as (keyof typeof LEARNING_STAGE_META)[]).map(
              (stage) => (
                <div
                  key={stage}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[rgba(8,16,33,0.58)] px-3 py-2 text-xs"
                >
                  <span className="font-mono-tech font-medium text-[var(--accent-ice)]">
                    {LEARNING_STAGE_META[stage].label}
                  </span>
                  <span className="ml-2 text-[var(--text-muted)]">
                    — {LEARNING_STAGE_META[stage].description}
                  </span>
                </div>
              ),
            )}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {skills.map((cat) => (
              <div key={cat.id} className="surface-panel rounded-2xl p-6 sm:p-7">
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {cat.description}
                </p>
                <div className="mt-5 divide-y divide-[var(--border-hairline)]">
                  {cat.items.map((item) => (
                    <div key={item.id} className="py-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {item.name}
                        </span>
                        <Pill tone={item.stage === "applied" ? "blue" : "muted"}>
                          {LEARNING_STAGE_META[item.stage].label}
                        </Pill>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{item.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline & Certifications */}
        <section className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <SectionHeading
              eyebrow="Progression"
              title="Academic & Learning Timeline"
            />
            <ol className="mt-6 space-y-5 border-l border-[var(--border-subtle)] pl-6">
              {timeline.map((entry) => (
                <li key={entry.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[30px] h-2.5 w-2.5 rounded-full border border-[var(--accent-ice)] bg-[#060c1a]"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech text-[11px] text-[var(--accent-ice)]">
                      <Calendar className="mr-1 inline h-3 w-3" />
                      {entry.dateLabel}
                    </span>
                    <Pill tone="placeholder">{entry.category}</Pill>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-[var(--text-primary)]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {entry.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Certifications
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Only verified credentials will be listed here once earned.
              </p>
              <div className="mt-4 space-y-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl border border-dashed border-[var(--border-subtle)] bg-[rgba(8,16,33,0.58)] p-5"
                  >
                    <Award className="h-5 w-5 text-[var(--text-muted)]" />
                    <p className="mt-2.5 text-sm font-medium text-[var(--text-primary)]">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[rgba(10,19,38,0.68)] p-6">
              <GraduationCap className="h-5 w-5 text-[var(--accent-ice)]" />
              <p className="mt-2.5 font-display text-base font-semibold text-[var(--text-primary)]">
                Future Academic Updates
              </p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {academic.futureUpdates.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <Link
                href="/projects"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-ice)] hover:underline"
              >
                Explore Projects <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </ZoneShell>
  );
}
