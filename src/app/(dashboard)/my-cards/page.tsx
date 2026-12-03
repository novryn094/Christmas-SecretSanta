import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "My Cards" };

export default function Page() {
  return (
    <PagePlaceholder
      title="My Cards"
      description="Cards you have made."
      steps={[
    "See your saved cards",
    "Edit, download or share them",
    "Turn a share link on or off",      ]}
    />
  );
}
