import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "About SecretSanta" };

export default function Page() {
  return <PagePlaceholder title="About SecretSanta" description="Who we are and why we built a home for Christmas fun." />;
}
