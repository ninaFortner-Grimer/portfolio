import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TIMELINE,
  DEFAULT_WRITEUP_CATEGORIES,
} from "@/lib/content/defaults";
import {
  mapAchievement,
  mapContact,
  mapProject,
  mapSettings,
  mapTimeline,
  mapWriteup,
  mapWriteupCategory,
} from "@/lib/content/repository";
import { checkAdminAuth, createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Owner Mode",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const auth = await checkAdminAuth();
  if (!auth.configured || !auth.authenticated || !auth.authorized) {
    redirect("/admin/login");
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) redirect("/admin/login");

  const [sRes, tRes, cRes, aRes, pRes, catRes, wRes] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", "main").maybeSingle(),
    supabase.from("timeline_entries").select("*").order("sort_order", { ascending: true }),
    supabase.from("contact_links").select("*").order("sort_order", { ascending: true }),
    supabase.from("achievements").select("*").order("sort_order", { ascending: true }),
    supabase.from("projects").select("*").order("created_at", { ascending: false }),
    supabase.from("writeup_categories").select("*").order("sort_order", { ascending: true }),
    supabase.from("writeups").select("*").order("created_at", { ascending: false }),
  ]);

  return (
    <AdminDashboard
      ownerEmail={auth.email ?? ""}
      initialSettings={sRes.data ? mapSettings(sRes.data as Record<string, unknown>) : DEFAULT_SITE_SETTINGS}
      initialTimeline={
        tRes.data?.length
          ? tRes.data.map((r) => mapTimeline(r as Record<string, unknown>))
          : DEFAULT_TIMELINE
      }
      initialContacts={(cRes.data ?? []).map((r) => mapContact(r as Record<string, unknown>))}
      initialAchievements={(aRes.data ?? []).map((r) => mapAchievement(r as Record<string, unknown>))}
      initialProjects={(pRes.data ?? []).map((r) => mapProject(r as Record<string, unknown>))}
      initialCategories={
        catRes.data?.length
          ? catRes.data.map((r) => mapWriteupCategory(r as Record<string, unknown>))
          : DEFAULT_WRITEUP_CATEGORIES
      }
      initialWriteups={(wRes.data ?? []).map((r) => mapWriteup(r as Record<string, unknown>))}
    />
  );
}
