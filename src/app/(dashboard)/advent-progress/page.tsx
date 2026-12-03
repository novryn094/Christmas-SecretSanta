import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "Advent Progress" };

export default function Page() {
  return (
    <PagePlaceholder
      title="Advent Progress"
      description="Doors you have opened and rewards you have earned."
      steps={[
    "See which doors you have opened",
    "Track milestones and rewards",      ]}
    />
  );
}
