import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "Settings & Notifications" };

export default function Page() {
  return (
    <PagePlaceholder
      title="Settings & Notifications"
      description="Account, notification and privacy settings."
      steps={[
    "Choose which emails you get",
    "Read and clear notifications",
    "Change your password or sign out",      ]}
    />
  );
}
