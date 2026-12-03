import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "Santa's Workshop" };

export default function Page() {
  return (
    <PagePlaceholder
      title="Santa's Workshop"
      description="Crafts, recipes and ideas from the workshop."
      steps={[
    "Browse crafts and recipes",
    "Follow step-by-step guides",
    "Share your own creations (sign-in needed)",      ]}
    />
  );
}
