import type {
  SiteSettings,
  TimelineEntry,
  WriteupCategory,
} from "@/types/ratyverse";

/**
 * Honest baseline content when Supabase is not yet connected.
 *
 * STRICT RULE:
 * - Zero fabricated projects
 * - Zero fabricated CTF writeups or rankings
 * - Zero fabricated achievements or credentials
 * - Zero fabricated email addresses or social URLs
 * - Exact real 5-year academic timeline (no university modules)
 */

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: "main",
  handle: "R4T3DJ",
  universeName: "THE RATYVERSE",
  heroTagline: "Some answers are hidden in the questions never asked.",
  heroIntro:
    "A personal digital universe spanning computer science, cybersecurity, investigation, research, and creative exploration.",
  aboutHeadline: "Curiosity, precision, and the habit of looking twice.",
  aboutBody:
    "R4T3DJ is the personal space of a student exploring computer science, cybersecurity, mathematics, and technical research.\n\nRather than presenting a loud corporate résumé or generic hacker façade, THE RATYVERSE gathers real work, technical writeups, open questions, and experiments as they take shape over time.",
  researchMindset:
    "Start from first principles. Observe carefully before assuming. Document dead ends alongside solutions. Keep learning quietly and deliberately.",
  availabilityNote:
    "Open to thoughtful technical conversations, cybersecurity learning, and collaborative exploration.",
  seoTitle: "R4T3DJ — THE RATYVERSE",
  seoDescription:
    "The personal digital universe of R4T3DJ — cybersecurity, computer science, writeups, projects, and research.",
};

export const DEFAULT_TIMELINE: TimelineEntry[] = [
  {
    id: "tl-y1",
    sortOrder: 1,
    label: "Year 1",
    cycle: "Preparatory Cycle",
    status: "completed",
    specialization: null,
    note: null,
  },
  {
    id: "tl-y2",
    sortOrder: 2,
    label: "Year 2",
    cycle: "Preparatory Cycle",
    status: "current",
    specialization: null,
    note: null,
  },
  {
    id: "tl-y3",
    sortOrder: 3,
    label: "Year 3",
    cycle: "Engineering Cycle",
    status: "future",
    specialization: "Security",
    note: null,
  },
  {
    id: "tl-y4",
    sortOrder: 4,
    label: "Year 4",
    cycle: "Engineering Cycle",
    status: "future",
    specialization: "Security",
    note: null,
  },
  {
    id: "tl-y5",
    sortOrder: 5,
    label: "Year 5",
    cycle: "Engineering Cycle",
    status: "future",
    specialization: "Security",
    note: null,
  },
];

export const DEFAULT_WRITEUP_CATEGORIES: WriteupCategory[] = [
  {
    slug: "web",
    name: "Web",
    description: "HTTP semantics, authentication flows, injection classes, client/server bugs.",
    sortOrder: 1,
  },
  {
    slug: "crypto",
    name: "Cryptography",
    description: "Primitives, number theory, implementation flaws & post-quantum concepts.",
    sortOrder: 2,
  },
  {
    slug: "osint",
    name: "OSINT",
    description: "Open-source methodology, cross-checking & structured verification.",
    sortOrder: 3,
  },
  {
    slug: "forensics",
    name: "Forensics",
    description: "Captures, artifacts, timelines & filesystem reconstruction.",
    sortOrder: 4,
  },
  {
    slug: "reverse",
    name: "Reverse Engineering",
    description: "Binary inspection, disassembly & control-flow reasoning.",
    sortOrder: 5,
  },
  {
    slug: "misc",
    name: "Miscellaneous",
    description: "Encoding layers, hybrid puzzles & creative challenge formats.",
    sortOrder: 6,
  },
];
