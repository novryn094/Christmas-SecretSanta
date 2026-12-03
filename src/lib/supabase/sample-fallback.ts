import "server-only";

import { isSupabaseConfigured } from "@/lib/env";

/**
 * Runs a database read, or returns the feature's starter data when Supabase
 * isn't set up yet (or, in development only, isn't reachable). Production
 * errors are thrown so they surface instead of quietly showing sample data.
 */
export async function withSampleFallback<T extends object>(
  label: string,
  read: () => Promise<T>,
  sample: () => T,
): Promise<T & { source: "database" | "sample" }> {
  if (!isSupabaseConfigured()) return { ...sample(), source: "sample" };
  try {
    return { ...(await read()), source: "database" };
  } catch (error) {
    if (process.env.NODE_ENV !== "development") throw error;
    console.warn(`${label}: Supabase unavailable, showing starter data.`, error);
    return { ...sample(), source: "sample" };
  }
}

/** Escapes `%`, `_` and `\` so a search term is matched literally by ILIKE. */
export const likePattern = (term: string) => `%${term.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
