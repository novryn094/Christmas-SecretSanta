import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { giftFinderHref, type GiftFilters } from "../search-params";

/** Page numbers to show: the first, the last and the current one with its neighbours. */
function pageList(current: number, count: number): (number | "gap")[] {
  const pages = new Set([1, count, current - 1, current, current + 1].filter((p) => p >= 1 && p <= count));
  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((page, i) => (i > 0 && page - sorted[i - 1] > 1 ? ["gap" as const, page] : [page]));
}

const pageClass = "grid size-9 place-items-center rounded-full text-sm font-semibold transition-colors";

export function GiftPagination({ filters, pageCount }: { filters: GiftFilters; pageCount: number }) {
  if (pageCount <= 1) return null;
  const href = (page: number) => `${giftFinderHref(filters, { page })}#gift-finder`;
  const current = Math.min(filters.page, pageCount);

  return (
    <nav aria-label="Gift pages" className="mt-6 flex items-center justify-center gap-1.5">
      {current > 1 && (
        <Link href={href(current - 1)} aria-label="Previous page" className={cn(pageClass, "hover:bg-white/70 dark:hover:bg-white/10")}>
          <ArrowLeftIcon aria-hidden className="size-4" />
        </Link>
      )}
      {pageList(current, pageCount).map((page, i) =>
        page === "gap" ? (
          <span key={`gap-${i}`} aria-hidden className="px-1 text-foreground/60">
            …
          </span>
        ) : (
          <Link
            key={page}
            href={href(page)}
            aria-label={`Page ${page}`}
            aria-current={page === current ? "page" : undefined}
            className={cn(
              pageClass,
              page === current
                ? "bg-festive-green text-white shadow-[0_4px_14px_-4px] shadow-festive-green/60"
                : "hover:bg-white/70 dark:hover:bg-white/10",
            )}
          >
            {page}
          </Link>
        ),
      )}
      {current < pageCount && (
        <Link href={href(current + 1)} aria-label="Next page" className={cn(pageClass, "hover:bg-white/70 dark:hover:bg-white/10")}>
          <ArrowRightIcon aria-hidden className="size-4" />
        </Link>
      )}
    </nav>
  );
}
