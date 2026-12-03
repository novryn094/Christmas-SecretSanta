import { redirect } from "next/navigation";

import { getCurrentUser } from "@/features/authentication/queries";
import { ROUTES } from "@/lib/constants";
import { isDashboardPreview } from "@/lib/env";

/**
 * Server-side guard for dashboard pages. The proxy already redirects guests;
 * this is the second check. Render inside a <Suspense> boundary.
 */
export async function RequireSignedIn({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user && !isDashboardPreview()) redirect(ROUTES.signIn);
  return <>{children}</>;
}
