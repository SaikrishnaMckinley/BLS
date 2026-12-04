import "server-only";

import { getDb, schema } from "@blsa/database";
import { inArray } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

export type Media = {
  slug: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataUrl: string | null;
  caption: string | null;
  credit: string | null;
};

export type MediaMap = Record<string, Media>;

type MediaRow = typeof schema.mediaAssets.$inferSelect;

export function toMedia(row: MediaRow): Media {
  return {
    slug: row.slug,
    src: row.path,
    alt: row.alt,
    width: row.width,
    height: row.height,
    blurDataUrl: row.blurDataUrl,
    caption: row.caption,
    credit: row.credit,
  };
}

export async function getMediaMap(slugs: string[]): Promise<MediaMap> {
  "use cache";
  cacheLife("days");
  cacheTag("media");

  const unique = [...new Set(slugs.filter(Boolean))].sort();
  if (!unique.length) return {};
  const rows = await getDb().select().from(schema.mediaAssets).where(inArray(schema.mediaAssets.slug, unique));
  return Object.fromEntries(rows.map((r) => [r.slug, toMedia(r)]));
}

/** Walks any JSON value and collects strings stored under `media` keys. */
export function collectMediaSlugs(value: unknown, out: string[] = []): string[] {
  if (Array.isArray(value)) value.forEach((v) => collectMediaSlugs(v, out));
  else if (value && typeof value === "object") {
    for (const [key, v] of Object.entries(value)) {
      if (key === "media" && typeof v === "string") out.push(v);
      else if (key === "media" && Array.isArray(v)) v.forEach((s) => typeof s === "string" && out.push(s));
      else collectMediaSlugs(v, out);
    }
  }
  return out;
}
