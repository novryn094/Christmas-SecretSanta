import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "Secret Santa" };

export default function Page() {
  return (
    <PagePlaceholder
      title="Secret Santa"
      description="Organise a gift exchange: invite people, set a budget and draw names fairly."
      steps={[
    "Create an exchange with a budget and deadline",
    "Invite people by email or share the invite code",
    "Draw names once at least 3 people have joined",
    "Everyone sees only who they are buying for, plus that person's wishlist",      ]}
    />
  );
}
