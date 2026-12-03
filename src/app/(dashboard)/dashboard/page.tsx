import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "Your dashboard" };

export default function Page() {
  return (
    <PagePlaceholder
      title="Your dashboard"
      description="Everything you have saved on SecretSanta in one place."
      steps={[
    "See a summary of your wishlist, cards, scores, advent progress and groups",
    "Read your latest notifications",      ]}
    />
  );
}
