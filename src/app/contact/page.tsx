import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactPanel } from "@/components/contact/ContactPanel";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { Container, Pill, PlaceholderNotice } from "@/components/ui/Primitives";
import { contentRepo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Direct contact channels for R4T3DJ — email, GitHub, LinkedIn, and collaborations.",
};

export default async function ContactPage() {
  const [profile, links] = await Promise.all([
    contentRepo.getSiteProfile(),
    contentRepo.getContactLinks(),
  ]);

  return (
    <ZoneShell zone="contact">
      <Container className="py-14 sm:py-20">
        <header className="max-w-3xl border-b border-[var(--border-hairline)] pb-10">
          <Pill tone="blue">
            <Mail className="h-3 w-3" />
            Zone · Open Channel
          </Pill>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            Contact
          </h1>
          <p className="mt-4 text-base leading-[1.72] text-[var(--text-secondary)]">
            {profile.availabilityNote} All professional contact channels stay directly accessible —
            never hidden behind puzzles or heavy animations.
          </p>
        </header>

        <div className="my-8">
          <PlaceholderNotice message="Email address and social profile URLs are placeholders until you supply real links for Phase 5." />
        </div>

        <ContactPanel links={links} />
      </Container>
    </ZoneShell>
  );
}
