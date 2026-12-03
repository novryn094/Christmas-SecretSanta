import type { Metadata } from "next";

import { CategoryCards } from "@/components/explore/category-cards";
import { ExploreHero } from "@/components/explore/explore-hero";
import { ExploreHighlights } from "@/components/explore/explore-highlights";

export const metadata: Metadata = {
  title: "Explore Christmas",
  description: "Festive activities, traditions, experiences and surprises, all in one place.",
};

export default function ExplorePage() {
  return (
    <>
      <ExploreHero />
      <CategoryCards />
      <ExploreHighlights />
    </>
  );
}
