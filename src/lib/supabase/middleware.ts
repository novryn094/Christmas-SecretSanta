import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { GUEST_ONLY_PATHS, PROTECTED_PATH_PREFIXES, ROUTES } from "@/lib/constants";
import { getSupabaseEnv, isDashboardPreview } from "@/lib/env";
import { applySessionPreference, SESSION_ONLY_COOKIE } from "@/lib/supabase/session-preference";
import type { Database } from "@/types/database.types";

/**
 * Refreshes the Supabase session cookie on every request and redirects
 * signed-out visitors away from dashboard routes. Called from src/proxy.ts.
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const { url, key } = getSupabaseEnv();
  const supabase = createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        const sessionOnly = request.cookies.get(SESSION_ONLY_COOKIE)?.value === "1";
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, applySessionPreference(value, options, sessionOnly)),
        );
        Object.entries(headers ?? {}).forEach(([key, value]) =>
          response.headers.set(key, value),
        );
      },
    },
  });

  // Do not run code between createServerClient and getClaims().
  const { data } = await supabase.auth.getClaims();
  const isSignedIn = Boolean(data?.claims);

  const { pathname } = request.nextUrl;
  const matches = (prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

  // Keep any refreshed session cookies when sending the visitor elsewhere.
  const redirectTo = (target: string, params: Record<string, string> = {}) => {
    const url = request.nextUrl.clone();
    url.pathname = target;
    url.search = "";
    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
    const redirect = NextResponse.redirect(url);
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  };

  if (!isSignedIn && !isDashboardPreview() && PROTECTED_PATH_PREFIXES.some(matches)) {
    return redirectTo(ROUTES.signIn, { next: pathname });
  }

  // The reset page only works with the session created by the email link.
  if (!isSignedIn && matches(ROUTES.resetPassword)) {
    return redirectTo(ROUTES.forgotPassword);
  }

  if (isSignedIn && GUEST_ONLY_PATHS.some(matches)) {
    return redirectTo(ROUTES.dashboard);
  }

  return response;
}
