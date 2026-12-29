"use client";

import {
  BookOpen,
  Calendar,
  Eye,
  FolderKanban,
  LayoutDashboard,
  Link2,
  LogOut,
  Plus,
  Save,
  Settings,
  Tag,
  Trash2,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  deleteAchievementAction,
  deleteContactLinkAction,
  deleteProjectAction,
  deleteTimelineEntryAction,
  deleteWriteupAction,
  deleteWriteupCategoryAction,
  logoutAdminAction,
  saveAchievementAction,
  saveContactLinkAction,
  saveProjectAction,
  saveSiteSettingsAction,
  saveTimelineEntryAction,
  saveWriteupAction,
  saveWriteupCategoryAction,
  type ActionResult,
} from "@/app/admin/actions";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { parseCsvList, slugifyTitle } from "@/lib/validation/schemas";
import type {
  AchievementEntry,
  ContactLink,
  DifficultyLevel,
  ProjectCategory,
  ProjectEntry,
  ProjectLifecycle,
  SiteSettings,
  TimelineEntry,
  TimelineStatus,
  WriteupCategory,
  WriteupEntry,
} from "@/types/ratyverse";

type AdminTab =
  | "overview"
  | "writeups"
  | "categories"
  | "projects"
  | "achievements"
  | "timeline"
  | "settings"
  | "contacts";

interface AdminProps {
  ownerEmail: string;
  initialSettings: SiteSettings;
  initialTimeline: TimelineEntry[];
  initialContacts: ContactLink[];
  initialAchievements: AchievementEntry[];
  initialProjects: ProjectEntry[];
  initialCategories: WriteupCategory[];
  initialWriteups: WriteupEntry[];
}

const INPUT_CLS =
  "w-full rounded-xl border border-[var(--border-hairline)] bg-[rgba(4,9,20,0.9)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-electric)] focus:outline-none";

const TABS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "writeups", label: "Writeups", icon: BookOpen },
  { id: "categories", label: "Categories", icon: Tag },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "timeline", label: "Timeline", icon: Calendar },
  { id: "settings", label: "About & SEO", icon: Settings },
  { id: "contacts", label: "Contacts", icon: Link2 },
];

export function AdminDashboard(props: AdminProps) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [toast, setToast] = useState<ActionResult | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

  const [settings, setSettings] = useState<SiteSettings>(props.initialSettings);
  const [timeline, setTimeline] = useState<TimelineEntry[]>(props.initialTimeline);
  const [contacts, setContacts] = useState<ContactLink[]>(props.initialContacts);
  const [achievements, setAchievements] = useState<AchievementEntry[]>(props.initialAchievements);
  const [projects, setProjects] = useState<ProjectEntry[]>(props.initialProjects);
  const [categories, setCategories] = useState<WriteupCategory[]>(props.initialCategories);
  const [writeups, setWriteups] = useState<WriteupEntry[]>(props.initialWriteups);

  const notify = (res: ActionResult) => {
    setToast(res);
    if (res.ok) router.refresh();
    window.setTimeout(() => setToast(null), 3500);
  };

  /* --- Writeup Editor State --- */
  const emptyWriteup = (): WriteupEntry & { tagsCsv: string; refsText: string } => ({
    id: "",
    slug: "",
    title: "",
    platform: "",
    challengeName: "",
    category: categories[0]?.slug ?? "web",
    difficulty: "medium",
    publishedDate: new Date().toISOString().slice(0, 10),
    summary: "",
    bodyMarkdown: "## Enumeration\n\n## Investigation\n\n## Solution\n\n## Key Takeaway\n",
    coverImage: "",
    tags: [],
    referenceLinks: [],
    featured: false,
    status: "draft",
    tagsCsv: "",
    refsText: "",
  });
  const [wuForm, setWuForm] = useState(emptyWriteup);

  /* --- Project Editor State --- */
  const emptyProject = (): ProjectEntry & { techCsv: string } => ({
    id: "",
    slug: "",
    title: "",
    category: "cybersecurity",
    summary: "",
    bodyMarkdown: "## Overview\n\n## Architecture\n\n## Lessons Learned\n",
    technologies: [],
    githubUrl: "",
    demoUrl: "",
    docsUrl: "",
    coverImage: "",
    galleryUrls: [],
    projectDate: String(new Date().getFullYear()),
    projectStatus: "in-progress",
    featured: false,
    status: "draft",
    techCsv: "",
  });
  const [prForm, setPrForm] = useState(emptyProject);

  /* --- Category Form --- */
  const [catForm, setCatForm] = useState<WriteupCategory>({
    slug: "",
    name: "",
    description: "",
    sortOrder: categories.length + 1,
  });

  /* --- Achievement Form --- */
  const emptyAch = (): AchievementEntry => ({
    id: "",
    title: "",
    category: "CTF",
    dateLabel: "",
    description: "",
    proofUrl: "",
    featured: false,
    status: "draft",
    sortOrder: achievements.length + 1,
  });
  const [achForm, setAchForm] = useState<AchievementEntry>(emptyAch);

  /* --- Timeline Form --- */
  const emptyTl = (): TimelineEntry => ({
    id: "",
    sortOrder: timeline.length + 1,
    label: "",
    cycle: "Engineering Cycle",
    status: "future",
    specialization: "Security",
    note: "",
  });
  const [tlForm, setTlForm] = useState<TimelineEntry>(emptyTl);

  /* --- Contact Form --- */
  const emptyContact = (): ContactLink => ({
    id: "",
    platform: "GitHub",
    label: "GitHub",
    handle: "",
    url: "",
    description: "",
    isPrimary: true,
    isVisible: true,
    sortOrder: contacts.length + 1,
  });
  const [cntForm, setCntForm] = useState<ContactLink>(emptyContact);

  return (
    <div className="min-h-screen bg-[#040814] text-[var(--text-primary)]">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#060d1f]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-base font-semibold tracking-[0.06em]">
              R4T3DJ
            </span>
            <span className="rounded-full border border-[rgba(52,125,246,0.4)] bg-[rgba(52,125,246,0.14)] px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.1em] text-[var(--accent-ice-soft)] uppercase">
              Owner Mode
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="hidden text-[var(--text-muted)] sm:inline">{props.ownerEmail}</span>
            <Link
              href="/"
              className="rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
            >
              View Public Site
            </Link>
            <form action={logoutAdminAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 text-[var(--text-secondary)] hover:border-[rgba(204,112,130,0.45)] hover:text-[#f0bcc6]"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      {toast ? (
        <div
          role="status"
          className={`fixed right-5 bottom-5 z-50 rounded-xl border px-4 py-3 text-xs font-medium shadow-[var(--shadow-panel)] ${
            toast.ok
              ? "border-[rgba(88,176,179,0.5)] bg-[#0b1f27] text-[#a6ecee]"
              : "border-[rgba(204,112,130,0.5)] bg-[#261019] text-[#f2bcc7]"
          }`}
        >
          {toast.message}
        </div>
      ) : null}

      <div className="mx-auto grid max-w-[1360px] gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[220px_1fr]">
        {/* Sidebar Tabs */}
        <nav aria-label="Admin sections" className="flex flex-wrap gap-1.5 lg:flex-col">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setPreviewMode(false);
                }}
                className={`inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition ${
                  active
                    ? "border border-[var(--border-electric)] bg-[rgba(52,125,246,0.16)] text-[var(--accent-ice-soft)]"
                    : "border border-transparent text-[var(--text-secondary)] hover:bg-[rgba(166,203,255,0.06)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </nav>

        {/* Active Workspace */}
        <main className="min-w-0 space-y-6">
          {/* OVERVIEW */}
          {tab === "overview" ? (
            <div className="space-y-6">
              <h1 className="font-display text-2xl font-bold">Dashboard Overview</h1>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Writeups", total: writeups.length, pub: writeups.filter((w) => w.status === "published").length },
                  { label: "Projects", total: projects.length, pub: projects.filter((p) => p.status === "published").length },
                  { label: "Achievements", total: achievements.length, pub: achievements.filter((a) => a.status === "published").length },
                  { label: "Contact Links", total: contacts.length, pub: contacts.filter((c) => c.isVisible).length },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5"
                  >
                    <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold">{stat.total}</p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {stat.pub} published / visible
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-6 text-xs leading-relaxed text-[var(--text-secondary)]">
                All mutations execute through server-verified Next.js Server Actions backed by
                Supabase PostgreSQL with Row Level Security. Visitors only see{" "}
                <strong className="text-[var(--text-primary)]">published</strong> content.
              </div>
            </div>
          ) : null}

          {/* WRITEUPS MANAGER */}
          {tab === "writeups" ? (
            <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
              <div className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">Writeups ({writeups.length})</h2>
                  <button
                    type="button"
                    onClick={() => {
                      setWuForm(emptyWriteup());
                      setPreviewMode(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--accent-ice)]"
                  >
                    <Plus className="h-3.5 w-3.5" /> New
                  </button>
                </div>
                <ul className="divide-y divide-[var(--border-hairline)]">
                  {writeups.length === 0 ? (
                    <li className="py-6 text-center text-xs text-[var(--text-muted)]">No writeups yet.</li>
                  ) : (
                    writeups.map((w) => (
                      <li key={w.id} className="flex items-center justify-between gap-2 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            setWuForm({
                              ...w,
                              coverImage: w.coverImage ?? "",
                              tagsCsv: w.tags.join(", "),
                              refsText: w.referenceLinks.map((r) => `${r.label}|${r.url}`).join("\n"),
                            })
                          }
                          className="min-w-0 text-left"
                        >
                          <p className="truncate text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-ice)]">
                            {w.title}
                          </p>
                          <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                            {w.status} · {w.category} · {w.difficulty}
                          </p>
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${w.title}`}
                          onClick={async () => {
                            const res = await deleteWriteupAction(w.id);
                            notify(res);
                            if (res.ok) setWriteups((prev) => prev.filter((x) => x.id !== w.id));
                          }}
                          className="rounded p-1.5 text-[var(--text-muted)] hover:text-[#f0a8b6]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>

              <div className="space-y-4 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">
                    {wuForm.id ? "Edit Writeup" : "New Writeup"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setPreviewMode((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1 text-xs text-[var(--accent-ice-soft)]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {previewMode ? "Editor" : "Preview"}
                  </button>
                </div>

                {previewMode ? (
                  <div className="raty-prose min-h-[320px] rounded-xl border border-[var(--border-hairline)] bg-[#050a16] p-5">
                    <h1>{wuForm.title || "Untitled Writeup"}</h1>
                    <p>{wuForm.summary}</p>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{wuForm.bodyMarkdown}</ReactMarkdown>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        className={INPUT_CLS}
                        placeholder="Title"
                        value={wuForm.title}
                        onChange={(e) =>
                          setWuForm((f) => ({
                            ...f,
                            title: e.target.value,
                            slug: f.id ? f.slug : slugifyTitle(e.target.value),
                          }))
                        }
                      />
                      <input
                        className={INPUT_CLS}
                        placeholder="url-slug"
                        value={wuForm.slug}
                        onChange={(e) => setWuForm((f) => ({ ...f, slug: e.target.value }))}
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-4">
                      <input
                        className={INPUT_CLS}
                        placeholder="Platform (e.g. CTFtime)"
                        value={wuForm.platform}
                        onChange={(e) => setWuForm((f) => ({ ...f, platform: e.target.value }))}
                      />
                      <input
                        className={INPUT_CLS}
                        placeholder="Challenge name"
                        value={wuForm.challengeName}
                        onChange={(e) => setWuForm((f) => ({ ...f, challengeName: e.target.value }))}
                      />
                      <select
                        className={INPUT_CLS}
                        value={wuForm.category}
                        onChange={(e) => setWuForm((f) => ({ ...f, category: e.target.value }))}
                      >
                        {categories.map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <select
                        className={INPUT_CLS}
                        value={wuForm.difficulty}
                        onChange={(e) =>
                          setWuForm((f) => ({ ...f, difficulty: e.target.value as DifficultyLevel }))
                        }
                      >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                        <option value="insane">Insane</option>
                        <option value="unrated">Unrated</option>
                      </select>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        className={INPUT_CLS}
                        type="date"
                        value={wuForm.publishedDate}
                        onChange={(e) => setWuForm((f) => ({ ...f, publishedDate: e.target.value }))}
                      />
                      <input
                        className={INPUT_CLS}
                        placeholder="Tags (comma-separated)"
                        value={wuForm.tagsCsv}
                        onChange={(e) => setWuForm((f) => ({ ...f, tagsCsv: e.target.value }))}
                      />
                    </div>
                    <input
                      className={INPUT_CLS}
                      placeholder="Short summary"
                      value={wuForm.summary}
                      onChange={(e) => setWuForm((f) => ({ ...f, summary: e.target.value }))}
                    />
                    <ImageUploadField
                      label="Cover Image"
                      folder="writeups"
                      value={wuForm.coverImage ?? ""}
                      onChange={(url) => setWuForm((f) => ({ ...f, coverImage: url }))}
                    />
                    <textarea
                      rows={10}
                      className={`${INPUT_CLS} font-mono-tech`}
                      placeholder="Writeup Markdown body..."
                      value={wuForm.bodyMarkdown}
                      onChange={(e) => setWuForm((f) => ({ ...f, bodyMarkdown: e.target.value }))}
                    />
                    <textarea
                      rows={2}
                      className={`${INPUT_CLS} font-mono-tech`}
                      placeholder="References (one per line: Label|https://...)"
                      value={wuForm.refsText}
                      onChange={(e) => setWuForm((f) => ({ ...f, refsText: e.target.value }))}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-4 text-xs">
                        <label className="inline-flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={wuForm.featured}
                            onChange={(e) => setWuForm((f) => ({ ...f, featured: e.target.checked }))}
                          />
                          Featured
                        </label>
                        <select
                          className="rounded-lg border border-[var(--border-hairline)] bg-[#040914] px-2.5 py-1 text-xs"
                          value={wuForm.status}
                          onChange={(e) =>
                            setWuForm((f) => ({ ...f, status: e.target.value as "draft" | "published" }))
                          }
                        >
                          <option value="draft">Draft</option>
                          <option value="published">Published</option>
                        </select>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          const referenceLinks = wuForm.refsText
                            .split(/\r?\n/)
                            .map((line) => line.trim())
                            .filter(Boolean)
                            .map((line) => {
                              const [label, url] = line.split("|").map((s) => s.trim());
                              return { label: label || url, url: url || "" };
                            })
                            .filter((r) => r.url);
                          const res = await saveWriteupAction({
                            id: wuForm.id || undefined,
                            slug: wuForm.slug,
                            title: wuForm.title,
                            platform: wuForm.platform,
                            challengeName: wuForm.challengeName,
                            category: wuForm.category,
                            difficulty: wuForm.difficulty,
                            publishedDate: wuForm.publishedDate,
                            summary: wuForm.summary,
                            bodyMarkdown: wuForm.bodyMarkdown,
                            coverImage: wuForm.coverImage || null,
                            tags: parseCsvList(wuForm.tagsCsv),
                            referenceLinks,
                            featured: wuForm.featured,
                            status: wuForm.status,
                          });
                          notify(res);
                          if (res.ok && res.id) {
                            const updated: WriteupEntry = {
                              ...wuForm,
                              id: res.id,
                              tags: parseCsvList(wuForm.tagsCsv),
                              referenceLinks,
                            };
                            setWriteups((prev) => {
                              const exists = prev.some((x) => x.id === res.id);
                              return exists
                                ? prev.map((x) => (x.id === res.id ? updated : x))
                                : [updated, ...prev];
                            });
                            setWuForm((f) => ({ ...f, id: res.id! }));
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-electric)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-electric-bright)]"
                      >
                        <Save className="h-3.5 w-3.5" /> Save Writeup
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : null}

          {/* CATEGORIES MANAGER */}
          {tab === "categories" ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <h2 className="font-display text-lg font-semibold">Writeup Categories</h2>
                {categories.map((c) => (
                  <div key={c.slug} className="flex items-center justify-between border-b border-[var(--border-hairline)] py-2.5">
                    <button type="button" onClick={() => setCatForm(c)} className="text-left">
                      <p className="text-xs font-medium text-[var(--text-primary)]">{c.name}</p>
                      <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">{c.slug}</p>
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${c.name}`}
                      onClick={async () => {
                        const res = await deleteWriteupCategoryAction(c.slug);
                        notify(res);
                        if (res.ok) setCategories((prev) => prev.filter((x) => x.slug !== c.slug));
                      }}
                      className="p-1 text-[var(--text-muted)] hover:text-[#f0a8b6]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <h3 className="font-display text-base font-semibold">Add / Edit Category</h3>
                <input
                  className={INPUT_CLS}
                  placeholder="Name"
                  value={catForm.name}
                  onChange={(e) =>
                    setCatForm((f) => ({ ...f, name: e.target.value, slug: f.slug || slugifyTitle(e.target.value) }))
                  }
                />
                <input
                  className={INPUT_CLS}
                  placeholder="slug"
                  value={catForm.slug}
                  onChange={(e) => setCatForm((f) => ({ ...f, slug: e.target.value }))}
                />
                <input
                  className={INPUT_CLS}
                  placeholder="Short description"
                  value={catForm.description}
                  onChange={(e) => setCatForm((f) => ({ ...f, description: e.target.value }))}
                />
                <input
                  className={INPUT_CLS}
                  type="number"
                  placeholder="Sort order"
                  value={catForm.sortOrder}
                  onChange={(e) => setCatForm((f) => ({ ...f, sortOrder: Number(e.target.value) }))}
                />
                <button
                  type="button"
                  onClick={async () => {
                    const res = await saveWriteupCategoryAction(catForm);
                    notify(res);
                    if (res.ok) {
                      setCategories((prev) => {
                        const exists = prev.some((x) => x.slug === catForm.slug);
                        const next = exists
                          ? prev.map((x) => (x.slug === catForm.slug ? catForm : x))
                          : [...prev, catForm];
                        return next.sort((a, b) => a.sortOrder - b.sortOrder);
                      });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-electric)] px-4 py-2 text-xs font-medium text-white"
                >
                  <Save className="h-3.5 w-3.5" /> Save Category
                </button>
              </div>
            </div>
          ) : null}

          {/* PROJECTS MANAGER */}
          {tab === "projects" ? (
            <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
              <div className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">Projects ({projects.length})</h2>
                  <button
                    type="button"
                    onClick={() => setPrForm(emptyProject())}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--accent-ice)]"
                  >
                    <Plus className="h-3.5 w-3.5" /> New
                  </button>
                </div>
                <ul className="divide-y divide-[var(--border-hairline)]">
                  {projects.length === 0 ? (
                    <li className="py-6 text-center text-xs text-[var(--text-muted)]">No projects yet.</li>
                  ) : (
                    projects.map((p) => (
                      <li key={p.id} className="flex items-center justify-between gap-2 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            setPrForm({
                              ...p,
                              githubUrl: p.githubUrl ?? "",
                              demoUrl: p.demoUrl ?? "",
                              docsUrl: p.docsUrl ?? "",
                              coverImage: p.coverImage ?? "",
                              techCsv: p.technologies.join(", "),
                            })
                          }
                          className="min-w-0 text-left"
                        >
                          <p className="truncate text-xs font-medium text-[var(--text-primary)]">{p.title}</p>
                          <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                            {p.status} · {p.category}
                          </p>
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${p.title}`}
                          onClick={async () => {
                            const res = await deleteProjectAction(p.id);
                            notify(res);
                            if (res.ok) setProjects((prev) => prev.filter((x) => x.id !== p.id));
                          }}
                          className="p-1.5 text-[var(--text-muted)] hover:text-[#f0a8b6]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>

              <div className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-6">
                <h2 className="font-display text-lg font-semibold">
                  {prForm.id ? "Edit Project" : "New Project"}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    className={INPUT_CLS}
                    placeholder="Title"
                    value={prForm.title}
                    onChange={(e) =>
                      setPrForm((f) => ({
                        ...f,
                        title: e.target.value,
                        slug: f.id ? f.slug : slugifyTitle(e.target.value),
                      }))
                    }
                  />
                  <input
                    className={INPUT_CLS}
                    placeholder="url-slug"
                    value={prForm.slug}
                    onChange={(e) => setPrForm((f) => ({ ...f, slug: e.target.value }))}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <select
                    className={INPUT_CLS}
                    value={prForm.category}
                    onChange={(e) =>
                      setPrForm((f) => ({ ...f, category: e.target.value as ProjectCategory }))
                    }
                  >
                    <option value="personal">Personal</option>
                    <option value="cybersecurity">Cybersecurity</option>
                    <option value="ctf">CTF</option>
                    <option value="experiment">Experiment</option>
                    <option value="research">Research</option>
                    <option value="creative">Creative</option>
                    <option value="pfe">PFE</option>
                  </select>
                  <select
                    className={INPUT_CLS}
                    value={prForm.projectStatus}
                    onChange={(e) =>
                      setPrForm((f) => ({ ...f, projectStatus: e.target.value as ProjectLifecycle }))
                    }
                  >
                    <option value="planning">Planning</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="archived">Archived</option>
                  </select>
                  <input
                    className={INPUT_CLS}
                    placeholder="Date / Year"
                    value={prForm.projectDate}
                    onChange={(e) => setPrForm((f) => ({ ...f, projectDate: e.target.value }))}
                  />
                </div>
                <input
                  className={INPUT_CLS}
                  placeholder="Summary"
                  value={prForm.summary}
                  onChange={(e) => setPrForm((f) => ({ ...f, summary: e.target.value }))}
                />
                <input
                  className={INPUT_CLS}
                  placeholder="Technologies (comma-separated)"
                  value={prForm.techCsv}
                  onChange={(e) => setPrForm((f) => ({ ...f, techCsv: e.target.value }))}
                />
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    className={INPUT_CLS}
                    placeholder="GitHub URL"
                    value={prForm.githubUrl ?? ""}
                    onChange={(e) => setPrForm((f) => ({ ...f, githubUrl: e.target.value }))}
                  />
                  <input
                    className={INPUT_CLS}
                    placeholder="Live Demo URL"
                    value={prForm.demoUrl ?? ""}
                    onChange={(e) => setPrForm((f) => ({ ...f, demoUrl: e.target.value }))}
                  />
                  <input
                    className={INPUT_CLS}
                    placeholder="Docs URL"
                    value={prForm.docsUrl ?? ""}
                    onChange={(e) => setPrForm((f) => ({ ...f, docsUrl: e.target.value }))}
                  />
                </div>
                <ImageUploadField
                  label="Cover Image"
                  folder="projects"
                  value={prForm.coverImage ?? ""}
                  onChange={(url) => setPrForm((f) => ({ ...f, coverImage: url }))}
                />
                <textarea
                  rows={8}
                  className={`${INPUT_CLS} font-mono-tech`}
                  placeholder="Project Markdown details..."
                  value={prForm.bodyMarkdown}
                  onChange={(e) => setPrForm((f) => ({ ...f, bodyMarkdown: e.target.value }))}
                />
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-4 text-xs">
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={prForm.featured}
                        onChange={(e) => setPrForm((f) => ({ ...f, featured: e.target.checked }))}
                      />
                      Featured
                    </label>
                    <select
                      className="rounded-lg border border-[var(--border-hairline)] bg-[#040914] px-2.5 py-1 text-xs"
                      value={prForm.status}
                      onChange={(e) =>
                        setPrForm((f) => ({ ...f, status: e.target.value as "draft" | "published" }))
                      }
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await saveProjectAction({
                        id: prForm.id || undefined,
                        slug: prForm.slug,
                        title: prForm.title,
                        category: prForm.category,
                        summary: prForm.summary,
                        bodyMarkdown: prForm.bodyMarkdown,
                        technologies: parseCsvList(prForm.techCsv),
                        githubUrl: prForm.githubUrl || null,
                        demoUrl: prForm.demoUrl || null,
                        docsUrl: prForm.docsUrl || null,
                        coverImage: prForm.coverImage || null,
                        galleryUrls: prForm.galleryUrls,
                        projectDate: prForm.projectDate,
                        projectStatus: prForm.projectStatus,
                        featured: prForm.featured,
                        status: prForm.status,
                      });
                      notify(res);
                      if (res.ok && res.id) {
                        const updated: ProjectEntry = {
                          ...prForm,
                          id: res.id,
                          technologies: parseCsvList(prForm.techCsv),
                        };
                        setProjects((prev) =>
                          prev.some((x) => x.id === res.id)
                            ? prev.map((x) => (x.id === res.id ? updated : x))
                            : [updated, ...prev],
                        );
                        setPrForm((f) => ({ ...f, id: res.id! }));
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-electric)] px-4 py-2 text-xs font-medium text-white"
                  >
                    <Save className="h-3.5 w-3.5" /> Save Project
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* ACHIEVEMENTS */}
          {tab === "achievements" ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">Achievements</h2>
                  <button
                    type="button"
                    onClick={() => setAchForm(emptyAch())}
                    className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--accent-ice)]"
                  >
                    + New
                  </button>
                </div>
                {achievements.map((a) => (
                  <div key={a.id} className="flex items-center justify-between border-b border-[var(--border-hairline)] py-2.5">
                    <button type="button" onClick={() => setAchForm(a)} className="text-left">
                      <p className="text-xs font-medium">{a.title}</p>
                      <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        {a.status} · {a.dateLabel}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await deleteAchievementAction(a.id);
                        notify(res);
                        if (res.ok) setAchievements((prev) => prev.filter((x) => x.id !== a.id));
                      }}
                      className="p-1 text-[var(--text-muted)] hover:text-[#f0a8b6]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <h3 className="font-display text-base font-semibold">Add / Edit Achievement</h3>
                <input className={INPUT_CLS} placeholder="Title" value={achForm.title} onChange={(e) => setAchForm((f) => ({ ...f, title: e.target.value }))} />
                <div className="grid grid-cols-2 gap-2">
                  <input className={INPUT_CLS} placeholder="Category" value={achForm.category} onChange={(e) => setAchForm((f) => ({ ...f, category: e.target.value }))} />
                  <input className={INPUT_CLS} placeholder="Date label" value={achForm.dateLabel} onChange={(e) => setAchForm((f) => ({ ...f, dateLabel: e.target.value }))} />
                </div>
                <textarea rows={3} className={INPUT_CLS} placeholder="Description" value={achForm.description} onChange={(e) => setAchForm((f) => ({ ...f, description: e.target.value }))} />
                <input className={INPUT_CLS} placeholder="Proof URL (optional)" value={achForm.proofUrl ?? ""} onChange={(e) => setAchForm((f) => ({ ...f, proofUrl: e.target.value }))} />
                <div className="flex items-center justify-between pt-1 text-xs">
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-1.5">
                      <input type="checkbox" checked={achForm.featured} onChange={(e) => setAchForm((f) => ({ ...f, featured: e.target.checked }))} />
                      Featured
                    </label>
                    <select className="rounded-lg border border-[var(--border-hairline)] bg-[#040914] px-2 py-1" value={achForm.status} onChange={(e) => setAchForm((f) => ({ ...f, status: e.target.value as "draft" | "published" }))}>
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await saveAchievementAction({ ...achForm, id: achForm.id || undefined, proofUrl: achForm.proofUrl || null });
                      notify(res);
                      if (res.ok && res.id) {
                        const updated = { ...achForm, id: res.id };
                        setAchievements((prev) =>
                          prev.some((x) => x.id === res.id) ? prev.map((x) => (x.id === res.id ? updated : x)) : [...prev, updated],
                        );
                      }
                    }}
                    className="rounded-xl bg-[var(--accent-electric)] px-4 py-2 text-xs font-medium text-white"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* TIMELINE MANAGER */}
          {tab === "timeline" ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">Academic Timeline</h2>
                  <button type="button" onClick={() => setTlForm(emptyTl())} className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--accent-ice)]">
                    + Add
                  </button>
                </div>
                {timeline.map((t) => (
                  <div key={t.id} className="flex items-center justify-between border-b border-[var(--border-hairline)] py-2.5">
                    <button type="button" onClick={() => setTlForm(t)} className="text-left">
                      <p className="text-xs font-medium">{t.label} — {t.cycle}</p>
                      <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        #{t.sortOrder} · {t.status} {t.specialization ? `· ${t.specialization}` : ""}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await deleteTimelineEntryAction(t.id);
                        notify(res);
                        if (res.ok) setTimeline((prev) => prev.filter((x) => x.id !== t.id));
                      }}
                      className="p-1 text-[var(--text-muted)] hover:text-[#f0a8b6]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <h3 className="font-display text-base font-semibold">Edit Stage</h3>
                <div className="grid grid-cols-2 gap-2">
                  <input className={INPUT_CLS} placeholder="Label (Year 1)" value={tlForm.label} onChange={(e) => setTlForm((f) => ({ ...f, label: e.target.value }))} />
                  <input className={INPUT_CLS} type="number" placeholder="Order" value={tlForm.sortOrder} onChange={(e) => setTlForm((f) => ({ ...f, sortOrder: Number(e.target.value) }))} />
                </div>
                <input className={INPUT_CLS} placeholder="Cycle (Preparatory Cycle)" value={tlForm.cycle} onChange={(e) => setTlForm((f) => ({ ...f, cycle: e.target.value }))} />
                <div className="grid grid-cols-2 gap-2">
                  <select className={INPUT_CLS} value={tlForm.status} onChange={(e) => setTlForm((f) => ({ ...f, status: e.target.value as TimelineStatus }))}>
                    <option value="completed">Completed</option>
                    <option value="current">Currently Studying</option>
                    <option value="future">Future</option>
                  </select>
                  <input className={INPUT_CLS} placeholder="Specialization (optional)" value={tlForm.specialization ?? ""} onChange={(e) => setTlForm((f) => ({ ...f, specialization: e.target.value }))} />
                </div>
                <input className={INPUT_CLS} placeholder="Optional concise note" value={tlForm.note ?? ""} onChange={(e) => setTlForm((f) => ({ ...f, note: e.target.value }))} />
                <button
                  type="button"
                  onClick={async () => {
                    const res = await saveTimelineEntryAction({ ...tlForm, id: tlForm.id || undefined });
                    notify(res);
                    if (res.ok && res.id) {
                      const updated = { ...tlForm, id: res.id };
                      setTimeline((prev) =>
                        (prev.some((x) => x.id === res.id) ? prev.map((x) => (x.id === res.id ? updated : x)) : [...prev, updated]).sort(
                          (a, b) => a.sortOrder - b.sortOrder,
                        ),
                      );
                    }
                  }}
                  className="rounded-xl bg-[var(--accent-electric)] px-4 py-2 text-xs font-medium text-white"
                >
                  Save Stage
                </button>
              </div>
            </div>
          ) : null}

          {/* ABOUT & SITE SETTINGS */}
          {tab === "settings" ? (
            <div className="space-y-4 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-6">
              <h2 className="font-display text-lg font-semibold">About, Identity &amp; SEO Settings</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input className={INPUT_CLS} placeholder="Handle" value={settings.handle} onChange={(e) => setSettings((s) => ({ ...s, handle: e.target.value }))} />
                <input className={INPUT_CLS} placeholder="Universe Name" value={settings.universeName} onChange={(e) => setSettings((s) => ({ ...s, universeName: e.target.value }))} />
              </div>
              <input className={INPUT_CLS} placeholder="Hero Tagline" value={settings.heroTagline} onChange={(e) => setSettings((s) => ({ ...s, heroTagline: e.target.value }))} />
              <textarea rows={2} className={INPUT_CLS} placeholder="Hero Intro" value={settings.heroIntro} onChange={(e) => setSettings((s) => ({ ...s, heroIntro: e.target.value }))} />
              <input className={INPUT_CLS} placeholder="About Headline" value={settings.aboutHeadline} onChange={(e) => setSettings((s) => ({ ...s, aboutHeadline: e.target.value }))} />
              <textarea rows={5} className={INPUT_CLS} placeholder="About Body (blank line for paragraphs)" value={settings.aboutBody} onChange={(e) => setSettings((s) => ({ ...s, aboutBody: e.target.value }))} />
              <textarea rows={2} className={INPUT_CLS} placeholder="Research Mindset" value={settings.researchMindset} onChange={(e) => setSettings((s) => ({ ...s, researchMindset: e.target.value }))} />
              <input className={INPUT_CLS} placeholder="Availability Note" value={settings.availabilityNote} onChange={(e) => setSettings((s) => ({ ...s, availabilityNote: e.target.value }))} />
              <div className="grid gap-3 sm:grid-cols-2">
                <input className={INPUT_CLS} placeholder="SEO Title" value={settings.seoTitle} onChange={(e) => setSettings((s) => ({ ...s, seoTitle: e.target.value }))} />
                <input className={INPUT_CLS} placeholder="SEO Description" value={settings.seoDescription} onChange={(e) => setSettings((s) => ({ ...s, seoDescription: e.target.value }))} />
              </div>
              <button
                type="button"
                onClick={async () => notify(await saveSiteSettingsAction(settings))}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-electric)] px-5 py-2.5 text-xs font-medium text-white"
              >
                <Save className="h-3.5 w-3.5" /> Save Settings
              </button>
            </div>
          ) : null}

          {/* CONTACTS MANAGER */}
          {tab === "contacts" ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">Contact Links</h2>
                  <button type="button" onClick={() => setCntForm(emptyContact())} className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--accent-ice)]">
                    + New
                  </button>
                </div>
                {contacts.map((c) => (
                  <div key={c.id} className="flex items-center justify-between border-b border-[var(--border-hairline)] py-2.5">
                    <button type="button" onClick={() => setCntForm(c)} className="text-left">
                      <p className="text-xs font-medium">{c.label}</p>
                      <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        {c.handle || c.url} · {c.isVisible ? "visible" : "hidden"}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await deleteContactLinkAction(c.id);
                        notify(res);
                        if (res.ok) setContacts((prev) => prev.filter((x) => x.id !== c.id));
                      }}
                      className="p-1 text-[var(--text-muted)] hover:text-[#f0a8b6]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[#081226] p-5">
                <h3 className="font-display text-base font-semibold">Edit Link</h3>
                <div className="grid grid-cols-2 gap-2">
                  <input className={INPUT_CLS} placeholder="Platform" value={cntForm.platform} onChange={(e) => setCntForm((f) => ({ ...f, platform: e.target.value }))} />
                  <input className={INPUT_CLS} placeholder="Label" value={cntForm.label} onChange={(e) => setCntForm((f) => ({ ...f, label: e.target.value }))} />
                </div>
                <input className={INPUT_CLS} placeholder="Handle (displayed)" value={cntForm.handle} onChange={(e) => setCntForm((f) => ({ ...f, handle: e.target.value }))} />
                <input className={INPUT_CLS} placeholder="URL (https:// or mailto:)" value={cntForm.url} onChange={(e) => setCntForm((f) => ({ ...f, url: e.target.value }))} />
                <input className={INPUT_CLS} placeholder="Description" value={cntForm.description} onChange={(e) => setCntForm((f) => ({ ...f, description: e.target.value }))} />
                <div className="flex items-center justify-between pt-1 text-xs">
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-1.5">
                      <input type="checkbox" checked={cntForm.isVisible} onChange={(e) => setCntForm((f) => ({ ...f, isVisible: e.target.checked }))} />
                      Visible
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input type="checkbox" checked={cntForm.isPrimary} onChange={(e) => setCntForm((f) => ({ ...f, isPrimary: e.target.checked }))} />
                      Primary
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await saveContactLinkAction({ ...cntForm, id: cntForm.id || undefined });
                      notify(res);
                      if (res.ok && res.id) {
                        const updated = { ...cntForm, id: res.id };
                        setContacts((prev) =>
                          prev.some((x) => x.id === res.id) ? prev.map((x) => (x.id === res.id ? updated : x)) : [...prev, updated],
                        );
                      }
                    }}
                    className="rounded-xl bg-[var(--accent-electric)] px-4 py-2 text-xs font-medium text-white"
                  >
                    Save Link
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
