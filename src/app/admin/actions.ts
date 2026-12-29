"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkAdminAuth, createServerSupabaseClient } from "@/lib/supabase/server";
import {
  achievementSchema,
  contactLinkSchema,
  projectSchema,
  siteSettingsSchema,
  timelineEntrySchema,
  writeupCategorySchema,
  writeupSchema,
} from "@/lib/validation/schemas";

export interface ActionResult {
  ok: boolean;
  message: string;
  id?: string;
}

async function requireAdminClient() {
  const auth = await checkAdminAuth();
  if (!auth.configured) {
    throw new Error("Backend is not configured. Add Supabase credentials and ADMIN_EMAIL.");
  }
  if (!auth.authenticated) {
    throw new Error("Authentication required.");
  }
  if (!auth.authorized) {
    throw new Error("Unauthorized account.");
  }
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    throw new Error("Failed to initialize database client.");
  }
  return { supabase, email: auth.email! };
}

function revalidateAll() {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/projects");
  revalidatePath("/writeups");
  revalidatePath("/contact");
  revalidatePath("/admin");
}

export async function loginAdminAction(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." };
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) {
    return { ok: false, message: "ADMIN_EMAIL is not configured on the server." };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { ok: false, message: "Supabase environment variables are missing." };
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user?.email) {
    return { ok: false, message: error?.message ?? "Invalid credentials." };
  }

  if (data.user.email.toLowerCase() !== adminEmail) {
    await supabase.auth.signOut();
    return { ok: false, message: "This account is not authorized to manage THE RATYVERSE." };
  }

  redirect("/admin");
}

export async function logoutAdminAction(): Promise<void> {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function saveSiteSettingsAction(input: unknown): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const parsed = siteSettingsSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid settings." };
    }
    const v = parsed.data;
    const { error } = await supabase.from("site_settings").upsert({
      id: "main",
      handle: v.handle,
      universe_name: v.universeName,
      hero_tagline: v.heroTagline,
      hero_intro: v.heroIntro,
      about_headline: v.aboutHeadline,
      about_body: v.aboutBody,
      research_mindset: v.researchMindset,
      availability_note: v.availabilityNote,
      seo_title: v.seoTitle,
      seo_description: v.seoDescription,
    });
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Site settings saved." };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Failed to save settings." };
  }
}

export async function saveTimelineEntryAction(input: unknown): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const parsed = timelineEntrySchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid timeline entry." };
    }
    const v = parsed.data;
    const payload = {
      sort_order: v.sortOrder,
      label: v.label,
      cycle: v.cycle,
      status: v.status,
      specialization: v.specialization || null,
      note: v.note || null,
    };
    const res = v.id
      ? await supabase.from("timeline_entries").update(payload).eq("id", v.id).select("id").single()
      : await supabase.from("timeline_entries").insert(payload).select("id").single();

    if (res.error) return { ok: false, message: res.error.message };
    revalidateAll();
    return { ok: true, message: "Timeline entry saved.", id: res.data?.id };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Failed to save timeline." };
  }
}

export async function deleteTimelineEntryAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const { error } = await supabase.from("timeline_entries").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Timeline entry removed." };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Delete failed." };
  }
}

export async function saveContactLinkAction(input: unknown): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const parsed = contactLinkSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid contact link." };
    }
    const v = parsed.data;
    const payload = {
      platform: v.platform,
      label: v.label,
      handle: v.handle,
      url: v.url,
      description: v.description,
      is_primary: v.isPrimary,
      is_visible: v.isVisible,
      sort_order: v.sortOrder,
    };
    const res = v.id
      ? await supabase.from("contact_links").update(payload).eq("id", v.id).select("id").single()
      : await supabase.from("contact_links").insert(payload).select("id").single();

    if (res.error) return { ok: false, message: res.error.message };
    revalidateAll();
    return { ok: true, message: "Contact link saved.", id: res.data?.id };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Failed to save contact." };
  }
}

export async function deleteContactLinkAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const { error } = await supabase.from("contact_links").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Contact link deleted." };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Delete failed." };
  }
}

export async function saveAchievementAction(input: unknown): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const parsed = achievementSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid achievement." };
    }
    const v = parsed.data;
    const payload = {
      title: v.title,
      category: v.category,
      date_label: v.dateLabel,
      description: v.description,
      proof_url: v.proofUrl,
      featured: v.featured,
      status: v.status,
      sort_order: v.sortOrder,
    };
    const res = v.id
      ? await supabase.from("achievements").update(payload).eq("id", v.id).select("id").single()
      : await supabase.from("achievements").insert(payload).select("id").single();

    if (res.error) return { ok: false, message: res.error.message };
    revalidateAll();
    return { ok: true, message: "Achievement saved.", id: res.data?.id };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Save failed." };
  }
}

export async function deleteAchievementAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const { error } = await supabase.from("achievements").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Achievement deleted." };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Delete failed." };
  }
}

export async function saveProjectAction(input: unknown): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const parsed = projectSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid project data." };
    }
    const v = parsed.data;
    const payload = {
      slug: v.slug,
      title: v.title,
      category: v.category,
      summary: v.summary,
      body_markdown: v.bodyMarkdown,
      technologies: v.technologies,
      github_url: v.githubUrl,
      demo_url: v.demoUrl,
      docs_url: v.docsUrl,
      cover_image: v.coverImage,
      gallery_urls: v.galleryUrls,
      project_date: v.projectDate,
      project_status: v.projectStatus,
      featured: v.featured,
      status: v.status,
    };
    const res = v.id
      ? await supabase.from("projects").update(payload).eq("id", v.id).select("id").single()
      : await supabase.from("projects").insert(payload).select("id").single();

    if (res.error) return { ok: false, message: res.error.message };
    revalidateAll();
    revalidatePath(`/projects/${v.slug}`);
    return { ok: true, message: `Project ${v.status === "published" ? "published" : "saved as draft"}.`, id: res.data?.id };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Save failed." };
  }
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Project deleted." };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Delete failed." };
  }
}

export async function saveWriteupCategoryAction(input: unknown): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const parsed = writeupCategorySchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid category." };
    }
    const v = parsed.data;
    const { error } = await supabase.from("writeup_categories").upsert({
      slug: v.slug,
      name: v.name,
      description: v.description,
      sort_order: v.sortOrder,
    });
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Category saved." };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Save failed." };
  }
}

export async function deleteWriteupCategoryAction(slug: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const { error } = await supabase.from("writeup_categories").delete().eq("slug", slug);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Category deleted." };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Delete failed." };
  }
}

export async function saveWriteupAction(input: unknown): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const parsed = writeupSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid writeup data." };
    }
    const v = parsed.data;
    const payload = {
      slug: v.slug,
      title: v.title,
      platform: v.platform,
      challenge_name: v.challengeName,
      category: v.category,
      difficulty: v.difficulty,
      published_date: v.publishedDate,
      summary: v.summary,
      body_markdown: v.bodyMarkdown,
      cover_image: v.coverImage,
      tags: v.tags,
      reference_links: v.referenceLinks,
      featured: v.featured,
      status: v.status,
    };
    const res = v.id
      ? await supabase.from("writeups").update(payload).eq("id", v.id).select("id").single()
      : await supabase.from("writeups").insert(payload).select("id").single();

    if (res.error) return { ok: false, message: res.error.message };
    revalidateAll();
    revalidatePath(`/writeups/${v.slug}`);
    return { ok: true, message: `Writeup ${v.status === "published" ? "published" : "saved as draft"}.`, id: res.data?.id };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Save failed." };
  }
}

export async function deleteWriteupAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdminClient();
    const { error } = await supabase.from("writeups").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Writeup deleted." };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Delete failed." };
  }
}
