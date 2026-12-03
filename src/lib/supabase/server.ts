import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import { getSupabaseEnv } from "@/lib/env";
import { applySessionPreference, SESSION_ONLY_COOKIE } from "@/lib/supabase/session-preference";
import type { Database } from "@/types/database.types";

/** Supabase client for Server Components, Server Actions and Route Handlers. */
export async function createClient() {
  const cookieStore = await cookies();

  const { url, key } = getSupabaseEnv();

  return createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          const sessionOnly = cookieStore.get(SESSION_ONLY_COOKIE)?.value === "1";
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, applySessionPreference(value, options, sessionOnly)),
          );
        } catch {
          // Called from a Server Component, where cookies are read-only.
          // The proxy refreshes the session, so this is safe to ignore.
        }
      },
    },
  });
}
