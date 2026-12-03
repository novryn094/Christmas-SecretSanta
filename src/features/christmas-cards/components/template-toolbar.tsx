import { ChevronDownIcon, SearchIcon } from "lucide-react";
import Form from "next/form";
import Link from "next/link";

import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { CARD_CATEGORIES, VISIBLE_CATEGORY_CHIPS } from "../options";
import { cardGalleryHref, type CardFilters } from "../search-params";

const chip =
  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium whitespace-nowrap shadow-sm ring-1 transition-colors";
const chipIdle = "bg-white text-foreground ring-black/5 hover:bg-festive-green/10 dark:bg-white/10";
const chipActive = "bg-festive-green font-semibold text-white ring-festive-green";

export function TemplateToolbar({ filters }: { filters: CardFilters }) {
  const visible = CARD_CATEGORIES.slice(0, VISIBLE_CATEGORY_CHIPS);
  const more = CARD_CATEGORIES.slice(VISIBLE_CATEGORY_CHIPS);
  const activeMore = more.find((c) => c.slug === filters.category);
  const href = (category: CardFilters["category"]) => `${cardGalleryHref(filters, { category })}#templates`;

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white/70 p-2 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.2)] ring-1 ring-white lg:flex-row lg:items-center dark:bg-card dark:ring-white/10">
      <nav aria-label="Template categories" className="min-w-0 flex-1">
        {/* Scrolls sideways on small screens; the More menu sits outside the scroller so it isn't clipped. */}
        <div className="flex items-center gap-2">
          <ul className="flex min-w-0 gap-2 overflow-x-auto p-0.5 [scrollbar-width:none]">
            <li>
              <Link href={href(null)} scroll={false} aria-current={!filters.category ? "page" : undefined} className={cn(chip, !filters.category ? chipActive : chipIdle)}>
                <span aria-hidden>⭐</span> All Templates
              </Link>
            </li>
            {visible.map((c) => {
              const active = filters.category === c.slug;
              return (
                <li key={c.slug}>
                  <Link href={href(c.slug)} scroll={false} aria-current={active ? "page" : undefined} className={cn(chip, active ? chipActive : chipIdle)}>
                    <span aria-hidden>{c.emoji}</span> {c.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          {more.length > 0 && (
            <details className="group relative shrink-0">
              <summary className={cn(chip, activeMore ? chipActive : chipIdle, "cursor-pointer list-none [&::-webkit-details-marker]:hidden")}>
                {activeMore ? `${activeMore.emoji} ${activeMore.name}` : "More"}
                <ChevronDownIcon aria-hidden className="size-3.5 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="absolute right-0 z-20 mt-2 min-w-48 rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-black/5 dark:bg-card dark:ring-white/10">
                {more.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={href(c.slug)}
                      scroll={false}
                      aria-current={filters.category === c.slug ? "page" : undefined}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-festive-green/10 aria-[current=page]:font-semibold aria-[current=page]:text-festive-green"
                    >
                      <span aria-hidden>{c.emoji}</span> {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </nav>

      <Form action={ROUTES.cards} scroll={false} role="search" className="lg:w-72">
        {filters.category && <input type="hidden" name="category" value={filters.category} />}
        <label className="relative block">
          <span className="sr-only">Search cards</span>
          <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-foreground/60" />
          <input
            type="search"
            name="q"
            defaultValue={filters.q}
            maxLength={60}
            placeholder="Search cards..."
            className="h-10 w-full rounded-full bg-white pr-4 pl-10 text-sm shadow-sm ring-1 ring-black/5 outline-none placeholder:text-foreground/50 focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-white/10"
          />
        </label>
      </Form>
    </div>
  );
}
