import "server-only";

import { getDb, schema } from "@blsa/database";
import type { TestimonialAudience } from "@blsa/types";
import { and, asc, desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { toMedia, type Media } from "./media";

const { stories, storyCategories, mediaAssets, bulletinArticles, bulletinEditions } = schema;

export type StoryCard = {
  slug: string;
  title: string;
  dek: string;
  kicker: string | null;
  category: { slug: string; name: string };
  cover: Media | null;
  href: string;
  readingMinutes: number | null;
  isFeatured: boolean;
};

export async function getStories(options: { featured?: boolean; category?: string; limit?: number } = {}): Promise<StoryCard[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("stories", "bulletin");

  const rows = await getDb()
    .select({ story: stories, category: storyCategories, cover: mediaAssets, article: bulletinArticles, editionSlug: bulletinEditions.slug })
    .from(stories)
    .innerJoin(storyCategories, eq(stories.categoryId, storyCategories.id))
    .leftJoin(mediaAssets, eq(stories.coverMediaId, mediaAssets.id))
    .leftJoin(bulletinArticles, eq(stories.bulletinArticleId, bulletinArticles.id))
    .leftJoin(bulletinEditions, eq(bulletinArticles.editionId, bulletinEditions.id))
    .where(
      and(
        eq(stories.status, "published"),
        options.featured ? eq(stories.isFeatured, true) : undefined,
        options.category ? eq(storyCategories.slug, options.category) : undefined,
      ),
    )
    .orderBy(desc(stories.isFeatured), asc(stories.sortOrder))
    .limit(options.limit ?? 50);

  return rows.map(({ story, category, cover, article, editionSlug }) => ({
    slug: story.slug,
    title: story.title,
    dek: story.dek,
    kicker: story.kicker,
    category: { slug: category.slug, name: category.name },
    cover: cover ? toMedia(cover) : null,
    href: article && editionSlug ? `/bulletin/${editionSlug}/${article.slug}` : `/bulletin`,
    readingMinutes: article?.readingMinutes ?? null,
    isFeatured: story.isFeatured,
  }));
}

export type Testimonial = { name: string; classYear: number | null; audience: TestimonialAudience; quote: string; sourceUrl: string | null };

export async function getTestimonials(options: { featured?: boolean } = {}): Promise<Testimonial[]> {
  "use cache";
  cacheLife("days");
  cacheTag("testimonials");

  const t = schema.testimonials;
  return getDb()
    .select({ name: t.name, classYear: t.classYear, audience: t.audience, quote: t.quote, sourceUrl: t.sourceUrl })
    .from(t)
    .where(and(eq(t.status, "published"), options.featured ? eq(t.isFeatured, true) : undefined))
    .orderBy(asc(t.sortOrder));
}

export type AlumniProfile = {
  slug: string;
  fullName: string;
  classYear: number | null;
  honorific: string | null;
  role: string | null;
  location: string | null;
  quote: string | null;
  bio: string | null;
  portrait: Media | null;
  href: string | null;
  isFeatured: boolean;
};

export async function getAlumniProfiles(): Promise<AlumniProfile[]> {
  "use cache";
  cacheLife("days");
  cacheTag("alumni", "bulletin");

  const p = schema.alumniProfiles;
  const rows = await getDb()
    .select({ profile: p, portrait: mediaAssets, articleSlug: bulletinArticles.slug, editionSlug: bulletinEditions.slug })
    .from(p)
    .leftJoin(mediaAssets, eq(p.portraitMediaId, mediaAssets.id))
    .leftJoin(bulletinArticles, eq(p.bulletinArticleId, bulletinArticles.id))
    .leftJoin(bulletinEditions, eq(bulletinArticles.editionId, bulletinEditions.id))
    .orderBy(asc(p.sortOrder));

  return rows.map(({ profile, portrait, articleSlug, editionSlug }) => ({
    slug: profile.slug,
    fullName: profile.fullName,
    classYear: profile.classYear,
    honorific: profile.honorific,
    role: profile.role,
    location: profile.location,
    quote: profile.quote,
    bio: profile.bio,
    portrait: portrait ? toMedia(portrait) : null,
    href: articleSlug && editionSlug ? `/bulletin/${editionSlug}/${articleSlug}` : null,
    isFeatured: profile.isFeatured,
  }));
}

export type Campaign = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  supports: string[];
  isDefault: boolean;
  cover: Media | null;
};

export async function getCampaigns(): Promise<Campaign[]> {
  "use cache";
  cacheLife("days");
  cacheTag("giving");

  const c = schema.donationCampaigns;
  const rows = await getDb()
    .select({ campaign: c, cover: mediaAssets })
    .from(c)
    .leftJoin(mediaAssets, eq(c.coverMediaId, mediaAssets.id))
    .where(eq(c.status, "published"))
    .orderBy(asc(c.sortOrder));
  return rows.map(({ campaign, cover }) => ({
    id: campaign.id,
    slug: campaign.slug,
    name: campaign.name,
    shortName: campaign.shortName,
    description: campaign.description,
    supports: campaign.supports,
    isDefault: campaign.isDefault,
    cover: cover ? toMedia(cover) : null,
  }));
}

export async function getDonationPresets(): Promise<{ amountCents: number; label: string; isDefault: boolean }[]> {
  "use cache";
  cacheLife("days");
  cacheTag("giving");

  const o = schema.donationOptions;
  return getDb().select({ amountCents: o.amountCents, label: o.label, isDefault: o.isDefault }).from(o).orderBy(asc(o.sortOrder));
}
