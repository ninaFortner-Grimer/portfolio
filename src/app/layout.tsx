import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublicSearchIndex } from "@/lib/content/repository";
import "@/styles/globals.css";

/**
 * Self-hosted variable fonts via next/font/local.
 * Permanently resolves the prior next/font/google production build failure
 * while keeping --font-space-grotesk, --font-inter, and --font-jetbrains-mono
 * properly defined, preloaded, and zero-layout-shift.
 */
const spaceGrotesk = localFont({
  src: "../fonts/space-grotesk.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://ratyverse.example").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "R4T3DJ — THE RATYVERSE",
    template: "%s · R4T3DJ",
  },
  description:
    "The personal digital universe of R4T3DJ — computer science, cybersecurity, technical writeups, projects, and research.",
  openGraph: {
    title: "R4T3DJ — THE RATYVERSE",
    description:
      "Some answers are hidden in the questions never asked. Cybersecurity, computer science, writeups, and projects.",
    type: "website",
    siteName: "THE RATYVERSE",
  },
  twitter: {
    card: "summary_large_image",
    title: "R4T3DJ — THE RATYVERSE",
    description:
      "Cybersecurity, computer science, technical writeups, projects, and creative exploration.",
  },
  alternates: {
    canonical: "/",
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const searchDocs = await getPublicSearchIndex();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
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
