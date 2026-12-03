import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "My Games" };

export default function Page() {
  return (
    <PagePlaceholder
      title="My Games"
      description="Your scores and achievements."
      steps={[
    "See your best score in each game",
    "Compare with the leaderboard",      ]}
    />
  );
}
