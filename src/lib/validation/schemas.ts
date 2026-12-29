import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((v) => (v && v.length > 0 ? v : null))
  .refine(
    (v) => v === null || /^https?:\/\//i.test(v) || v.startsWith("/"),
    "URL must start with https://, http://, or /",
  );

export const safeSlugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2)
  .max(96)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only.");

export const siteSettingsSchema = z.object({
  handle: z.string().trim().min(1).max(40),
  universeName: z.string().trim().min(1).max(60),
  heroTagline: z.string().trim().min(1).max(180),
  heroIntro: z.string().trim().max(400),
  aboutHeadline: z.string().trim().max(160),
  aboutBody: z.string().trim().max(2400),
  researchMindset: z.string().trim().max(800),
  availabilityNote: z.string().trim().max(300),
  seoTitle: z.string().trim().min(1).max(120),
  seoDescription: z.string().trim().max(260),
});

export const timelineEntrySchema = z.object({
  id: z.string().uuid().optional(),
  sortOrder: z.coerce.number().int().min(0).max(999),
  label: z.string().trim().min(1).max(80),
  cycle: z.string().trim().min(1).max(80),
  status: z.enum(["completed", "current", "future"]),
  specialization: z.string().trim().max(80).optional().nullable(),
  note: z.string().trim().max(240).optional().nullable(),
});

export const contactLinkSchema = z.object({
  id: z.string().uuid().optional(),
  platform: z.string().trim().min(1).max(40),
  label: z.string().trim().min(1).max(60),
  handle: z.string().trim().max(120),
  url: z
    .string()
    .trim()
    .max(300)
    .refine(
      (v) => v === "" || /^https?:\/\//i.test(v) || /^mailto:/i.test(v),
      "URL must start with https://, http://, or mailto:",
    ),
  description: z.string().trim().max(220),
  isPrimary: z.boolean(),
  isVisible: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

export const achievementSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1).max(160),
  category: z.string().trim().min(1).max(60),
  dateLabel: z.string().trim().max(60),
  description: z.string().trim().max(800),
  proofUrl: optionalUrl,
  featured: z.boolean(),
  status: z.enum(["draft", "published"]),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

export const projectSchema = z.object({
  id: z.string().uuid().optional(),
  slug: safeSlugSchema,
  title: z.string().trim().min(1).max(160),
  category: z.enum([
    "personal",
    "cybersecurity",
    "ctf",
    "experiment",
    "research",
    "creative",
    "pfe",
  ]),
  summary: z.string().trim().min(1).max(400),
  bodyMarkdown: z.string().max(40000),
  technologies: z.array(z.string().trim().min(1).max(40)).max(24),
  githubUrl: optionalUrl,
  demoUrl: optionalUrl,
  docsUrl: optionalUrl,
  coverImage: optionalUrl,
  galleryUrls: z.array(z.string().trim().min(1)).max(12).default([]),
  projectDate: z.string().trim().max(40),
  projectStatus: z.enum(["planning", "in-progress", "completed", "archived"]),
  featured: z.boolean(),
  status: z.enum(["draft", "published"]),
});

export const writeupCategorySchema = z.object({
  slug: safeSlugSchema,
  name: z.string().trim().min(1).max(60),
  description: z.string().trim().max(240),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

export const referenceLinkSchema = z.object({
  label: z.string().trim().min(1).max(120),
  url: z.string().trim().refine((v) => /^https?:\/\//i.test(v), "Must be http(s) URL"),
});

export const writeupSchema = z.object({
  id: z.string().uuid().optional(),
  slug: safeSlugSchema,
  title: z.string().trim().min(1).max(180),
  platform: z.string().trim().max(80),
  challengeName: z.string().trim().max(120),
  category: safeSlugSchema,
  difficulty: z.enum(["easy", "medium", "hard", "insane", "unrated"]),
  publishedDate: z.string().trim().max(40),
  summary: z.string().trim().min(1).max(400),
  bodyMarkdown: z.string().max(80000),
  coverImage: optionalUrl,
  tags: z.array(z.string().trim().min(1).max(40)).max(20),
  referenceLinks: z.array(referenceLinkSchema).max(20).default([]),
  featured: z.boolean(),
  status: z.enum(["draft", "published"]),
});

export const ALLOWED_IMAGE_MIME = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
] as const;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export function parseCsvList(input: string): string[] {
  return input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}
