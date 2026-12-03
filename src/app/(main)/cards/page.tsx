import type { Metadata } from "next";
import { Suspense } from "react";

import { CardsBanner } from "@/features/christmas-cards/components/cards-banner";
import { CardsHero } from "@/features/christmas-cards/components/cards-hero";
import { CreateOwnPanel } from "@/features/christmas-cards/components/create-own-panel";
import { TemplateGallery, TemplateGallerySkeleton } from "@/features/christmas-cards/components/template-gallery";
import type { CardSearchParams } from "@/features/christmas-cards/search-params";

export const metadata: Metadata = {
  title: "Christmas Cards",
  description: "Pick a Christmas card template, add your message and share it.",
};

export default function CardsPage({ searchParams }: { searchParams: CardSearchParams }) {
  return (
    <>
      <CardsHero />
      <section
        id="templates"
        aria-label="Card templates"
        className="mx-auto grid max-w-[96rem] scroll-mt-20 items-start gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_17rem] lg:gap-5"
      >
        <Suspense fallback={<TemplateGallerySkeleton />}>
          <TemplateGallery searchParams={searchParams} />
        </Suspense>
        <CreateOwnPanel />
      </section>
      <CardsBanner />
    </>
  );
}
