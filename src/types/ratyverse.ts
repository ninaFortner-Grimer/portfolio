export type ContentStatus = "draft" | "published";

export type RatyZone =
  | "entrance"
  | "about"
  | "timeline"
  | "projects"
  | "writeups"
  | "contact"
  | "admin";

export type ProjectCategory =
  | "personal"
  | "cybersecurity"
  | "ctf"
  | "experiment"
  | "research"
  | "creative"
  | "pfe";

export type ProjectLifecycle = "planning" | "in-progress" | "completed" | "archived";

export type DifficultyLevel = "easy" | "medium" | "hard" | "insane" | "unrated";

export type TimelineStatus = "completed" | "current" | "future";

export interface ReferenceLink {
  label: string;
  url: string;
}

export interface SiteSettings {
  id: string;
  handle: string;
  universeName: string;
  heroTagline: string;
  heroIntro: string;
  aboutHeadline: string;
  aboutBody: string;
  researchMindset: string;
  availabilityNote: string;
  seoTitle: string;
  seoDescription: string;
}

export interface TimelineEntry {
  id: string;
  sortOrder: number;
  label: string;
  cycle: string;
  status: TimelineStatus;
  specialization?: string | null;
  note?: string | null;
}

export interface ContactLink {
  id: string;
  platform: string;
  label: string;
  handle: string;
  url: string;
  description: string;
  isPrimary: boolean;
  isVisible: boolean;
  sortOrder: number;
}

export interface AchievementEntry {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  description: string;
  proofUrl?: string | null;
  featured: boolean;
  status: ContentStatus;
  sortOrder: number;
}

export interface ProjectEntry {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  bodyMarkdown: string;
  technologies: string[];
  githubUrl?: string | null;
  demoUrl?: string | null;
  docsUrl?: string | null;
  coverImage?: string | null;
  galleryUrls: string[];
  projectDate: string;
  projectStatus: ProjectLifecycle;
  featured: boolean;
  status: ContentStatus;
}

export interface WriteupCategory {
  slug: string;
  name: string;
  description: string;
  sortOrder: number;
}

export interface WriteupEntry {
  id: string;
  slug: string;
  title: string;
  platform: string;
  challengeName: string;
  category: string;
  difficulty: DifficultyLevel;
  publishedDate: string;
  summary: string;
  bodyMarkdown: string;
  coverImage?: string | null;
  tags: string[];
  referenceLinks: ReferenceLink[];
  featured: boolean;
  status: ContentStatus;
  readingTimeMinutes?: number;
}

export interface SearchDocument {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  kind: "page" | "writeup" | "project" | "achievement";
  tags: string[];
}

export interface PublicBundle {
  settings: SiteSettings;
  timeline: TimelineEntry[];
  contacts: ContactLink[];
  achievements: AchievementEntry[];
  projects: ProjectEntry[];
  writeupCategories: WriteupCategory[];
  writeups: WriteupEntry[];
  backendConfigured: boolean;
}
