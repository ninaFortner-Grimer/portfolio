import type { MetadataRoute } from "next";
import { getPublicBundle } from "@/lib/content/repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://ratyverse.example").replace(
    /\/$/,
    "",
  );
  const bundle = await getPublicBundle();

  const staticRoutes = ["", "/about", "/projects", "/writeups", "/contact"].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = bundle.projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const writeupRoutes = bundle.writeups.map((w) => ({
    url: `${siteUrl}/writeups/${w.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes, ...writeupRoutes];
}
