import {
  MOCK_ACADEMIC_PROFILE,
  MOCK_CERTIFICATIONS,
  MOCK_CONTACT_LINKS,
  MOCK_SITE_PROFILE,
  MOCK_SKILL_CATEGORIES,
  MOCK_TIMELINE,
} from "@/data/mock/profile";
import {
  MOCK_COMPETITIONS,
  MOCK_INVESTIGATIONS,
  MOCK_WRITEUPS,
} from "@/data/mock/archive";
import {
  MOCK_COMMUNITY,
  MOCK_JOURNAL,
  MOCK_PROJECTS,
  MOCK_RESEARCH,
} from "@/data/mock/portfolio";
import { estimateReadingTime } from "@/lib/markdown/utils";
import type { ContentRepository, SearchDocument } from "@/types/content";

export const mockContentAdapter: ContentRepository = {
  async getSiteProfile() {
    return MOCK_SITE_PROFILE;
  },
  async getAcademicProfile() {
    return MOCK_ACADEMIC_PROFILE;
  },
  async getTimeline() {
    return [...MOCK_TIMELINE].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  },
  async getSkillCategories() {
    return [...MOCK_SKILL_CATEGORIES].sort((a, b) => a.order - b.order);
  },
  async getCertifications() {
    return MOCK_CERTIFICATIONS;
  },
  async getCompetitions() {
    return MOCK_COMPETITIONS.filter((c) => c.status === "published").sort((a, b) =>
      b.date.localeCompare(a.date),
    );
  },
  async getWriteups() {
    return MOCK_WRITEUPS.filter((w) => w.status === "published").sort((a, b) =>
      b.date.localeCompare(a.date),
    );
  },
  async getWriteupBySlug(slug: string) {
    return (
      MOCK_WRITEUPS.find((w) => w.slug === slug && w.status === "published") ?? null
    );
  },
  async getInvestigations() {
    return MOCK_INVESTIGATIONS.filter((i) => i.status === "published").sort((a, b) =>
      b.date.localeCompare(a.date),
    );
  },
  async getInvestigationBySlug(slug: string) {
    return (
      MOCK_INVESTIGATIONS.find((i) => i.slug === slug && i.status === "published") ??
      null
    );
  },
  async getProjects() {
    return MOCK_PROJECTS.filter((p) => p.status === "published");
  },
  async getProjectBySlug(slug: string) {
    return (
      MOCK_PROJECTS.find((p) => p.slug === slug && p.status === "published") ?? null
    );
  },
  async getResearchEntries() {
    return MOCK_RESEARCH.filter((r) => r.status === "published").sort((a, b) =>
      b.date.localeCompare(a.date),
    );
  },
  async getResearchBySlug(slug: string) {
    return (
      MOCK_RESEARCH.find((r) => r.slug === slug && r.status === "published") ?? null
    );
  },
  async getJournalPosts() {
    return MOCK_JOURNAL.filter((j) => j.status === "published")
      .map((j) => ({
        ...j,
        readingTimeMinutes: j.readingTimeMinutes ?? estimateReadingTime(j.bodyMarkdown),
      }))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  },
  async getJournalBySlug(slug: string) {
    const post = MOCK_JOURNAL.find((j) => j.slug === slug && j.status === "published");
    if (!post) return null;
    return {
      ...post,
      readingTimeMinutes: post.readingTimeMinutes ?? estimateReadingTime(post.bodyMarkdown),
    };
  },
  async getCommunityEntries() {
    return MOCK_COMMUNITY.filter((c) => c.status === "published").sort((a, b) =>
      b.sortDate.localeCompare(a.sortDate),
    );
  },
  async getContactLinks() {
    return MOCK_CONTACT_LINKS;
  },
  async getSearchIndex(): Promise<SearchDocument[]> {
    const pages: SearchDocument[] = [
      { id: "pg-home", title: "Home — Ratyverse Entrance", subtitle: "Overview, USDB profile, highlights", href: "/", kind: "page", tags: ["home", "r4t3dj"] },
      { id: "pg-id", title: "Identity", subtitle: "The person behind R4T3DJ", href: "/identity", kind: "page", tags: ["about", "personality", "interests"] },
      { id: "pg-eng", title: "Engineering", subtitle: "USDB Computer Science profile & skills", href: "/engineering", kind: "page", tags: ["skills", "academic", "usdb", "engineering"] },
      { id: "pg-arch", title: "Cyber Archive", subtitle: "CTF writeups, investigations & competition history", href: "/archive", kind: "page", tags: ["ctf", "cybersecurity", "web", "crypto", "archive"] },
      { id: "pg-comp", title: "Competition History", subtitle: "CTF participations & reflections", href: "/archive/competitions", kind: "page", tags: ["ctf", "competitions"] },
      { id: "pg-proj", title: "Projects", subtitle: "Software & cybersecurity portfolio", href: "/projects", kind: "page", tags: ["projects", "code", "portfolio"] },
      { id: "pg-res", title: "Research", subtitle: "PQC, cryptography & emerging security questions", href: "/research", kind: "page", tags: ["research", "pqc", "quantum"] },
      { id: "pg-jrn", title: "Journal", subtitle: "Technical writing, notes & dev logs", href: "/journal", kind: "page", tags: ["blog", "journal", "notes"] },
      { id: "pg-com", title: "Community", subtitle: "Clubs, workshops, events & volunteering", href: "/community", kind: "page", tags: ["community", "events", "clubs"] },
      { id: "pg-cnt", title: "Contact", subtitle: "Email, GitHub, LinkedIn & inquiries", href: "/contact", kind: "page", tags: ["contact", "email", "linkedin", "github"] },
    ];

    const writeups: SearchDocument[] = MOCK_WRITEUPS.filter((w) => w.status === "published").map((w) => ({
      id: w.id,
      title: w.title,
      subtitle: `${w.category.toUpperCase()} · ${w.difficulty} · ${w.competitionName}`,
      href: `/archive/writeups/${w.slug}`,
      kind: "writeup",
      tags: [...w.tags, w.category, ...w.tools],
      category: w.category,
    }));

    const investigations: SearchDocument[] = MOCK_INVESTIGATIONS.filter((i) => i.status === "published").map((i) => ({
      id: i.id,
      title: i.title,
      subtitle: `Investigation · ${i.category}`,
      href: `/archive/investigations/${i.slug}`,
      kind: "investigation",
      tags: i.tags,
      category: i.category,
    }));

    const projects: SearchDocument[] = MOCK_PROJECTS.filter((p) => p.status === "published").map((p) => ({
      id: p.id,
      title: p.title,
      subtitle: `${p.domain} · ${p.summary.slice(0, 72)}...`,
      href: `/projects/${p.slug}`,
      kind: "project",
      tags: p.technologies.map((t) => t.toLowerCase()),
      category: p.domain,
    }));

    const research: SearchDocument[] = MOCK_RESEARCH.filter((r) => r.status === "published").map((r) => ({
      id: r.id,
      title: r.title,
      subtitle: `Research · ${r.maturityStage}`,
      href: `/research/${r.slug}`,
      kind: "research",
      tags: r.tags,
      category: r.topicArea,
    }));

    const journal: SearchDocument[] = MOCK_JOURNAL.filter((j) => j.status === "published").map((j) => ({
      id: j.id,
      title: j.title,
      subtitle: `Journal · ${j.category}`,
      href: `/journal/${j.slug}`,
      kind: "journal",
      tags: j.tags,
      category: j.category,
    }));

    const community: SearchDocument[] = MOCK_COMMUNITY.filter((c) => c.status === "published").map((c) => ({
      id: c.id,
      title: c.title,
      subtitle: `${c.entryType} · ${c.role}`,
      href: `/community`,
      kind: "community",
      tags: [c.entryType, "community"],
      category: c.entryType,
    }));

    return [
      ...pages,
      ...writeups,
      ...investigations,
      ...projects,
      ...research,
      ...journal,
      ...community,
    ];
  },
};
