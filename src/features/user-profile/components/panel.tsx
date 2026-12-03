import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const panelClass =
  "rounded-2xl bg-white/85 p-5 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white backdrop-blur-sm dark:bg-card dark:ring-white/10";

export const viewAllClass =
  "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-sm font-semibold text-festive-green outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50";

type Props = { id: string; icon: ReactNode; title: string; action?: ReactNode; className?: string; children: ReactNode };

/** A white card with an icon heading and an optional link or control on the right. */
export function Panel({ id, icon, title, action, className, children }: Props) {
  return (
    <section aria-labelledby={id} className={cn(panelClass, className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-black/5 pb-3 dark:border-white/10">
        <h2 id={id} className="flex items-center gap-2.5 text-xl font-bold">
          {icon}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function ViewAllLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={viewAllClass} aria-label={label}>
      View All <ArrowRightIcon aria-hidden className="size-4" />
    </Link>
  );
}
