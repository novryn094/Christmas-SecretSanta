"use client";

import { UserIcon, UserPlusIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TABS = [
  { href: ROUTES.signIn, label: "Sign In", icon: UserIcon },
  { href: ROUTES.signUp, label: "Sign Up", icon: UserPlusIcon },
] as const;

export function AuthTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Account" className="grid grid-cols-2 rounded-full bg-muted/70 p-1 ring-1 ring-black/5 dark:bg-white/5">
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-12 items-center justify-center gap-2.5 rounded-full text-base font-semibold transition-colors sm:h-14 sm:text-lg",
              active
                ? "bg-festive-green text-white shadow-md shadow-festive-green/30"
                : "text-foreground hover:bg-white/80 dark:hover:bg-white/10",
            )}
          >
            <Icon aria-hidden className={cn("size-5 sm:size-6", active && "fill-current")} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
