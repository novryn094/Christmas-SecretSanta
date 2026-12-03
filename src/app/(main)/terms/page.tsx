import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "Terms of use" };

export default function Page() {
  return <PagePlaceholder title="Terms of use" description="The rules for using SecretSanta." />;
}
