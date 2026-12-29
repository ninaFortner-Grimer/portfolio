import type { Metadata } from "next";
import { ArrowRight, BookOpen, Brain, Compass, Eye, Sparkles, Telescope } from "lucide-react";
import Link from "next/link";
import { CharacterSlot } from "@/components/character/CharacterSlot";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill, Reveal, SectionHeading } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Identity",
  description: "The person behind R4T3DJ — curated perspective, interests, and creative identity within the Ratyverse.",
};

const CURIOSITY_CLUSTERS = [
  {
    icon: Telescope,
    title: "Astronomy & Deep Space",
    note: "A quiet fascination with scale, orbital mechanics, and the feeling of looking outward into something vast and orderly.",
  },
  {
    icon: Eye,
    title: "Mystery & Detective Thinking",
    note: "Tracing quiet inconsistencies, forming hypotheses, testing clues, and refusing to stop at the obvious surface explanation.",
  },
  {
    icon: Brain,
    title: "Psychology & Human Behavior",
    note: "Why people trust certain assumptions, miss subtle signals, or choose particular paths — useful far beyond theory.",
  },
  {
    icon: BookOpen,
    title: "Literature & Philosophy",
    note: "Reading to slow down, sharpen questions, and step outside purely technical framing.",
  },
  {
    icon: Compass,
    title: "Chess & Strategic Patience",
    note: "Enjoying structured trade-offs, looking a few moves ahead, and learning directly from quiet blunders.",
  },
  {
    icon: Sparkles,
    title: "Anime & Visual Storytelling",
    note: "Appreciation for atmosphere, character craft, restrained lighting, and fictional worlds that feel cohesive.",
  },
];

export default function IdentityPage() {
  return (
    <ZoneShell zone="identity">
      <Container className="py-14 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Pill tone="purple">Zone · The Quiet Chamber</Pill>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
              The person behind <span className="text-[var(--accent-ice)]">R4T3DJ</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-[1.78] text-[var(--text-secondary)]">
              Not every detail belongs on a public webpage — and that&apos;s intentional. This
              corner of the Ratyverse isn&apos;t a résumé mirror or a biography dump; it&apos;s a
              curated glimpse into how I think, notice patterns, and stay curious.
            </p>
            <div className="mt-6 space-y-4 border-l border-[var(--border-subtle)] pl-5 text-sm leading-relaxed text-[#bccae0]">
              <p>
                Drawn to complex questions — the kind where you sit quietly with the pieces until
                the underlying mechanism finally clicks. Usually observant first, talkative second,
                and occasionally sarcastic when the moment earns it.
              </p>
              <p>
                Security, engineering, and astronomy all appeal for the same reason: beneath an
                intimidating exterior, there are rules waiting to be understood carefully.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/engineering"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(10,19,38,0.72)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-active)]"
              >
                Academic &amp; Engineering Profile <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/journal"
                className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--accent-ice)] transition hover:bg-[rgba(158,197,255,0.08)]"
              >
                Read Journal Notes
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[380px] lg:ml-auto lg:mr-0">
            <CharacterSlot
              pose="Quiet, slightly amused reading or observing expression — relaxed posture"
              outfit="casual"
              aspect="portrait"
              note="Dimmer chamber lighting with faint blue rim and restrained deep-purple ambient shadow. Black soft-square glasses, cream headphones resting around neck or worn, zero facial marks."
            />
          </div>
        </div>

        {/* Curated curiosity clusters */}
        <section className="mt-24">
          <Reveal>
            <SectionHeading
              eyebrow="Recurring Themes"
              title="What holds my attention"
              description="Interests that shape how I explore systems, design spaces, and write — kept intentionally curated."
            />
          </Reveal>

          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-3">
            {CURIOSITY_CLUSTERS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-[#070f20]/90 p-7 transition hover:bg-[#0a162e]/90">
                  <Icon className="h-5 w-5 text-[var(--accent-ice)]" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.note}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quiet note on privacy & identity */}
        <section className="mt-20">
          <Reveal>
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[rgba(8,15,30,0.68)] p-8 sm:p-10">
              <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                Privacy &amp; Boundaries
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                R4T3DJ is the public handle; Ratyverse is the universe around it. Personal details
                shared here stay deliberately selective — enough to feel human, never overshared.
                For professional context, academic direction, or technical work, visit{" "}
                <Link href="/engineering" className="text-[var(--accent-ice)] hover:underline">
                  Engineering
                </Link>{" "}
                or the{" "}
                <Link href="/archive" className="text-[var(--accent-ice)] hover:underline">
                  Cyber Archive
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </section>
      </Container>
    </ZoneShell>
  );
}
