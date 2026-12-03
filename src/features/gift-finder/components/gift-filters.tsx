import { ChevronDownIcon, SearchIcon } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import type { ReactNode } from "react";

import { greenPill } from "@/components/christmas/pill";
import { LogoMark } from "@/components/layout/logo";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { BUDGET_MAX, GIFT_CATEGORIES, GIFT_RECIPIENTS } from "../options";
import { BudgetRange } from "./budget-range";
import { FilterPanel } from "./filter-panel";
import { giftFinderHref, type GiftFilters } from "../search-params";

/** The toolbar's search box and sort menu submit this form too, through their `form` attribute. */
export const GIFT_FILTER_FORM_ID = "gift-filters";

export function GiftFilterPanel({ filters, activeCount }: { filters: GiftFilters; activeCount: number }) {
  return (
    <FilterPanel
      activeCount={activeCount}
      header={
        <>
          <LogoMark className="h-7" />
          <h2 id="gift-filters-title" className="text-xl font-bold">
            Filter Gifts
          </h2>
        </>
      }
    >
      <Form id={GIFT_FILTER_FORM_ID} action={ROUTES.gifts} scroll={false} className="mt-3">
        <input type="hidden" name="view" value={filters.view} />

        <FilterGroup title="Category">
          <Choice name="category" value="" emoji="🎁" label="All Categories" checked={!filters.category} />
          {GIFT_CATEGORIES.map((c) => (
            <Choice key={c.slug} name="category" value={c.slug} emoji={c.emoji} label={c.name} checked={filters.category === c.slug} />
          ))}
        </FilterGroup>

        <FilterGroup title="For Whom">
          <Choice name="for" value="" emoji="🎄" label="Everyone" checked={!filters.recipient} />
          {GIFT_RECIPIENTS.map((r) => (
            <Choice key={r.value} name="for" value={r.value} emoji={r.emoji} label={r.label} checked={filters.recipient === r.value} />
          ))}
        </FilterGroup>

        <FilterGroup title="Budget">
          <div className="px-1 pt-1">
            <BudgetRange defaultMin={filters.min} defaultMax={filters.max} />
          </div>
        </FilterGroup>

        <button type="submit" className={greenPill("lg", "mt-4 w-full")}>
          <SearchIcon aria-hidden className="size-4" /> Apply Filters
        </button>
        {activeCount > 0 && (
          <Link
            href={giftFinderHref({ ...filters, q: "", category: null, recipient: null, min: 0, max: BUDGET_MAX, page: 1 })}
            scroll={false}
            className="mt-2 block text-center text-sm font-semibold text-festive-green hover:underline"
          >
            Clear filters
          </Link>
        )}
      </Form>
    </FilterPanel>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details open className="group border-t border-black/5 py-2 first:border-t-0 dark:border-white/10">
      <summary className="flex cursor-pointer list-none items-center justify-between rounded-md py-1 font-sans font-bold outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDownIcon aria-hidden className="size-4 rotate-180 transition-transform group-open:rotate-0" />
      </summary>
      <fieldset className="mt-1 space-y-0.5">
        <legend className="sr-only">{title}</legend>
        {children}
      </fieldset>
    </details>
  );
}

function Choice({
  name,
  value,
  emoji,
  label,
  checked,
}: {
  name: string;
  value: string;
  emoji: string;
  label: string;
  checked: boolean;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-festive-green/5",
        "has-checked:bg-festive-green/10 has-checked:font-semibold has-checked:text-festive-green has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
      )}
    >
      <span aria-hidden className="w-5 text-center">
        {emoji}
      </span>
      <span className="flex-1">{label}</span>
      <input
        type="radio"
        name={name}
        value={value}
        defaultChecked={checked}
        className="size-4 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-black/20 bg-white outline-none transition-all checked:border-[5px] checked:border-festive-green dark:border-white/30 dark:bg-transparent"
      />
    </label>
  );
}
