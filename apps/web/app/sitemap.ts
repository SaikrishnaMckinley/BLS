import type { MetadataRoute } from "next";

import { bulletin } from "@blsa/config";

import { getArticleParams } from "@/lib/data/bulletin";
import { getEventSlugs } from "@/lib/data/events";
import { siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/bls",
    "/blsa",
    "/giving",
    "/events",
    "/school-store",
    "/privacy",
    "/accessibility",
    `/bulletin/${bulletin.currentEditionSlug}`,
  ];

  let articles: { edition: string; slug: string }[] = [];
  let events: string[] = [];
  try {
    [articles, events] = await Promise.all([getArticleParams(), getEventSlugs()]);
  } catch {
    // Sitemap still works if the database is briefly unavailable during build.
  }

  const now = new Date();
  return [
    ...staticRoutes.map((path) => ({
      url: `${siteUrl}${path || "/"}`,
      lastModified: now,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.7,
    })),
    ...events.map((slug) => ({
      url: `${siteUrl}/events/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: `${siteUrl}/bulletin/${a.edition}/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];
}
