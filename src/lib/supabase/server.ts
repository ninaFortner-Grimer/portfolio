import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim(),
  );
}

/**
 * Lightweight public read-only client (uses anon key + RLS policies).
 * Safe for Server Components and static prerendering without cookies().
 */
export function createPublicSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Cookie-backed SSR client for authenticated Owner Mode (/admin) & Server Actions.
 */
export async function createServerSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  const cookieStore = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component where setting cookies is disallowed; middleware refreshes.
        }
      },
    },
  });
}

export interface AdminAuthCheck {
  configured: boolean;
  authenticated: boolean;
  authorized: boolean;
  email: string | null;
  reason?: string;
}

/**
 * Strict server-side authorization gate for Owner Mode.
 * Requires:
 *  1) Supabase environment configured
 *  2) Valid authenticated session verified via supabase.auth.getUser() (not getSession)
 *  3) ADMIN_EMAIL configured and matching user's verified email (case-insensitive)
 */
export async function checkAdminAuth(): Promise<AdminAuthCheck> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      authenticated: false,
      authorized: false,
      email: null,
      reason:
        "Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY) are not configured.",
    };
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) {
    return {
      configured: false,
      authenticated: false,
      authorized: false,
      email: null,
      reason: "ADMIN_EMAIL is not configured on the server.",
    };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return {
      configured: false,
      authenticated: false,
      authorized: false,
      email: null,
      reason: "Unable to initialize Supabase server client.",
    };
  }

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user?.email) {
    return {
      configured: true,
      authenticated: false,
      authorized: false,
      email: null,
    };
  }

  const userEmail = data.user.email.toLowerCase();
  if (userEmail !== adminEmail) {
    return {
      configured: true,
      authenticated: true,
      authorized: false,
      email: data.user.email,
      reason: "Signed-in account is not authorized as the Ratyverse owner.",
    };
  }

  return {
    configured: true,
    authenticated: true,
    authorized: true,
    email: data.user.email,
  };
}
