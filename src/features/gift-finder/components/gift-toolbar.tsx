import { LayoutGridIcon, ListIcon, SearchIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { giftFinderHref, type GiftFilters, type GiftView } from "../search-params";
import { GIFT_FILTER_FORM_ID } from "./gift-filters";
import { SortSelect } from "./sort-select";

const VIEWS: { value: GiftView; label: string; icon: typeof ListIcon }[] = [
  { value: "grid", label: "Grid view", icon: LayoutGridIcon },
  { value: "list", label: "List view", icon: ListIcon },
];

export function GiftToolbar({ filters }: { filters: GiftFilters }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/85 p-2 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white dark:bg-card dark:ring-white/10">
      <label className="relative min-w-52 flex-1">
        <span className="sr-only">Search for gifts</span>
        <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-foreground/60" />
        <input
          type="search"
          name="q"
          form={GIFT_FILTER_FORM_ID}
          defaultValue={filters.q}
          maxLength={80}
          placeholder="Search for gifts..."
          className="h-10 w-full rounded-full bg-white pr-4 pl-10 text-sm shadow-sm ring-1 ring-black/5 outline-none placeholder:text-foreground/50 focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-white/10"
        />
      </label>

      <SortSelect form={GIFT_FILTER_FORM_ID} defaultValue={filters.sort} />

      <div role="group" aria-label="Layout" className="flex gap-1">
        {VIEWS.map(({ value, label, icon: Icon }) => {
          const active = filters.view === value;
          return (
            <Link
              key={value}
              href={giftFinderHref(filters, { view: value })}
              scroll={false}
              aria-label={label}
              aria-current={active ? "true" : undefined}
              className={cn(
                "grid size-10 place-items-center rounded-xl transition-colors",
                active
                  ? "bg-festive-green text-white shadow-sm"
                  : "bg-white text-foreground ring-1 ring-black/5 hover:bg-festive-green/10 dark:bg-white/10",
              )}
            >
              <Icon aria-hidden className="size-4.5" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
