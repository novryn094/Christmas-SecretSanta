import { NextResponse, type NextRequest } from "next/server";

import { ROUTES } from "@/lib/constants";
import { safeNextPath } from "@/lib/redirects";
import { createClient } from "@/lib/supabase/server";

// Email confirmation, password-reset and Google/Apple/Microsoft sign-ins land
// here with a one-time code that is swapped for a session.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = safeNextPath(searchParams.get("next"), ROUTES.dashboard);
  const failTo = (error: string) => {
    const url = new URL(next === ROUTES.resetPassword ? ROUTES.forgotPassword : ROUTES.signIn, origin);
    url.searchParams.set("error", error);
    return NextResponse.redirect(url);
  };

  // The provider sends ?error=... when someone cancels or the app is misconfigured.
  if (searchParams.get("error")) return failTo("oauth-failed");
  if (!code) return failTo("link-expired");

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
  } catch (error) {
    console.error("Auth callback failed", error);
  }

  return failTo("link-expired");
}
