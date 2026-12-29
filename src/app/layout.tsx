
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { contentRepo } from "@/lib/content";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "R4T3DJ — The Ratyverse",
    template: "%s · R4T3DJ",
  },
  description:
    "The personal digital universe and portfolio of R4T3DJ — Computer Science Engineering student at USDB, Algeria, developing toward Cybersecurity Engineering.",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const searchDocs = await contentRepo.getSearchIndex();

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <MotionProvider>
          <SiteHeader searchDocs={searchDocs} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
