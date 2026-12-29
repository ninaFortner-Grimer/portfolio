import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TIMELINE,
  DEFAULT_WRITEUP_CATEGORIES,
} from "@/lib/content/defaults";
import { estimateReadingTime } from "@/lib/markdown/utils";
import {
  createPublicSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import type {
  AchievementEntry,
  ContactLink,
  ProjectEntry,
  PublicBundle,
  SearchDocument,
  SiteSettings,
  TimelineEntry,
  WriteupCategory,
  WriteupEntry,
} from "@/types/ratyverse";

function mapSettings(row: Record<string, unknown> | null): SiteSettings {
  if (!row) return DEFAULT_SITE_SETTINGS;
  return {
    id: String(row.id ?? "main"),
    handle: String(row.handle ?? DEFAULT_SITE_SETTINGS.handle),
    universeName: String(row.universe_name ?? DEFAULT_SITE_SETTINGS.universeName),
    heroTagline: String(row.hero_tagline ?? DEFAULT_SITE_SETTINGS.heroTagline),
    heroIntro: String(row.hero_intro ?? DEFAULT_SITE_SETTINGS.heroIntro),
    aboutHeadline: String(row.about_headline ?? DEFAULT_SITE_SETTINGS.aboutHeadline),
    aboutBody: String(row.about_body ?? DEFAULT_SITE_SETTINGS.aboutBody),
    researchMindset: String(row.research_mindset ?? DEFAULT_SITE_SETTINGS.researchMindset),
    availabilityNote: String(row.availability_note ?? DEFAULT_SITE_SETTINGS.availabilityNote),
    seoTitle: String(row.seo_title ?? DEFAULT_SITE_SETTINGS.seoTitle),
    seoDescription: String(row.seo_description ?? DEFAULT_SITE_SETTINGS.seoDescription),
  };
}

function mapTimeline(row: Record<string, unknown>): TimelineEntry {
  return {
    id: String(row.id),
    sortOrder: Number(row.sort_order ?? 0),
    label: String(row.label),
    cycle: String(row.cycle),
    status: (row.status as TimelineEntry["status"]) ?? "future",
    specialization: row.specialization ? String(row.specialization) : null,
    note: row.note ? String(row.note) : null,
  };
}

function mapContact(row: Record<string, unknown>): ContactLink {
  return {
    id: String(row.id),
    platform: String(row.platform),
    label: String(row.label),
    handle: String(row.handle ?? ""),
    url: String(row.url ?? ""),
    description: String(row.description ?? ""),
    isPrimary: Boolean(row.is_primary),
    isVisible: Boolean(row.is_visible),
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapAchievement(row: Record<string, unknown>): AchievementEntry {
  return {
    id: String(row.id),
    title: String(row.title),
    category: String(row.category ?? "milestone"),
    dateLabel: String(row.date_label ?? ""),
    description: String(row.description ?? ""),
    proofUrl: row.proof_url ? String(row.proof_url) : null,
    featured: Boolean(row.featured),
    status: (row.status as AchievementEntry["status"]) ?? "draft",
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapProject(row: Record<string, unknown>): ProjectEntry {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: (row.category as ProjectEntry["category"]) ?? "personal",
    summary: String(row.summary ?? ""),
    bodyMarkdown: String(row.body_markdown ?? ""),
    technologies: Array.isArray(row.technologies) ? row.technologies.map(String) : [],
    githubUrl: row.github_url ? String(row.github_url) : null,
    demoUrl: row.demo_url ? String(row.demo_url) : null,
    docsUrl: row.docs_url ? String(row.docs_url) : null,
    coverImage: row.cover_image ? String(row.cover_image) : null,
    galleryUrls: Array.isArray(row.gallery_urls) ? row.gallery_urls.map(String) : [],
    projectDate: String(row.project_date ?? ""),
    projectStatus: (row.project_status as ProjectEntry["projectStatus"]) ?? "in-progress",
    featured: Boolean(row.featured),
    status: (row.status as ProjectEntry["status"]) ?? "draft",
  };
}

function mapWriteupCategory(row: Record<string, unknown>): WriteupCategory {
  return {
    slug: String(row.slug),
    name: String(row.name),
    description: String(row.description ?? ""),
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapWriteup(row: Record<string, unknown>): WriteupEntry {
  const body = String(row.body_markdown ?? "");
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    platform: String(row.platform ?? ""),
    challengeName: String(row.challenge_name ?? ""),
    category: String(row.category ?? "web"),
    difficulty: (row.difficulty as WriteupEntry["difficulty"]) ?? "unrated",
    publishedDate: String(row.published_date ?? ""),
    summary: String(row.summary ?? ""),
    bodyMarkdown: body,
    coverImage: row.cover_image ? String(row.cover_image) : null,
    tags: Array.isArray(row.tags) ? row.tags.map(String) : [],
    referenceLinks: Array.isArray(row.reference_links)
      ? (row.reference_links as { label: string; url: string }[])
      : [],
    featured: Boolean(row.featured),
    status: (row.status as WriteupEntry["status"]) ?? "draft",
    readingTimeMinutes: estimateReadingTime(body),
  };
}

export {
  mapAchievement,
  mapContact,
  mapProject,
  mapSettings,
  mapTimeline,
  mapWriteup,
  mapWriteupCategory,
};

/**
 * Loads public site content from Supabase (RLS-enforced published-only reads),
 * gracefully falling back to honest empty baselines (zero fabricated entries)
 * if Supabase is not yet configured.
 */
export async function getPublicBundle(): Promise<PublicBundle> {
  const configured = isSupabaseConfigured();
  const client = createPublicSupabaseClient();

  if (!configured || !client) {
    return {
      settings: DEFAULT_SITE_SETTINGS,
      timeline: DEFAULT_TIMELINE,
      contacts: [],
      achievements: [],
      projects: [],
      writeupCategories: DEFAULT_WRITEUP_CATEGORIES,
      writeups: [],
      backendConfigured: false,
    };
  }

  try {
    const [
      settingsRes,
      timelineRes,
      contactsRes,
      achievementsRes,
      projectsRes,
      categoriesRes,
      writeupsRes,
    ] = await Promise.all([
      client.from("site_settings").select("*").eq("id", "main").maybeSingle(),
      client.from("timeline_entries").select("*").order("sort_order", { ascending: true }),
      client.from("contact_links").select("*").eq("is_visible", true).order("sort_order", { ascending: true }),
      client.from("achievements").select("*").eq("status", "published").order("sort_order", { ascending: true }),
      client.from("projects").select("*").eq("status", "published").order("featured", { ascending: false }).order("created_at", { ascending: false }),
      client.from("writeup_categories").select("*").order("sort_order", { ascending: true }),
      client.from("writeups").select("*").eq("status", "published").order("featured", { ascending: false }).order("published_date", { ascending: false }),
    ]);

    return {
      settings: mapSettings(settingsRes.data as Record<string, unknown> | null),
      timeline: timelineRes.data?.length
        ? timelineRes.data.map((r) => mapTimeline(r as Record<string, unknown>))
        : DEFAULT_TIMELINE,
      contacts: (contactsRes.data ?? []).map((r) => mapContact(r as Record<string, unknown>)),
      achievements: (achievementsRes.data ?? []).map((r) => mapAchievement(r as Record<string, unknown>)),
      projects: (projectsRes.data ?? []).map((r) => mapProject(r as Record<string, unknown>)),
      writeupCategories: categoriesRes.data?.length
        ? categoriesRes.data.map((r) => mapWriteupCategory(r as Record<string, unknown>))
        : DEFAULT_WRITEUP_CATEGORIES,
      writeups: (writeupsRes.data ?? []).map((r) => mapWriteup(r as Record<string, unknown>)),
      backendConfigured: true,
    };
  } catch {
    return {
      settings: DEFAULT_SITE_SETTINGS,
      timeline: DEFAULT_TIMELINE,
      contacts: [],
      achievements: [],
      projects: [],
      writeupCategories: DEFAULT_WRITEUP_CATEGORIES,
      writeups: [],
      backendConfigured: true,
    };
  }
}

export async function getPublishedProjectBySlug(slug: string): Promise<ProjectEntry | null> {
  const client = createPublicSupabaseClient();
  if (!client) return null;
  const { data } = await client
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  return data ? mapProject(data as Record<string, unknown>) : null;
}

export async function getPublishedWriteupBySlug(slug: string): Promise<WriteupEntry | null> {
  const client = createPublicSupabaseClient();
  if (!client) return null;
  const { data } = await client
    .from("writeups")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  return data ? mapWriteup(data as Record<string, unknown>) : null;
}

export async function getPublicSearchIndex(): Promise<SearchDocument[]> {
  const bundle = await getPublicBundle();
  const pages: SearchDocument[] = [
    { id: "pg-home", title: "Home — THE RATYVERSE", subtitle: "Entrance & overview", href: "/", kind: "page", tags: ["home", "r4t3dj", "ratyverse"] },
    { id: "pg-about", title: "About / Identity", subtitle: "Who R4T3DJ is & research mindset", href: "/about", kind: "page", tags: ["about", "identity", "r4t3dj"] },
    { id: "pg-projects", title: "Projects & Research", subtitle: "Personal, cybersecurity, CTF & research work", href: "/projects", kind: "page", tags: ["projects", "research", "ctf"] },
    { id: "pg-writeups", title: "Writeups", subtitle: "Independent technical publication & CTF archive", href: "/writeups", kind: "page", tags: ["writeups", "ctf", "web", "crypto", "osint", "forensics"] },
    { id: "pg-timeline", title: "Academic Timeline", subtitle: "5-year preparatory & security engineering cycle", href: "/#timeline", kind: "page", tags: ["timeline", "academic", "security"] },
    { id: "pg-contact", title: "Contact", subtitle: "External profiles & direct channels", href: "/contact", kind: "page", tags: ["contact", "github", "linkedin", "email"] },
  ];

  const writeups: SearchDocument[] = bundle.writeups.map((w) => ({
    id: w.id,
    title: w.title,
    subtitle: `${w.category.toUpperCase()} · ${w.difficulty}${w.platform ? ` · ${w.platform}` : ""}`,
    href: `/writeups/${w.slug}`,
    kind: "writeup",
    tags: [w.category, w.platform, ...w.tags].filter(Boolean),
  }));

  const projects: SearchDocument[] = bundle.projects.map((p) => ({
    id: p.id,
    title: p.title,
    subtitle: `${p.category} · ${p.summary.slice(0, 72)}`,
    href: `/projects/${p.slug}`,
    kind: "project",
    tags: [p.category, ...p.technologies],
  }));

  return [...pages, ...writeups, ...projects];
}
