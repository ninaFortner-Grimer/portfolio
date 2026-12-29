import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";
import { ChibiReaction } from "@/components/character/ChibiSlot";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container } from "@/components/ui/Primitives";

export default function NotFound() {
  return (
    <ZoneShell zone="entrance">
      <Container narrow className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[rgba(10,19,38,0.75)] text-[var(--accent-ice)]">
          <Compass className="h-5 w-5" />
        </span>
        <p className="mt-6 font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-ice)] uppercase">
          Sector 404 · Coordinates Uncharted
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
          This orbit doesn&apos;t exist in THE RATYVERSE.
        </h1>
        <div className="mt-6">
          <ChibiReaction
            mood="curious"
            message="Some answers are hidden in the questions never asked — just not at this URL."
          />
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-electric)] bg-[rgba(52,125,246,0.18)] px-5 py-2.5 text-sm font-medium text-[var(--accent-ice-soft)] transition hover:bg-[rgba(52,125,246,0.28)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/writeups"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[rgba(10,19,38,0.72)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-subtle)]"
          >
            Open Writeups
          </Link>
        </div>
      </Container>
    </ZoneShell>
  );
}
