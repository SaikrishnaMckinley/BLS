import "server-only";

import { getDb, schema } from "@blsa/database";
import { and, count, desc, eq, gte, ne, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

export async function getAdminOverview() {
  "use cache";
  cacheLife("minutes");
  cacheTag("admin");

  const db = getDb();
  const since = new Date();
  since.setDate(since.getDate() - 30);

  const [[events], [registrations], [donations], [stories], [articles], [media], [contacts], recentRegs, recentGifts] =
    await Promise.all([
      db.select({ value: count() }).from(schema.events).where(eq(schema.events.publicationStatus, "published")),
      db.select({ value: count() }).from(schema.registrations).where(ne(schema.registrations.status, "cancelled")),
      db
        .select({ value: count(), total: sql<number>`coalesce(sum(${schema.donationRecords.amountCents}), 0)::int` })
        .from(schema.donationRecords),
      db.select({ value: count() }).from(schema.stories).where(eq(schema.stories.status, "published")),
      db.select({ value: count() }).from(schema.bulletinArticles).where(eq(schema.bulletinArticles.status, "published")),
      db.select({ value: count() }).from(schema.mediaAssets).where(sql`${schema.mediaAssets.deletedAt} is null`),
      db.select({ value: count() }).from(schema.contactSubmissions).where(gte(schema.contactSubmissions.createdAt, since)),
      db
        .select({
          reference: schema.registrations.reference,
          name: sql<string>`${schema.registrations.firstName} || ' ' || ${schema.registrations.lastName}`,
          event: schema.events.title,
          createdAt: schema.registrations.createdAt,
          totalCents: schema.registrations.totalCents,
          isDemo: schema.registrations.isDemo,
        })
        .from(schema.registrations)
        .innerJoin(schema.events, eq(schema.registrations.eventId, schema.events.id))
        .orderBy(desc(schema.registrations.createdAt))
        .limit(8),
      db
        .select({
          reference: schema.donationRecords.reference,
          name: sql<string>`${schema.donationRecords.firstName} || ' ' || ${schema.donationRecords.lastName}`,
          amountCents: schema.donationRecords.amountCents,
          designation: schema.donationCampaigns.shortName,
          createdAt: schema.donationRecords.createdAt,
          status: schema.donationRecords.status,
        })
        .from(schema.donationRecords)
        .leftJoin(schema.donationCampaigns, eq(schema.donationRecords.campaignId, schema.donationCampaigns.id))
        .orderBy(desc(schema.donationRecords.createdAt))
        .limit(8),
    ]);

  return {
    counts: {
      events: events?.value ?? 0,
      registrations: registrations?.value ?? 0,
      donations: donations?.value ?? 0,
      donationTotalCents: donations?.total ?? 0,
      stories: stories?.value ?? 0,
      articles: articles?.value ?? 0,
      media: media?.value ?? 0,
      contacts30d: contacts?.value ?? 0,
    },
    recentRegs,
    recentGifts,
  };
}

export async function getAdminEvents() {
  const db = getDb();
  return db
    .select({
      id: schema.events.id,
      slug: schema.events.slug,
      title: schema.events.title,
      startsAt: schema.events.startsAt,
      status: schema.events.status,
      verification: schema.events.verification,
      category: schema.eventCategories.name,
      registrations: sql<number>`(
        select count(*)::int from registrations r
        where r.event_id = ${schema.events.id} and r.status <> 'cancelled'
      )`,
    })
    .from(schema.events)
    .innerJoin(schema.eventCategories, eq(schema.events.categoryId, schema.eventCategories.id))
    .where(and(sql`${schema.events.deletedAt} is null`))
    .orderBy(desc(schema.events.startsAt));
}

export async function getAdminStories() {
  return getDb()
    .select({
      id: schema.stories.id,
      slug: schema.stories.slug,
      title: schema.stories.title,
      status: schema.stories.status,
      isFeatured: schema.stories.isFeatured,
      category: schema.storyCategories.name,
      updatedAt: schema.stories.updatedAt,
    })
    .from(schema.stories)
    .innerJoin(schema.storyCategories, eq(schema.stories.categoryId, schema.storyCategories.id))
    .where(sql`${schema.stories.deletedAt} is null`)
    .orderBy(desc(schema.stories.updatedAt));
}

export async function getAdminArticles() {
  return getDb()
    .select({
      id: schema.bulletinArticles.id,
      slug: schema.bulletinArticles.slug,
      title: schema.bulletinArticles.title,
      section: schema.bulletinArticles.section,
      status: schema.bulletinArticles.status,
      isFeature: schema.bulletinArticles.isFeature,
      edition: schema.bulletinEditions.slug,
      pageStart: schema.bulletinArticles.pageStart,
    })
    .from(schema.bulletinArticles)
    .innerJoin(schema.bulletinEditions, eq(schema.bulletinArticles.editionId, schema.bulletinEditions.id))
    .where(sql`${schema.bulletinArticles.deletedAt} is null`)
    .orderBy(schema.bulletinArticles.sortOrder);
}

export async function getAdminMedia(limit = 48) {
  return getDb()
    .select({
      id: schema.mediaAssets.id,
      slug: schema.mediaAssets.slug,
      path: schema.mediaAssets.path,
      alt: schema.mediaAssets.alt,
      category: schema.mediaAssets.category,
      width: schema.mediaAssets.width,
      height: schema.mediaAssets.height,
    })
    .from(schema.mediaAssets)
    .where(sql`${schema.mediaAssets.deletedAt} is null`)
    .orderBy(desc(schema.mediaAssets.createdAt))
    .limit(limit);
}

export async function getAdminRegistrations() {
  return getDb()
    .select({
      id: schema.registrations.id,
      reference: schema.registrations.reference,
      name: sql<string>`${schema.registrations.firstName} || ' ' || ${schema.registrations.lastName}`,
      email: schema.registrations.email,
      event: schema.events.title,
      eventSlug: schema.events.slug,
      status: schema.registrations.status,
      totalCents: schema.registrations.totalCents,
      isDemo: schema.registrations.isDemo,
      createdAt: schema.registrations.createdAt,
    })
    .from(schema.registrations)
    .innerJoin(schema.events, eq(schema.registrations.eventId, schema.events.id))
    .orderBy(desc(schema.registrations.createdAt))
    .limit(100);
}

export async function getAdminDonations() {
  return getDb()
    .select({
      id: schema.donationRecords.id,
      reference: schema.donationRecords.reference,
      name: sql<string>`${schema.donationRecords.firstName} || ' ' || ${schema.donationRecords.lastName}`,
      email: schema.donationRecords.email,
      amountCents: schema.donationRecords.amountCents,
      frequency: schema.donationRecords.frequency,
      status: schema.donationRecords.status,
      campaign: schema.donationCampaigns.shortName,
      createdAt: schema.donationRecords.createdAt,
    })
    .from(schema.donationRecords)
    .leftJoin(schema.donationCampaigns, eq(schema.donationRecords.campaignId, schema.donationCampaigns.id))
    .orderBy(desc(schema.donationRecords.createdAt))
    .limit(100);
}
