import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import Image from "next/image";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill } from "@/components/ui/Primitives";
import { WriteupsArchive } from "@/components/writeups/WriteupsArchive";
import { getPublicBundle } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Writeups",
  description:
    "Independent technical publication featuring CTF writeups, methodology breakdowns, and cybersecurity notes by R4T3DJ.",
};

export const revalidate = 60;

export default async function WriteupsPage() {
  const bundle = await getPublicBundle();

  return (
    <ZoneShell zone="writeups">
      {/* Cinematic illustrated header band */}
      <section className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/character/writeups-interface.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-28 sm:opacity-38"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(92deg, rgba(4,8,19,0.96) 0%, rgba(5,10,22,0.82) 48%, rgba(5,10,22,0.52) 100%)",
            }}
          />
        </div>

        <Container className="relative z-10 py-14 sm:py-20">
          <div className="max-w-2xl">
            <Pill tone="violet">
              <BookOpen className="h-3 w-3" />
              Independent Publication
            </Pill>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
              Writeups
            </h1>
            <p className="mt-4 text-base leading-[1.72] text-[var(--text-secondary)]">
              CTF walkthroughs, vulnerability investigations, cryptographic reasoning, and
              technical observations — written to be read seriously and revisited over time.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <WriteupsArchive
          writeups={bundle.writeups}
          categories={bundle.writeupCategories}
        />
      </Container>
    </ZoneShell>
  );
}
