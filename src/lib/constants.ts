import type {
  CommunityType,
  CyberCategory,
  DifficultyLevel,
  JournalCategory,
  LearningStage,
  ProjectDomain,
  ResearchMaturity,
} from "@/types/content";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Identity", href: "/identity" },
  { label: "Engineering", href: "/engineering" },
  { label: "Cyber Archive", href: "/archive" },
  { label: "Projects", href: "/projects" },
];

export const EXPLORE_NAV: NavItem[] = [
  {
    label: "Research",
    href: "/research",
    description: "Questions, PQC, cryptography & emerging security explorations.",
  },
  {
    label: "Journal",
    href: "/journal",
    description: "Technical writing, learning notes, reflections & dev logs.",
  },
  {
    label: "Community",
    href: "/community",
    description: "Clubs, workshops, events, collaborations & volunteering.",
  },
];

export const CONTACT_NAV: NavItem = { label: "Contact", href: "/contact" };

export const CYBER_CATEGORY_META: Record<
  CyberCategory,
  { label: string; shortLabel: string; description: string; priority?: boolean }
> = {
  web: {
    label: "Web Security",
    shortLabel: "Web",
    description: "HTTP mechanics, auth flows, injection classes, client/server vulnerabilities.",
    priority: true,
  },
  crypto: {
    label: "Cryptography",
    shortLabel: "Crypto",
    description: "Classical & modern primitives, number theory, implementation flaws.",
  },
  pqc: {
    label: "Post-Quantum Crypto",
    shortLabel: "PQC",
    description: "Lattice-based assumptions, quantum threats, migration questions.",
  },
  networking: {
    label: "Networking",
    shortLabel: "Network",
    description: "Protocols, packet analysis, routing & security fundamentals.",
  },
  linux: {
    label: "Linux & OS",
    shortLabel: "Linux / OS",
    description: "Processes, permissions, kernel concepts, privilege boundaries.",
  },
  forensics: {
    label: "Digital Forensics",
    shortLabel: "Forensics",
    description: "Artifacts, captures, file systems & incident reconstruction.",
  },
  osint: {
    label: "OSINT",
    shortLabel: "OSINT",
    description: "Open-source methodology, attribution & structured verification.",
  },
  reverse: {
    label: "Reverse Engineering",
    shortLabel: "Reverse",
    description: "Binary inspection, disassembly & control-flow analysis.",
  },
  misc: {
    label: "Miscellaneous",
    shortLabel: "Misc",
    description: "Logic puzzles, encoding layers & hybrid CTF tasks.",
  },
  other: {
    label: "Future Topics",
    shortLabel: "Other",
    description: "Open slot for emerging security domains.",
  },
};

export const DIFFICULTY_META: Record<
  DifficultyLevel,
  { label: string; color: string; bg: string }
> = {
  easy: {
    label: "Easy",
    color: "var(--status-easy)",
    bg: "var(--status-easy-bg)",
  },
  medium: {
    label: "Medium",
    color: "var(--status-medium)",
    bg: "var(--status-medium-bg)",
  },
  hard: {
    label: "Hard",
    color: "var(--status-hard)",
    bg: "var(--status-hard-bg)",
  },
  insane: {
    label: "Insane",
    color: "var(--status-insane)",
    bg: "var(--status-insane-bg)",
  },
  unrated: {
    label: "Unrated",
    color: "var(--text-secondary)",
    bg: "rgba(152, 171, 200, 0.10)",
  },
};

export const LEARNING_STAGE_META: Record<
  LearningStage,
  { label: string; description: string }
> = {
  coursework: {
    label: "Coursework",
    description: "Studied through formal university modules.",
  },
  exploring: {
    label: "Exploring",
    description: "Actively reading and building initial mental models.",
  },
  practicing: {
    label: "Practicing",
    description: "Hands-on labs, exercises, and CTF challenges.",
  },
  applied: {
    label: "Applied",
    description: "Used directly inside projects or writeups.",
  },
};

export const PROJECT_DOMAIN_META: Record<ProjectDomain, string> = {
  cybersecurity: "Cybersecurity",
  software: "Software Engineering",
  networking: "Networking",
  algorithms: "Algorithms",
  academic: "Academic",
  research: "Research Experiment",
  other: "Other",
};

export const RESEARCH_MATURITY_META: Record<
  ResearchMaturity,
  { label: string; note: string }
> = {
  question: {
    label: "Open Question",
    note: "Early curiosity — not yet investigated in depth.",
  },
  "reading-notes": {
    label: "Reading Notes",
    note: "Synthesizing papers, specs, or foundational texts.",
  },
  "early-exploration": {
    label: "Early Exploration",
    note: "Initial notes or small experiments — not completed research.",
  },
  idea: {
    label: "Future Idea",
    note: "Scoped direction for upcoming study or projects.",
  },
  completed: {
    label: "Completed",
    note: "Finished documented study.",
  },
};

export const JOURNAL_CATEGORY_META: Record<JournalCategory, string> = {
  technical: "Technical",
  "learning-notes": "Learning Notes",
  cybersecurity: "Cybersecurity",
  "ctf-reflection": "CTF Reflection",
  "dev-log": "Dev Log",
  "research-thought": "Research Thought",
  "cs-concept": "CS Concept",
  personal: "Personal",
};

export const COMMUNITY_TYPE_META: Record<CommunityType, string> = {
  club: "Student Club",
  community: "Tech Community",
  workshop: "Workshop",
  event: "Event",
  competition: "Competition",
  organization: "Organization",
  collaboration: "Collaboration",
  volunteering: "Volunteering",
};

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}
