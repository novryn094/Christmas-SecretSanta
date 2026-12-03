import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { EXPLORE_CATEGORIES } from "@/features/explore/data";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function CategoryCards() {
  return (
    <section id="categories" aria-label="Explore by category" className="relative mx-auto max-w-7xl scroll-mt-20 px-4 sm:px-6 lg:-mt-6">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {EXPLORE_CATEGORIES.map((category) => (
          <li key={category.slug}>
            <Link
              href={`${ROUTES.explore}/${category.slug}`}
              className={cn(
                "group flex h-full flex-col rounded-2xl bg-gradient-to-b px-4 pt-3 pb-4 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white transition-transform hover:-translate-y-1 focus-visible:ring-3 focus-visible:ring-ring/50 dark:from-card dark:to-card dark:ring-white/10",
                category.tint,
              )}
            >
              <Image
                src={category.icon}
                alt=""
                width={100}
                height={96}
                className="fade-soft mx-auto h-20 w-auto sm:h-24"
              />
              <span className="mt-2 font-sans text-sm font-bold sm:text-base">{category.title}</span>
              <span className="mt-1 flex items-center justify-between gap-2 text-xs text-foreground/75 sm:text-sm">
                {category.tagline}
                <span
                  aria-hidden
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-colors group-hover:bg-festive-green group-hover:text-white dark:bg-white/10"
                >
                  <ArrowRightIcon className="size-3.5" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
