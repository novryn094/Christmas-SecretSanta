function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env.local.`);
  }
  return value;
}

// NEXT_PUBLIC_* values must be referenced literally so Next.js can inline them.
// Read lazily so a missing value fails at request time with a clear message,
// not while modules are being imported.
export function getSupabaseEnv() {
  return {
    url: required("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL),
    key: required(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    ),
  };
}

/** False while `.env.local` still has the example placeholder key. */
export function isSupabaseConfigured() {
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && key && !key.startsWith("replace-with"));
}

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

/**
 * Development only, while Supabase isn't set up: dashboard pages open without
 * signing in and show sample data, so they can be previewed. Never true in a
 * production build.
 */
export function isDashboardPreview() {
  return process.env.NODE_ENV === "development" && !isSupabaseConfigured();
}
