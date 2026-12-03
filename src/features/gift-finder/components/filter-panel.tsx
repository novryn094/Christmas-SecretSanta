"use client";

import { SlidersHorizontalIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The filter sidebar. Always open on large screens; a show/hide toggle on smaller ones. */
export function FilterPanel({
  header,
  activeCount,
  children,
}: {
  header: ReactNode;
  activeCount: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <aside
      aria-labelledby="gift-filters-title"
      className="self-start rounded-2xl bg-white/85 p-4 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white lg:sticky lg:top-20 dark:bg-card dark:ring-white/10"
    >
      <div className="flex items-center gap-2">
        {header}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="gift-filter-fields"
          className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-full bg-festive-green/10 px-3.5 text-sm font-semibold text-festive-green lg:hidden"
        >
          <SlidersHorizontalIcon aria-hidden className="size-4" />
          {open ? "Hide" : "Show"}
          {activeCount > 0 && (
            <span className="grid size-5 place-items-center rounded-full bg-festive-green text-xs text-white">
              {activeCount}
            </span>
          )}
        </button>
      </div>
      <div id="gift-filter-fields" className={cn(open ? "block" : "hidden", "lg:block")}>
        {children}
      </div>
    </aside>
  );
}
