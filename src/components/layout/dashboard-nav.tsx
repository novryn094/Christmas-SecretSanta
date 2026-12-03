"use client";

import {
  CalendarCheckIcon,
  CircleHelpIcon,
  Gamepad2Icon,
  HeartIcon,
  LayoutDashboardIcon,
  MailIcon,
  SettingsIcon,
  UserRoundIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { DASHBOARD_NAV, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICONS: Record<(typeof DASHBOARD_NAV)[number]["href"], { icon: LucideIcon; color: string }> = {
  [ROUTES.dashboard]: { icon: LayoutDashboardIcon, color: "text-amber-600" },
  [ROUTES.profile]: { icon: UserRoundIcon, color: "text-festive-green" },
  [ROUTES.wishlist]: { icon: HeartIcon, color: "fill-current text-festive-red" },
  [ROUTES.myCards]: { icon: MailIcon, color: "text-festive-red" },
  [ROUTES.myGames]: { icon: Gamepad2Icon, color: "text-festive-green" },
  [ROUTES.adventProgress]: { icon: CalendarCheckIcon, color: "text-festive-red" },
  [ROUTES.myGroups]: { icon: UsersIcon, color: "text-blue-600" },
  [ROUTES.settings]: { icon: SettingsIcon, color: "text-neutral-600 dark:text-neutral-300" },
  [ROUTES.contact]: { icon: CircleHelpIcon, color: "text-blue-600" },
};

/** Dashboard links: a column on wide screens, a scrolling row on phones. */
export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Your account" className="-mx-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0">
      <ul className="flex gap-1.5 lg:flex-col lg:gap-1">
        {DASHBOARD_NAV.map((item) => {
          const active = pathname === item.href;
          const { icon: Icon, color } = ICONS[item.href];
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:py-2.5 lg:text-[0.95rem]",
                  active
                    ? "bg-festive-green text-white shadow-[0_4px_14px_-4px] shadow-festive-green/60"
                    : "bg-white/70 hover:bg-festive-green/10 lg:bg-transparent dark:bg-white/5 lg:dark:bg-transparent",
                )}
              >
                <Icon aria-hidden className={cn("size-5 shrink-0", active ? "text-white" : color)} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
