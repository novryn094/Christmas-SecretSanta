import { GiftIcon } from "lucide-react";
import Link from "next/link";

import { getCurrentUser } from "@/features/authentication/queries";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { BUDGET_MAX, GIFTS_PER_PAGE } from "../options";
import { searchGifts } from "../queries";
import { giftFinderHref, hasActiveFilters, parseGiftFilters, type GiftSearchParams } from "../search-params";
import { GiftCard } from "./gift-card";
import { GiftFilterPanel } from "./gift-filters";
import { GiftPagination } from "./gift-pagination";
import { GiftToolbar } from "./gift-toolbar";

/** Filters, toolbar, results and pages. Reads the URL and the session, so render it inside Suspense. */
export async function GiftFinder({ searchParams }: { searchParams: GiftSearchParams }) {
  const filters = parseGiftFilters(await searchParams);
  const [result, user] = await Promise.all([searchGifts(filters), getCurrentUser()]);
  const returnTo = giftFinderHref(filters);
  const activeCount = [
    filters.q,
    filters.category,
    filters.recipient,
    filters.min > 0 || filters.max < BUDGET_MAX ? "budget" : "",
  ].filter(Boolean).length;
  const first = (filters.page - 1) * GIFTS_PER_PAGE + 1;
  // Remount the inputs when the URL changes, so they show what is applied.
  const formKey = returnTo;

  return (
    <>
      <GiftFilterPanel key={`filters-${formKey}`} filters={filters} activeCount={activeCount} />

      <div className="min-w-0">
        <GiftToolbar key={`toolbar-${formKey}`} filters={filters} />

        {result.source === "sample" && (
          <p className="mt-3 rounded-xl bg-amber-50 px-4 py-2 text-sm text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:ring-amber-900">
            Showing the starter gift list because Supabase isn&apos;t connected yet.
          </p>
        )}

        <p role="status" className="sr-only">
          {result.total === 0
            ? "No gifts found"
            : `Showing gifts ${first} to ${first + result.gifts.length - 1} of ${result.total}`}
        </p>

        {result.gifts.length === 0 ? (
          <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl bg-white/85 px-6 py-14 text-center ring-1 ring-white dark:bg-card dark:ring-white/10">
            <GiftIcon aria-hidden className="size-10 text-festive-red" />
            <h3 className="text-2xl font-bold">No gifts match those filters</h3>
            <p className="text-foreground/75">Try another search, a different category or a bigger budget.</p>
            {hasActiveFilters(filters) || filters.page > 1 ? (
              <Link href={ROUTES.gifts} scroll={false} className="font-semibold text-festive-green hover:underline">
                Clear filters
              </Link>
            ) : null}
          </div>
        ) : (
          <ul
            className={cn(
              "mt-4 grid gap-3 sm:gap-4",
              filters.view === "list" ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5",
            )}
          >
            {result.gifts.map((gift, i) => (
              <li key={gift.id} className="grid">
                <GiftCard
                  gift={gift}
                  view={filters.view}
                  saved={result.savedIds.has(gift.id)}
                  signedIn={Boolean(user)}
                  returnTo={returnTo}
                  priority={i < 2}
                />
              </li>
            ))}
          </ul>
        )}

        <GiftPagination filters={filters} pageCount={result.pageCount} />
      </div>
    </>
  );
}

export function GiftFinderSkeleton() {
  return (
    <>
      <div aria-hidden className="h-[34rem] animate-pulse rounded-2xl bg-white/60 max-lg:h-16 dark:bg-white/10" />
      <div aria-hidden className="min-w-0">
        <div className="h-14 animate-pulse rounded-2xl bg-white/60 dark:bg-white/10" />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {Array.from({ length: GIFTS_PER_PAGE }, (_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-2xl bg-white/60 dark:bg-white/10" />
          ))}
        </div>
      </div>
    </>
  );
}
