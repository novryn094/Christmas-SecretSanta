"use client";

import { ChevronDownIcon } from "lucide-react";

import { GIFT_SORTS, type GiftSort } from "../options";

/** Re-runs the search as soon as a new order is picked. */
export function SortSelect({ form, defaultValue }: { form: string; defaultValue: GiftSort }) {
  return (
    <label className="relative inline-flex h-10 items-center rounded-full bg-white pr-10 pl-4 text-sm shadow-sm ring-1 ring-black/5 focus-within:ring-3 focus-within:ring-ring/50 dark:bg-white/10">
      <span className="whitespace-nowrap text-foreground/70">Sort by:</span>
      <select
        name="sort"
        form={form}
        defaultValue={defaultValue}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="absolute inset-0 w-full cursor-pointer appearance-none rounded-full bg-transparent pr-9 pl-[4.6rem] font-semibold outline-none"
      >
        {GIFT_SORTS.map((sort) => (
          <option key={sort.value} value={sort.value}>
            {sort.label}
          </option>
        ))}
      </select>
      <span aria-hidden className="invisible pl-1.5 font-semibold whitespace-nowrap">
        {GIFT_SORTS.find((s) => s.value === defaultValue)?.label}
      </span>
      <ChevronDownIcon aria-hidden className="pointer-events-none absolute right-3 size-4" />
    </label>
  );
}
