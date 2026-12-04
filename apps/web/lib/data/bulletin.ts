import "server-only";

import { getDb, schema } from "@blsa/database";
import type { ArticleBlock } from "@blsa/types";
import { and, asc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { collectMediaSlugs, getMediaMap, type Media, type MediaMap } from "./media";

const { bulletinArticles: articles, bulletinEditions: editions } = schema;

export type ArticleSummary = {
  slug: string;
  title: string;
  dek: string;
  kicker: string | null;
  subject: string | null;
  section: string;
  pageStart: number | null;
  readingMinutes: number;
  heroLayout: string;
  hero: Media | null;
};

export type Edition = {
  slug: string;
  title: string;
  season: string;
  year: number;
  theme: string;
  dek: string | null;
  pdfUrl: string | null;
  pageCount: number | null;
  dedication: string | null;
  colophon: Record<string, string>;
  cover: Media | null;
  articles: ArticleSummary[];
};

export async function getEdition(slug: string): Promise<Edition | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("bulletin", `edition:${slug}`);

  const db = getDb();
  const [edition] = await db.select().from(editions).where(eq(editions.slug, slug)).limit(1);
  if (!edition || edition.status !== "published") return null;

  const rows = await db
    .select({ article: articles, heroSlug: schema.mediaAssets.slug })
    .from(articles)
    .leftJoin(schema.mediaAssets, eq(articles.heroMediaId, schema.mediaAssets.id))
    .where(and(eq(articles.editionId, edition.id), eq(articles.status, "published")))
    .orderBy(asc(articles.sortOrder));

  const [cover] = edition.coverMediaId
    ? await db.select({ slug: schema.mediaAssets.slug }).from(schema.mediaAssets).where(eq(schema.mediaAssets.id, edition.coverMediaId))
    : [];
  const media = await getMediaMap([...rows.map((r) => r.heroSlug ?? ""), cover?.slug ?? ""]);

  return {
    slug: edition.slug,
    title: edition.title,
    season: edition.season,
    year: edition.year,
    theme: edition.theme,
    dek: edition.dek,
    pdfUrl: edition.pdfUrl,
    pageCount: edition.pageCount,
    dedication: edition.dedication,
    colophon: edition.colophon ?? {},
    cover: cover ? media[cover.slug] ?? null : null,
    articles: rows.map(({ article: r, heroSlug }) => ({
      slug: r.slug,
      title: r.title,
      dek: r.dek,
      kicker: r.kicker,
      subject: r.subject,
      section: r.section,
      pageStart: r.pageStart,
      readingMinutes: r.readingMinutes,
      heroLayout: r.heroLayout,
      hero: heroSlug ? media[heroSlug] ?? null : null,
    })),
  };
}

export type Article = ArticleSummary & {
  byline: string | null;
  accent: string | null;
  body: ArticleBlock[];
  media: MediaMap;
  edition: Pick<Edition, "slug" | "title" | "theme" | "season" | "year">;
  previous: ArticleSummary | null;
  next: ArticleSummary | null;
  related: ArticleSummary[];
};

export async function getArticle(editionSlug: string, slug: string): Promise<Article | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("bulletin", `edition:${editionSlug}`, `article:${editionSlug}/${slug}`);

  const edition = await getEdition(editionSlug);
  if (!edition) return null;
  const index = edition.articles.findIndex((a) => a.slug === slug);
  if (index < 0) return null;

  const db = getDb();
  const [row] = await db
    .select()
    .from(articles)
    .innerJoin(editions, eq(articles.editionId, editions.id))
    .where(and(eq(editions.slug, editionSlug), eq(articles.slug, slug)))
    .limit(1);
  if (!row) return null;

  const summary = edition.articles[index]!;
  const body = row.bulletin_articles.body;
  const media = await getMediaMap(collectMediaSlugs(body));
  const others = edition.articles.filter((a) => a.slug !== slug);
  const related = [
    ...others.filter((a) => a.section === summary.section),
    ...others.filter((a) => a.section !== summary.section),
  ].slice(0, 3);

  return {
    ...summary,
    byline: row.bulletin_articles.byline,
    accent: row.bulletin_articles.accent,
    body,
    media,
    edition: { slug: edition.slug, title: edition.title, theme: edition.theme, season: edition.season, year: edition.year },
    previous: edition.articles[index - 1] ?? null,
    next: edition.articles[index + 1] ?? null,
    related,
  };
}

export async function getArticleParams(): Promise<{ edition: string; slug: string }[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("bulletin");

  const rows = await getDb()
    .select({ edition: editions.slug, slug: articles.slug })
    .from(articles)
    .innerJoin(editions, eq(articles.editionId, editions.id))
    .where(and(eq(articles.status, "published"), eq(editions.status, "published")));
  return rows;
}
