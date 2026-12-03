import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "My Wishlist" };

export default function Page() {
  return (
    <PagePlaceholder
      title="My Wishlist"
      description="Gifts you have saved from the Gift Finder."
      steps={[
    "See your saved gifts",
    "Add notes and set priorities",
    "Remove gifts you no longer want",      ]}
    />
  );
}
