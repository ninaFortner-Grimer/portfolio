# R4T3DJ — THE RATYVERSE

Personal digital universe and portfolio of **R4T3DJ** — built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Shiki**, and **Supabase** (PostgreSQL + Auth + Storage + RLS).

> *"Some answers are hidden in the questions never asked."*

---

## Routes

### Public Mode
- `/` — Cinematic entrance, hero artwork, writeups spotlight, about preview, projects & research preview, cybersecurity achievements, concise 5-year academic timeline (`#timeline`), and contact band.
- `/about` — Identity, mindset, and approach.
- `/projects` & `/projects/[slug]` — Projects & research catalog with category filtering (`Personal`, `Cybersecurity`, `CTF`, `Experiment`, `Research`, `Creative Exploration`, `PFE`).
- `/writeups` & `/writeups/[slug]` — Independent technical publication with search, category, difficulty, and platform filters, Markdown + build-time Shiki syntax highlighting, copy buttons, references, and sticky TOC.
- `/contact` — Direct configurable external profiles & email links (no fabricated addresses).

### Owner Mode (Protected)
- `/admin/login` — Supabase Auth sign-in (shows Setup Required if env vars are not configured).
- `/admin` — Server-authorized CMS dashboard managing Writeups, Categories, Projects, Achievements, Academic Timeline, About & SEO settings, Contact Links, and image uploads.
- `/api/admin/upload` — Authenticated image upload endpoint (`JPEG`, `PNG`, `WebP`, `AVIF`, `GIF`, max `5 MB`) writing to Supabase Storage bucket `ratyverse-media`.

Legacy prototype URLs redirect cleanly via `next.config.mjs`: `/identity → /about`, `/engineering → /#timeline`, `/archive → /writeups`, `/research → /projects?category=research`.

---

## Visual & Character Assets

Located under `public/images/`:
- `character/hero-main.jpg` — Main protagonist hero illustration (short very dark brown hair, light brown eyes, soft-square black glasses, NO beauty mark, cosmic midnight/blue/violet lighting).
- `character/writeups-interface.jpg` — Consistent protagonist investigating holographic orbital panels in the archive library.
- `environments/hero-space.jpg` — Deep-space orbital observatory & ringed planet environment backdrop.
- `mascots/crypty.jpg` — Subtle obsidian-navy crystalline spider mascot used quietly as a footer Easter egg.
- `chibi/` — Reserved directory for optional future illustrated chibi stickers (e.g. `curious.png`, `amused.png`, `celebrate.png`). Pass `src="/images/chibi/..."` to `ChibiReaction` once added; by default it renders a clean vector mini-emblem with zero missing-image requests.

---

## Typography Fix (Zero Build Network Fetches)

Self-hosted variable `.woff2` fonts are stored in `src/fonts/` (`space-grotesk.woff2`, `inter.woff2`, `jetbrains-mono.woff2`) and loaded via `next/font/local` inside `src/app/layout.tsx`, defining `--font-space-grotesk`, `--font-inter`, and `--font-jetbrains-mono`. This permanently eliminates prior `next/font/google` production build failures.

---

## Setting Up Owner Mode (Supabase)

1. Create a free Supabase project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and execute [`supabase/migrations/001_ratyverse_schema.sql`](supabase/migrations/001_ratyverse_schema.sql).
3. In **Authentication → Users**, create your owner email/password account (disable public signups in Auth settings).
4. In **SQL Editor**, authorize your exact email for RLS policies:
   ```sql
   INSERT INTO public.app_admins (email) VALUES ('your-owner-email@example.com');
   ```
5. Copy `.env.example` to `.env.local` and set:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-production-domain.vercel.app
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
   ADMIN_EMAIL=your-owner-email@example.com
   ```
6. Restart the dev server or redeploy on Vercel. Visit `/admin` to sign in and publish content without touching code.

Without these variables, the public website renders safely using honest empty baselines (zero fabricated projects, writeups, achievements, or links), and `/admin` stays locked behind a Setup Required notice.

---

## Fixing the Vercel Deployment Error

If Vercel previously failed with:
> `No Output Directory named 'public' found after the Build completed.`

Fix it permanently in **Vercel → Project Settings → Build & Deployment**:
1. **Framework Preset:** `Next.js` (NOT `Other`).
2. **Build Command:** Leave default (`next build`).
3. **Output Directory:** **Leave blank / default** (toggle Override OFF — do NOT enter `public` or `.next`).
4. **Install Command:** Leave default (`npm install`).
5. **Root Directory:** Leave blank (repository root).
6. **Environment Variables:** Add `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `ADMIN_EMAIL` (server-only).

This repository also includes `vercel.json` with `{ "framework": "nextjs" }` and zero manual `outputDirectory` override.

---

## Local Commands

```powershell
npm.cmd run dev          # Local development server
npm.cmd run typecheck    # TypeScript validation
npm.cmd run lint         # ESLint check
npx.cmd vitest run       # Unit tests
npm.cmd run build        # Production build
npm.cmd run start        # Run production build locally
```
