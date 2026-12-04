import "server-only";

import { getDb, schema } from "@blsa/database";
import type { PageContentMap } from "@blsa/types";
import { eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";

import { collectMediaSlugs, getMediaMap, type MediaMap } from "./media";

export type PageData<K extends keyof PageContentMap> = {
  title: string;
  description: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  content: PageContentMap[K];
  media: MediaMap;
};

export async function getPage<K extends keyof PageContentMap>(slug: K): Promise<PageData<K>> {
  "use cache";
  cacheLife("hours");
  cacheTag("pages", `page:${slug}`);

  const [row] = await getDb().select().from(schema.pages).where(eq(schema.pages.slug, slug)).limit(1);
  if (!row || row.status !== "published") notFound();
  const content = row.sections as PageContentMap[K];
  const media = await getMediaMap(collectMediaSlugs(content));
  return {
    title: row.title,
    description: row.description,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    content,
    media,
  };
}

export type Announcement = { enabled: boolean; text: string; href?: string };

export async function getAnnouncement(): Promise<Announcement | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("settings");

  const [row] = await getDb()
    .select({ value: schema.siteSettings.value })
    .from(schema.siteSettings)
    .where(eq(schema.siteSettings.key, "announcement"))
    .limit(1);
  const value = row?.value as Announcement | undefined;
  return value?.enabled ? value : null;
}
