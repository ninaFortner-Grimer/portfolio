import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { ChibiReaction } from "@/components/character/ChibiSlot";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill } from "@/components/ui/Primitives";
import { getPublicBundle } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Contact",
  description: "External profiles and direct contact channels for R4T3DJ.",
};

export const revalidate = 60;

export default async function ContactPage() {
  const { settings, contacts } = await getPublicBundle();

  return (
    <ZoneShell zone="contact">
      <Container narrow className="py-14 sm:py-20">
        <header className="border-b border-[var(--border-hairline)] pb-10">
          <Pill tone="blue">
            <Mail className="h-3 w-3" />
            Open Channel
          </Pill>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            Contact &amp; Profiles
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.72] text-[var(--text-secondary)]">
            {settings.availabilityNote}
          </p>
        </header>

        {contacts.length > 0 ? (
          <div className="mt-10 space-y-4">
            {contacts.map((link) => {
              const external = link.url.startsWith("http");
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="surface-panel surface-panel-hover group flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-display text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-ice-soft)]">
                        {link.label}
                      </p>
                      <Pill tone="muted">{link.platform}</Pill>
                    </div>
                    {link.handle ? (
                      <p className="mt-1 font-mono-tech text-xs text-[var(--accent-ice)]">
                        {link.handle}
                      </p>
                    ) : null}
                    {link.description ? (
                      <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                        {link.description}
                      </p>
                    ) : null}
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-ice)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[rgba(7,13,28,0.58)] p-8">
            <ChibiReaction
              mood="curious"
              message="Verified external profiles and contact channels will be listed here soon."
            />
          </div>
        )}
      </Container>
    </ZoneShell>
  );
}
