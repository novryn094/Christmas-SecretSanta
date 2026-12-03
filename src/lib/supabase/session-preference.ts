import type { CookieOptions } from "@supabase/ssr";

/**
 * Set to "1" when someone signs in with "Remember me" unticked. While it is
 * present, Supabase's auth cookies are written without an expiry, so the
 * browser drops them when it closes.
 */
export const SESSION_ONLY_COOKIE = "ss_session_only";

export function applySessionPreference(
  value: string,
  options: CookieOptions | undefined,
  sessionOnly: boolean,
): CookieOptions | undefined {
  // Deletions (empty value / maxAge 0) must keep their expiry to take effect.
  if (!sessionOnly || !value) return options;
  const rest = { ...options };
  delete rest.maxAge;
  delete rest.expires;
  return rest;
}
