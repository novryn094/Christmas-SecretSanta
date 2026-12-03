import type { Metadata } from "next";
import { Caveat, Fraunces, Geist } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";
import { SITE_NAME } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}: celebrate Christmas together`, template: `%s · ${SITE_NAME}` },
  description:
    "Find gifts, make Christmas cards, play festive games, open the advent calendar and organise a Secret Santa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}
