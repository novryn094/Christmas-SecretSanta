import Link from "next/link";

import { greenPill, ghostPill } from "@/components/christmas/pill";
import { signOut } from "@/features/authentication/actions";
import { getCurrentUser } from "@/features/authentication/queries";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Sign-in buttons for guests, name and sign-out for members. Reads the session. */
export async function HeaderAccount() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <>
        <Link href={ROUTES.signIn} className={ghostPill()}>
          Sign In
        </Link>
        <Link href={ROUTES.signUp} className={greenPill()}>
          Sign Up
        </Link>
      </>
    );
  }

  return (
    <>
      <Link
        href={ROUTES.dashboard}
        className={cn(ghostPill(), "max-w-44 gap-2 py-1 pl-1")}
        aria-label={`${user.displayName}, open your dashboard`}
      >
        {user.avatarUrl ? (
          // Avatars come from any OAuth provider's host, so skip next/image's domain allow-list.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatarUrl} alt="" referrerPolicy="no-referrer" className="size-7 shrink-0 rounded-full object-cover" />
        ) : (
          <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-festive-red text-xs font-bold text-white">
            {initials(user.displayName)}
          </span>
        )}
        <span className="hidden truncate sm:inline">{user.displayName}</span>
      </Link>
      <form action={signOut}>
        <button type="submit" className={greenPill()}>
          Sign Out
        </button>
      </form>
    </>
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? parts[0][0] + parts.at(-1)![0] : (parts[0] ?? "?").slice(0, 2);
  return letters.toUpperCase();
}

export function HeaderAccountFallback() {
  return <div aria-hidden className="h-9 w-36 animate-pulse rounded-full bg-white/60 dark:bg-white/10" />;
}
