import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return <PagePlaceholder title="Privacy policy" description="How SecretSanta collects, uses and protects your information." />;
}
