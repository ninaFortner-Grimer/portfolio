import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ChibiReaction } from "@/components/character/ChibiSlot";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill } from "@/components/ui/Primitives";
import { getPublicBundle } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "About",
  description: "Identity, mindset, and direction behind R4T3DJ — THE RATYVERSE.",
};

export const revalidate = 60;

export default async function AboutPage() {
  const { settings } = await getPublicBundle();
  const paragraphs = settings.aboutBody.split(/\n{2,}/).filter(Boolean);

  return (
    <ZoneShell zone="about">
      <Container className="py-14 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Pill tone="violet">Identity · {settings.handle}</Pill>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
              {settings.aboutHeadline}
            </h1>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.8] text-[var(--text-secondary)]">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border-l-2 border-[var(--accent-violet)] bg-[rgba(123,92,245,0.08)] px-6 py-5">
              <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--accent-violet-soft)] uppercase">
                Mindset &amp; Approach
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#dbe4f3]">
                {settings.researchMindset}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/writeups"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-electric)] bg-[rgba(52,125,246,0.16)] px-5 py-2.5 text-sm font-medium text-[var(--accent-ice-soft)] transition hover:bg-[rgba(52,125,246,0.26)]"
              >
                Explore Writeups <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#timeline"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
              >
                Academic Timeline
              </Link>
            </div>

            <div className="mt-10">
              <ChibiReaction
                mood="amused"
                message={settings.heroTagline}
              />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[400px] lg:ml-auto lg:mr-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[26px] border border-[rgba(166,203,255,0.16)] shadow-[var(--shadow-panel)]">
              <Image
                src="/images/character/hero-main.jpg"
                alt="R4T3DJ — protagonist inside the deep-space universe"
                fill
                sizes="(max-width: 1024px) 90vw, 400px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5,9,20,0.08) 0%, transparent 55%, rgba(5,9,20,0.82) 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </Container>
    </ZoneShell>
  );
}
