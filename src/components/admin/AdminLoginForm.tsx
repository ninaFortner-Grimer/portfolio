"use client";

import { Lock, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";
import { loginAdminAction, type ActionResult } from "@/app/admin/actions";

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(
    loginAdminAction,
    null,
  );

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="admin-email" className="text-xs font-medium text-[var(--text-secondary)]">
          Owner Email
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-xl border border-[var(--border-hairline)] bg-[rgba(4,9,20,0.88)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-electric)] focus:outline-none"
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="admin-password" className="text-xs font-medium text-[var(--text-secondary)]">
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full rounded-xl border border-[var(--border-hairline)] bg-[rgba(4,9,20,0.88)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-electric)] focus:outline-none"
        />
      </div>

      {state && !state.ok ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[rgba(204,112,130,0.4)] bg-[rgba(204,112,130,0.12)] px-3.5 py-2.5 text-xs text-[#f0bcc6]"
        >
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{state.message}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--accent-electric)] bg-[var(--accent-electric)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--accent-electric-bright)] disabled:opacity-60"
      >
        <Lock className="h-4 w-4" />
        {pending ? "Verifying session..." : "Sign in to Owner Mode"}
      </button>

      <p className="text-center text-xs text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--accent-ice)]">
          ← Return to public site
        </Link>
      </p>
    </form>
  );
}
