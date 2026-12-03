"use client";

import { MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { HEADER_NAV } from "@/lib/constants";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
      {HEADER_NAV.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative py-1.5 text-sm font-medium transition-colors hover:text-festive-green",
              "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-festive-green after:transition-transform",
              active ? "text-foreground after:scale-x-100" : "text-foreground/80 after:scale-x-0",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Menu button and drop-down list for screens narrower than `lg`. */
export function MobileNav({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  // The menu closes after navigating, because the stored path no longer matches.
  const open = openFor === pathname;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenFor(open ? null : pathname)}
        className="grid size-10 place-items-center rounded-full bg-white/70 shadow-sm ring-1 ring-black/5 dark:bg-white/10"
      >
        {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      {open ? (
        <div
          id="mobile-nav"
          className="absolute inset-x-4 top-full z-50 mt-2 rounded-2xl bg-white/95 p-3 shadow-xl ring-1 ring-black/5 backdrop-blur dark:bg-card/95"
        >
          <nav aria-label="Main" className="flex flex-col">
            {HEADER_NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-sm font-medium",
                    active ? "bg-secondary text-secondary-foreground" : "hover:bg-muted",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          {children ? <div className="mt-2 border-t pt-3 sm:hidden">{children}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
