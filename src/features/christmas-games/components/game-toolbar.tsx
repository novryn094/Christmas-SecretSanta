import { SearchIcon } from "lucide-react";
import Form from "next/form";
import Link from "next/link";

import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { GAME_CATEGORIES } from "../options";
import { gamesHref, type GameFilters } from "../search-params";

const chip =
  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium whitespace-nowrap shadow-sm ring-1 transition-colors";
const chipIdle = "bg-white text-foreground ring-black/5 hover:bg-festive-green/10 dark:bg-white/10";
const chipActive = "bg-festive-green font-semibold text-white ring-festive-green";

export function GameToolbar({ filters }: { filters: GameFilters }) {
  const href = (category: GameFilters["category"]) => `${gamesHref(filters, { category })}#games`;
  const chips = [{ slug: null, name: "All Games", emoji: "⭐" }, ...GAME_CATEGORIES];

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white/70 p-2 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.2)] ring-1 ring-white lg:flex-row lg:items-center dark:bg-card dark:ring-white/10">
      <nav aria-label="Game categories" className="min-w-0 flex-1">
        <ul className="flex gap-2 overflow-x-auto p-0.5 [scrollbar-width:none]">
          {chips.map((c) => {
            const active = filters.category === c.slug;
            return (
              <li key={c.slug ?? "all"}>
                <Link
                  href={href(c.slug)}
                  scroll={false}
                  aria-current={active ? "page" : undefined}
                  className={cn(chip, active ? chipActive : chipIdle)}
                >
                  <span aria-hidden>{c.emoji}</span> {c.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Form action={ROUTES.games} scroll={false} role="search" className="lg:w-72">
        {filters.category && <input type="hidden" name="category" value={filters.category} />}
        <label className="relative block">
          <span className="sr-only">Search games</span>
          <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-foreground/60" />
          <input
            type="search"
            name="q"
            defaultValue={filters.q}
            maxLength={60}
            placeholder="Search games..."
            className="h-10 w-full rounded-full bg-white pr-4 pl-10 text-sm shadow-sm ring-1 ring-black/5 outline-none placeholder:text-foreground/50 focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-white/10"
          />
        </label>
      </Form>
    </div>
  );
}
