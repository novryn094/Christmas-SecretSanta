import type { Metadata } from "next";
import { Suspense } from "react";

import { GiftBanner } from "@/features/gift-finder/components/gift-banner";
import { GiftFinder, GiftFinderSkeleton } from "@/features/gift-finder/components/gift-finder";
import { GiftHero } from "@/features/gift-finder/components/gift-hero";
import type { GiftSearchParams } from "@/features/gift-finder/search-params";

export const metadata: Metadata = {
  title: "Gift Finder",
  description: "Search Christmas gift ideas by category, who they're for and your budget.",
};

export default function GiftsPage({ searchParams }: { searchParams: GiftSearchParams }) {
  return (
    <>
      <GiftHero />
      <section
        id="gift-finder"
        aria-label="Find gifts"
        className="mx-auto grid max-w-[96rem] scroll-mt-20 gap-4 px-4 sm:px-6 lg:grid-cols-[15.5rem_1fr] lg:gap-5"
      >
        <Suspense fallback={<GiftFinderSkeleton />}>
          <GiftFinder searchParams={searchParams} />
        </Suspense>
      </section>
      <GiftBanner />
    </>
  );
}
