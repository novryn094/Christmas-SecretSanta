import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = { title: "Contact us" };

export default function Page() {
  return <PagePlaceholder title="Contact us" description="Questions, ideas or a festive hello: we'd love to hear from you." />;
}
