import { ArrowRightIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { LogoMark } from "@/components/layout/logo";
import { EXPLORE_HIGHLIGHTS } from "@/features/explore/data";
import { cn } from "@/lib/utils";

export function ExploreHighlights() {
  return (
    <section aria-labelledby="highlights-title" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex items-center gap-3">
        <LogoMark className="h-8 shrink-0" />
        <h2 id="highlights-title" className="text-2xl font-bold sm:text-3xl">
          Christmas Highlights
        </h2>
        <span aria-hidden className="hidden flex-1 items-center gap-2 sm:flex md:max-w-64">
          <span className="h-px flex-1 bg-festive-gold/60" />
          <StarIcon className="size-5 fill-festive-gold text-festive-gold" />
          <span className="h-px flex-1 bg-festive-gold/60" />
        </span>
        <Link
          href="/#features"
          className="ml-auto inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-festive-green hover:underline sm:text-base"
        >
          View All <ArrowRightIcon aria-hidden className="size-4" />
        </Link>
      </div>

      <ul className="mt-6 grid gap-4 lg:grid-cols-3">
        {EXPLORE_HIGHLIGHTS.map((item) => (
          <li
            key={item.title}
            className={cn(
              "grid grid-cols-[45%_1fr] overflow-hidden rounded-2xl bg-gradient-to-r shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white dark:from-card dark:to-card dark:ring-white/10",
              item.tint,
            )}
          >
            <Image
              src={item.image}
              alt=""
              width={item.size[0]}
              height={item.size[1]}
              sizes="(min-width: 1024px) 15vw, 45vw"
              className="h-full w-full object-cover"
            />
            <div className="flex flex-col items-start gap-2 p-4 sm:p-5">
              <span className={cn("rounded-full px-3 py-0.5 text-xs font-semibold sm:text-sm", item.badgeClass)}>
                {item.badge}
              </span>
              <h3 className="text-2xl leading-tight font-bold sm:text-[1.7rem]">{item.title}</h3>
              <p className="text-sm text-foreground/85">{item.text}</p>
              <Link href={item.href} className={greenPill("md", "mt-auto whitespace-nowrap")}>
                {item.cta} <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
