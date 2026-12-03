import { safeNextPath } from "@/lib/redirects";

export type AuthSearchParams = Promise<Record<string, string | string[] | undefined>>;

const NOTICES: Record<string, string> = {
  "link-expired": "That link has expired or was already used. Please try again.",
  "oauth-failed": "We couldn't sign you in with that account. Please try again or use your email.",
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

/** Reads `?next=` (where to go after signing in) and `?error=` (a notice to show). */
export async function readAuthSearchParams(searchParams: AuthSearchParams) {
  const params = await searchParams;
  const rawNext = first(params.next);
  const error = first(params.error);
  return {
    next: rawNext ? safeNextPath(rawNext) : undefined,
    notice: error ? NOTICES[error] : undefined,
  };
}
