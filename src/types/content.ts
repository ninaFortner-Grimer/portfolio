export type ContentStatus = "draft" | "published";

export type RatyZone =
  | "entrance"
  | "identity"
  | "engineering"
  | "archive"
  | "projects"
  | "research"
  | "journal"
  | "community"
  | "contact";

export type CyberCategory =
  | "web"
  | "crypto"
  | "pqc"
  | "networking"
  | "linux"
  | "forensics"
  | "osint"
  | "reverse"
  | "misc"
  | "other";

export type DifficultyLevel = "easy" | "medium" | "hard" | "insane" | "unrated";

export type LearningStage = "coursework" | "exploring" | "practicing" | "applied";

export type ProjectDomain =
  | "cybersecurity"
  | "software"
  | "networking"
  | "algorithms"
  | "academic"
  | "research"
  | "other";

export type ResearchMaturity =
  | "question"
  | "reading-notes"
  | "early-exploration"
  | "idea"
  | "completed";

export type JournalCategory =
  | "technical"
  | "learning-notes"
  | "cybersecurity"
  | "ctf-reflection"
  | "dev-log"
  | "research-thought"
  | "cs-concept"
  | "personal";

export type CommunityType =
  | "club"
  | "community"
  | "workshop"
  | "event"
  | "competition"
  | "organization"
  | "collaboration"
  | "volunteering";

export type CharacterOutfit = "cybersecurity" | "academic" | "casual";

export interface ReferenceLink {
  label: string;
  url: string;
  note?: string;
}

export interface MediaAssetPlaceholder {
  id: string;
  label: string;
  caption: string;
  aspect: "16/9" | "16/10" | "4/3" | "3/4" | "1/1";
  kind: "screenshot" | "diagram" | "poster" | "photo";
  src?: string;
  alt: string;
}

export interface SiteProfile {
  handle: string;
  universeName: string;
  tagline: string;
  positioningLabel: string;
  shortIntro: string;
  honestNote: string;
  availabilityNote: string;
  locationLabel: string;
  featuredWriteupSlugs: string[];
  featuredProjectSlugs: string[];
  featuredCommunitySlugs: string[];
  isPlaceholder: boolean;
}

export interface AcademicProfile {
  university: string;
  country: string;
  program: string;
  department: string;
  currentLevel: string;
  focusDirection: string;
  coursework: { name: string; area: string; isPlaceholder?: boolean }[];
  interests: string[];
  futureUpdates: string[];
  isPlaceholder: boolean;
}

export interface TimelineEntry {
  id: string;
  title: string;
  dateLabel: string;
  sortDate: string;
  category: "academic" | "community" | "project" | "ctf" | "milestone";
  description: string;
  isPlaceholder: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  stage: LearningStage;
  note: string;
  isPlaceholder?: boolean;
}

export interface SkillCategory {
  id: string;
  slug: string;
  name: string;
  order: number;
  description: string;
  items: SkillItem[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  dateLabel: string;
  status: "earned" | "planned" | "in-progress";
  verificationUrl?: string;
  isPlaceholder: boolean;
}

export interface CtfCompetition {
  id: string;
  slug: string;
  name: string;
  date: string;
  dateLabel: string;
  mode: "individual" | "team";
  teamName?: string;
  verifiedRanking?: string;
  solvedSummary: string;
  skillsExplored: string[];
  lessonsLearned: string;
  officialUrl?: string;
  isPlaceholder: boolean;
  status: ContentStatus;
}

export interface CtfWriteup {
  id: string;
  slug: string;
  title: string;
  competitionSlug: string;
  competitionName: string;
  category: CyberCategory;
  difficulty: DifficultyLevel;
  date: string;
  summary: string;
  challengeDescription: string;
  objective: string;
  initialObservations: string;
  bodyMarkdown: string;
  tools: string[];
  concepts: string[];
  lessonsLearned: string[];
  references: ReferenceLink[];
  gallery: MediaAssetPlaceholder[];
  tags: string[];
  relatedWriteupSlugs: string[];
  challengeUrl?: string;
  featured: boolean;
  isPlaceholder: boolean;
  status: ContentStatus;
}

export interface TechnicalInvestigation {
  id: string;
  slug: string;
  title: string;
  category: CyberCategory;
  date: string;
  summary: string;
  question: string;
  bodyMarkdown: string;
  tools: string[];
  tags: string[];
  references: ReferenceLink[];
  relatedSlugs: string[];
  featured: boolean;
  isPlaceholder: boolean;
  status: ContentStatus;
}

export interface ProjectEntry {
  id: string;
  slug: string;
  title: string;
  domain: ProjectDomain;
  layoutVariant: "hero" | "split" | "standard";
  dateRange: string;
  projectStatus: "prototype" | "in-progress" | "completed" | "archived" | "template";
  summary: string;
  motivation: string;
  objectives: string[];
  technologies: string[];
  architectureMarkdown: string;
  implementationMarkdown: string;
  personalContribution: string;
  challenges: string[];
  results: string;
  lessonsLearned: string[];
  githubUrl?: string;
  demoUrl?: string;
  docsUrl?: string;
  gallery: MediaAssetPlaceholder[];
  relatedWriteupSlugs: string[];
  featured: boolean;
  isPlaceholder: boolean;
  status: ContentStatus;
}

export interface ResearchEntry {
  id: string;
  slug: string;
  title: string;
  topicArea:
    | "cybersecurity"
    | "cryptography"
    | "pqc"
    | "quantum"
    | "emerging-tech"
    | "networking"
    | "cs-theory";
  maturityStage: ResearchMaturity;
  date: string;
  summary: string;
  coreQuestion: string;
  bodyMarkdown: string;
  nextSteps: string[];
  references: ReferenceLink[];
  relatedProjectSlugs: string[];
  tags: string[];
  isPlaceholder: boolean;
  status: ContentStatus;
}

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  category: JournalCategory;
  publishedAt: string;
  excerpt: string;
  bodyMarkdown: string;
  tags: string[];
  relatedPostSlugs: string[];
  readingTimeMinutes?: number;
  featured: boolean;
  isPlaceholder: boolean;
  status: ContentStatus;
}

export interface CommunityEntry {
  id: string;
  slug: string;
  title: string;
  entryType: CommunityType;
  dateLabel: string;
  sortDate: string;
  role: string;
  summary: string;
  description: string;
  personalContribution: string;
  poster?: MediaAssetPlaceholder;
  links: ReferenceLink[];
  relatedSlugs: string[];
  featured: boolean;
  isPlaceholder: boolean;
  status: ContentStatus;
}

export interface ContactLink {
  id: string;
  platform: string;
  label: string;
  handle: string;
  url: string;
  description: string;
  isPrimary: boolean;
  isPlaceholder: boolean;
}

export interface SearchDocument {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  kind:
    | "page"
    | "writeup"
    | "investigation"
    | "competition"
    | "project"
    | "research"
    | "journal"
    | "community";
  tags: string[];
  category?: string;
}

export interface ContentRepository {
  getSiteProfile(): Promise<SiteProfile>;
  getAcademicProfile(): Promise<AcademicProfile>;
  getTimeline(): Promise<TimelineEntry[]>;
  getSkillCategories(): Promise<SkillCategory[]>;
  getCertifications(): Promise<Certification[]>;
  getCompetitions(): Promise<CtfCompetition[]>;
  getWriteups(): Promise<CtfWriteup[]>;
  getWriteupBySlug(slug: string): Promise<CtfWriteup | null>;
  getInvestigations(): Promise<TechnicalInvestigation[]>;
  getInvestigationBySlug(slug: string): Promise<TechnicalInvestigation | null>;
  getProjects(): Promise<ProjectEntry[]>;
  getProjectBySlug(slug: string): Promise<ProjectEntry | null>;
  getResearchEntries(): Promise<ResearchEntry[]>;
  getResearchBySlug(slug: string): Promise<ResearchEntry | null>;
  getJournalPosts(): Promise<JournalPost[]>;
  getJournalBySlug(slug: string): Promise<JournalPost | null>;
  getCommunityEntries(): Promise<CommunityEntry[]>;
  getContactLinks(): Promise<ContactLink[]>;
  getSearchIndex(): Promise<SearchDocument[]>;
}
