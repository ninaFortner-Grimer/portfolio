import type { DifficultyLevel, ProjectCategory, ProjectLifecycle } from "@/types/ratyverse";

export interface NavItem {
  label: string;
  href: string;
}

/** Clean, direct navigation — Writeups & Projects are primary independent destinations. */
export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Writeups", href: "/writeups" },
  { label: "Timeline", href: "/#timeline" },
];

export const CONTACT_NAV: NavItem = { label: "Contact", href: "/contact" };

export const PROJECT_CATEGORY_META: Record<ProjectCategory, string> = {
  personal: "Personal",
  cybersecurity: "Cybersecurity",
  ctf: "CTF",
  experiment: "Experiment",
  research: "Research",
  creative: "Creative Exploration",
  pfe: "Final-Year Project (PFE)",
};

export const PROJECT_LIFECYCLE_META: Record<ProjectLifecycle, string> = {
  planning: "Planning",
  "in-progress": "In Progress",
  completed: "Completed",
  archived: "Archived",
};

export const DIFFICULTY_META: Record<
  DifficultyLevel,
  { label: string; color: string; bg: string }
> = {
  easy: { label: "Easy", color: "var(--status-easy)", bg: "var(--status-easy-bg)" },
  medium: { label: "Medium", color: "var(--status-medium)", bg: "var(--status-medium-bg)" },
  hard: { label: "Hard", color: "var(--status-hard)", bg: "var(--status-hard-bg)" },
  insane: { label: "Insane", color: "var(--status-insane)", bg: "var(--status-insane-bg)" },
  unrated: {
    label: "Unrated",
    color: "var(--text-secondary)",
    bg: "rgba(159, 176, 203, 0.1)",
  },
};

export function formatDisplayDate(input: string): string {
  if (!input) return "Undated";
  const parsed = new Date(input);
  if (Number.isNaN(parsed.getTime())) return input;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}
