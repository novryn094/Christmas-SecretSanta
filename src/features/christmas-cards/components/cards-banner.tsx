import { ArrowRightIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/lib/constants";

export function CardsBanner() {
  return (
    <section aria-labelledby="cards-banner-title" className="mx-auto max-w-[96rem] px-4 pt-12 pb-4 sm:px-6">
      <div className="relative grid items-center gap-4 overflow-hidden rounded-3xl bg-white/70 px-6 py-6 text-center shadow-[0_8px_24px_-12px_rgb(0_0_0/0.2)] ring-1 ring-white md:grid-cols-[auto_1fr_auto_auto] md:py-2 md:pl-0 dark:bg-card dark:ring-white/10">
        <Image src="/images/cards/banner-left.webp" alt="" width={330} height={104} className="fade-x hidden w-64 md:block lg:w-80" />
        <div>
          <h2 id="cards-banner-title" className="flex items-center justify-center gap-3 text-2xl font-bold sm:text-3xl">
            <StarIcon aria-hidden className="hidden size-5 fill-festive-gold text-festive-gold lg:block" />
            Share the Magic of Christmas
            <StarIcon aria-hidden className="hidden size-5 fill-festive-gold text-festive-gold lg:block" />
          </h2>
          <p className="mt-1 text-foreground/80">Send your greetings and spread joy this holiday season!</p>
        </div>
        <Link
          href={`${ROUTES.cards}#templates`}
          className="mx-auto inline-flex h-11 items-center gap-1.5 rounded-full border-2 border-festive-green bg-white px-5 font-semibold text-festive-green transition-colors hover:bg-festive-green hover:text-white dark:bg-transparent"
        >
          Browse More Cards <ArrowRightIcon aria-hidden className="size-4" />
        </Link>
        <Image src="/images/cards/banner-reindeer.webp" alt="" width={130} height={109} className="fade-soft hidden w-28 md:block" />
      </div>
    </section>
  );
}
