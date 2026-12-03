import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "My Groups" };

export default function Page() {
  return (
    <PagePlaceholder
      title="My Groups"
      description="Your Secret Santa exchanges."
      steps={[
    "See exchanges you organise or have joined",
    "Reveal who you are buying for",
    "Add your gift preferences",      ]}
    />
  );
}
