import type { NextRequest } from "next/server";

import { updateSession } from "@/lib/supabase/middleware";

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    // Everything except static files, image optimisation and public assets.
    "/((?!_next/static|_next/image|favicon.ico|images/|icons/|fonts/|sounds/|.*\.(?:svg|png|jpg|jpeg|gif|webp|mp3|ogg)$).*)",
  ],
};
