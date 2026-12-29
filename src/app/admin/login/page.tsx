import type { Metadata } from "next";
import { Lock, ServerCrash } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { ZoneShell } from "@/components/layout/ZoneShell";
import { checkAdminAuth } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Owner Login",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const auth = await checkAdminAuth();
  if (auth.configured && auth.authorized) {
    redirect("/admin");
  }

  return (
    <ZoneShell zone="admin">
      <div className="flex min-h-screen items-center justify-center px-5 py-16">
        <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[#070f21]/92 p-7 shadow-[var(--shadow-panel)] backdrop-blur-xl sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[rgba(52,125,246,0.14)] text-[var(--accent-ice)]">
              {auth.configured ? <Lock className="h-5 w-5" /> : <ServerCrash className="h-5 w-5" />}
            </span>
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--accent-ice)] uppercase">
                R4T3DJ · Owner Mode
              </p>
              <h1 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                {auth.configured ? "Private Administration" : "Backend Setup Required"}
              </h1>
            </div>
          </div>

          {auth.configured ? (
            <div className="mt-6">
              {auth.authenticated && !auth.authorized ? (
                <p className="mb-4 rounded-xl border border-[rgba(204,112,130,0.4)] bg-[rgba(204,112,130,0.12)] px-3.5 py-2.5 text-xs text-[#f0bcc6]">
                  Signed in as <strong>{auth.email}</strong>, which is not authorized as owner.
                </p>
              ) : null}
              <AdminLoginForm />
            </div>
          ) : (
            <div className="mt-6 space-y-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              <p>
                Owner Mode requires a configured Supabase backend and strict server-side
                authorization. No fake browser-only login or hardcoded password is enabled.
              </p>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[rgba(4,8,18,0.85)] p-4 font-mono-tech text-[11px] text-[var(--accent-ice-soft)]">
                <p>NEXT_PUBLIC_SUPABASE_URL</p>
                <p>NEXT_PUBLIC_SUPABASE_ANON_KEY</p>
                <p>ADMIN_EMAIL</p>
              </div>
              <p className="text-[var(--text-muted)]">
                Run <code>supabase/migrations/001_ratyverse_schema.sql</code> in Supabase SQL
                Editor, insert your email into <code>app_admins</code>, create your user in
                Supabase Auth, and set the variables above in <code>.env.local</code> or Vercel.
              </p>
              <Link
                href="/"
                className="inline-block rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--accent-ice)] hover:bg-[rgba(52,125,246,0.12)]"
              >
                ← Return to public site
              </Link>
            </div>
          )}
        </div>
      </div>
    </ZoneShell>
  );
}
