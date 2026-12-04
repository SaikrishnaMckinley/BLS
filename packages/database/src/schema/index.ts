import type { ArticleBlock } from "@blsa/types";
import { relations, sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";

import {
  adminRole,
  contentStatus,
  donationFrequency,
  donationStatus,
  eventStatus,
  id,
  mediaKind,
  registrationStatus,
  softDelete,
  testimonialAudience,
  timestamps,
  verificationLevel,
} from "./_shared";

export * from "./_shared";

/* ========================================================================== */
/* People                                                                      */
/* ========================================================================== */

/** Constituents: alumni, parents, friends who give or register. Keyed by email. */
export const users = pgTable(
  "users",
  {
    id: id(),
    email: text().notNull(),
    firstName: text().notNull(),
    lastName: text().notNull(),
    classYear: integer(),
    affiliation: text(),
    phone: text(),
    ...timestamps,
    ...softDelete,
  },
  (t) => [uniqueIndex("users_email_unique").on(sql`lower(${t.email})`)],
);

export const adminUsers = pgTable(
  "admin_users",
  {
    id: id(),
    email: text().notNull(),
    name: text().notNull(),
    passwordHash: text().notNull(),
    role: adminRole().notNull().default("editor"),
    lastLoginAt: timestamp({ withTimezone: true }),
    ...timestamps,
    ...softDelete,
  },
  (t) => [uniqueIndex("admin_users_email_unique").on(sql`lower(${t.email})`)],
);

/* ========================================================================== */
/* Site                                                                        */
/* ========================================================================== */

export const siteSettings = pgTable("site_settings", {
  id: id(),
  key: text().notNull().unique(),
  value: jsonb().$type<unknown>().notNull(),
  description: text(),
  ...timestamps,
});

export const navigationItems = pgTable(
  "navigation_items",
  {
    id: id(),
    location: text().notNull(),
    label: text().notNull(),
    href: text().notNull(),
    description: text(),
    parentId: uuid().references((): AnyPgColumn => navigationItems.id, { onDelete: "cascade" }),
    sortOrder: integer().notNull().default(0),
    isExternal: boolean().notNull().default(false),
    ...timestamps,
  },
  (t) => [index("navigation_items_location_idx").on(t.location, t.sortOrder)],
);

/* ========================================================================== */
/* Media                                                                       */
/* ========================================================================== */

export type MediaProvenance = {
  kind: "bulletin" | "official" | "upload";
  source: string;
  page?: number;
  xref?: number;
};

export const mediaAssets = pgTable(
  "media_assets",
  {
    id: id(),
    slug: text().notNull().unique(),
    kind: mediaKind().notNull().default("image"),
    path: text().notNull(),
    width: integer().notNull(),
    height: integer().notNull(),
    mimeType: text().notNull(),
    alt: text().notNull(),
    caption: text(),
    credit: text(),
    category: text().notNull(),
    placement: text(),
    blurDataUrl: text(),
    upscaled: boolean().notNull().default(false),
    provenance: jsonb().$type<MediaProvenance>(),
    ...timestamps,
    ...softDelete,
  },
  (t) => [index("media_assets_category_idx").on(t.category)],
);

/* ========================================================================== */
/* Pages & stories                                                             */
/* ========================================================================== */

export const pages = pgTable("pages", {
  id: id(),
  slug: text().notNull().unique(),
  title: text().notNull(),
  description: text(),
  heroMediaId: uuid().references(() => mediaAssets.id, { onDelete: "set null" }),
  sections: jsonb().$type<Record<string, unknown>>().notNull().default({}),
  status: contentStatus().notNull().default("published"),
  seoTitle: text(),
  seoDescription: text(),
  ...timestamps,
  ...softDelete,
});

export const storyCategories = pgTable("story_categories", {
  id: id(),
  slug: text().notNull().unique(),
  name: text().notNull(),
  description: text(),
  sortOrder: integer().notNull().default(0),
  ...timestamps,
});

export const bulletinEditions = pgTable(
  "bulletin_editions",
  {
    id: id(),
    slug: text().notNull().unique(),
    title: text().notNull(),
    season: text().notNull(),
    year: integer().notNull(),
    theme: text().notNull(),
    dek: text(),
    publishedOn: date({ mode: "string" }),
    coverMediaId: uuid().references(() => mediaAssets.id, { onDelete: "set null" }),
    pdfUrl: text(),
    pageCount: integer(),
    dedication: text(),
    colophon: jsonb().$type<Record<string, string>>(),
    status: contentStatus().notNull().default("draft"),
    ...timestamps,
    ...softDelete,
  },
  (t) => [index("bulletin_editions_year_idx").on(t.year)],
);

export const bulletinArticles = pgTable(
  "bulletin_articles",
  {
    id: id(),
    editionId: uuid()
      .notNull()
      .references(() => bulletinEditions.id, { onDelete: "cascade" }),
    slug: text().notNull(),
    title: text().notNull(),
    dek: text().notNull(),
    kicker: text(),
    byline: text(),
    subject: text(),
    section: text().notNull().default("feature"),
    pageStart: integer(),
    readingMinutes: integer().notNull().default(4),
    heroMediaId: uuid().references(() => mediaAssets.id, { onDelete: "set null" }),
    heroLayout: text().notNull().default("split"),
    accent: text(),
    body: jsonb().$type<ArticleBlock[]>().notNull().default([]),
    isFeature: boolean().notNull().default(false),
    sortOrder: integer().notNull().default(0),
    status: contentStatus().notNull().default("draft"),
    publishedAt: timestamp({ withTimezone: true }),
    ...timestamps,
    ...softDelete,
  },
  (t) => [
    uniqueIndex("bulletin_articles_edition_slug_unique").on(t.editionId, t.slug),
    index("bulletin_articles_edition_order_idx").on(t.editionId, t.sortOrder),
  ],
);

export const bulletinMedia = pgTable(
  "bulletin_media",
  {
    id: id(),
    articleId: uuid()
      .notNull()
      .references(() => bulletinArticles.id, { onDelete: "cascade" }),
    mediaId: uuid()
      .notNull()
      .references(() => mediaAssets.id, { onDelete: "cascade" }),
    role: text().notNull().default("inline"),
    caption: text(),
    sortOrder: integer().notNull().default(0),
    ...timestamps,
  },
  (t) => [uniqueIndex("bulletin_media_article_media_role_unique").on(t.articleId, t.mediaId, t.role)],
);

export const stories = pgTable(
  "stories",
  {
    id: id(),
    slug: text().notNull().unique(),
    title: text().notNull(),
    dek: text().notNull(),
    body: text().notNull().default(""),
    kicker: text(),
    categoryId: uuid()
      .notNull()
      .references(() => storyCategories.id, { onDelete: "restrict" }),
    coverMediaId: uuid().references(() => mediaAssets.id, { onDelete: "set null" }),
    bulletinArticleId: uuid().references(() => bulletinArticles.id, { onDelete: "set null" }),
    status: contentStatus().notNull().default("draft"),
    isFeatured: boolean().notNull().default(false),
    sortOrder: integer().notNull().default(0),
    publishedAt: timestamp({ withTimezone: true }),
    ...timestamps,
    ...softDelete,
  },
  (t) => [
    index("stories_category_idx").on(t.categoryId),
    index("stories_status_published_idx").on(t.status, t.publishedAt),
  ],
);

export const alumniProfiles = pgTable(
  "alumni_profiles",
  {
    id: id(),
    slug: text().notNull().unique(),
    fullName: text().notNull(),
    classYear: integer(),
    honorific: text(),
    role: text(),
    location: text(),
    country: text(),
    quote: text(),
    bio: text(),
    portraitMediaId: uuid().references(() => mediaAssets.id, { onDelete: "set null" }),
    bulletinArticleId: uuid().references(() => bulletinArticles.id, { onDelete: "set null" }),
    isFeatured: boolean().notNull().default(false),
    sortOrder: integer().notNull().default(0),
    ...timestamps,
    ...softDelete,
  },
  (t) => [index("alumni_profiles_class_year_idx").on(t.classYear)],
);

/* ========================================================================== */
/* Events                                                                      */
/* ========================================================================== */

export const eventCategories = pgTable("event_categories", {
  id: id(),
  slug: text().notNull().unique(),
  name: text().notNull(),
  description: text(),
  sortOrder: integer().notNull().default(0),
  ...timestamps,
});

export const eventVenues = pgTable("event_venues", {
  id: id(),
  name: text().notNull(),
  addressLine: text(),
  city: text().notNull(),
  region: text(),
  postalCode: text(),
  country: text().notNull().default("US"),
  notes: text(),
  ...timestamps,
});

export type EventProgramItem = { time: string; title: string; detail?: string; location?: string };

export const events = pgTable(
  "events",
  {
    id: id(),
    slug: text().notNull().unique(),
    title: text().notNull(),
    summary: text().notNull(),
    description: text().notNull(),
    categoryId: uuid()
      .notNull()
      .references(() => eventCategories.id, { onDelete: "restrict" }),
    venueId: uuid().references(() => eventVenues.id, { onDelete: "set null" }),
    coverMediaId: uuid().references(() => mediaAssets.id, { onDelete: "set null" }),
    startsAt: timestamp({ withTimezone: true }).notNull(),
    endsAt: timestamp({ withTimezone: true }),
    timezone: text().notNull().default("America/New_York"),
    status: eventStatus().notNull().default("scheduled"),
    verification: verificationLevel().notNull().default("demonstration"),
    capacity: integer(),
    externalRegistrationUrl: text(),
    sourceUrl: text(),
    host: text(),
    program: jsonb().$type<EventProgramItem[]>().notNull().default([]),
    isFeatured: boolean().notNull().default(false),
    publicationStatus: contentStatus().notNull().default("published"),
    ...timestamps,
    ...softDelete,
  },
  (t) => [
    index("events_starts_at_idx").on(t.startsAt),
    index("events_category_idx").on(t.categoryId),
    check("events_capacity_positive", sql`${t.capacity} is null or ${t.capacity} >= 0`),
  ],
);

export const tickets = pgTable(
  "tickets",
  {
    id: id(),
    eventId: uuid()
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    name: text().notNull(),
    description: text(),
    priceCents: integer().notNull().default(0),
    currency: text().notNull().default("USD"),
    quantity: integer(),
    maxPerOrder: integer().notNull().default(10),
    sortOrder: integer().notNull().default(0),
    isActive: boolean().notNull().default(true),
    ...timestamps,
  },
  (t) => [
    index("tickets_event_idx").on(t.eventId),
    check("tickets_price_nonnegative", sql`${t.priceCents} >= 0`),
  ],
);

export const registrations = pgTable(
  "registrations",
  {
    id: id(),
    reference: text().notNull().unique(),
    eventId: uuid()
      .notNull()
      .references(() => events.id, { onDelete: "restrict" }),
    userId: uuid().references(() => users.id, { onDelete: "set null" }),
    firstName: text().notNull(),
    lastName: text().notNull(),
    email: text().notNull(),
    phone: text(),
    classYear: integer(),
    status: registrationStatus().notNull().default("confirmed"),
    totalCents: integer().notNull().default(0),
    notes: text(),
    isDemo: boolean().notNull().default(true),
    cancelledAt: timestamp({ withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    index("registrations_event_idx").on(t.eventId),
    index("registrations_email_idx").on(sql`lower(${t.email})`),
    index("registrations_created_idx").on(t.createdAt),
  ],
);

export const attendees = pgTable(
  "attendees",
  {
    id: id(),
    registrationId: uuid()
      .notNull()
      .references(() => registrations.id, { onDelete: "cascade" }),
    ticketId: uuid()
      .notNull()
      .references(() => tickets.id, { onDelete: "restrict" }),
    firstName: text().notNull(),
    lastName: text().notNull(),
    classYear: integer(),
    dietary: text(),
    checkedInAt: timestamp({ withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("attendees_registration_idx").on(t.registrationId), index("attendees_ticket_idx").on(t.ticketId)],
);

/* ========================================================================== */
/* Giving                                                                      */
/* ========================================================================== */

export const donationCampaigns = pgTable("donation_campaigns", {
  id: id(),
  slug: text().notNull().unique(),
  name: text().notNull(),
  shortName: text().notNull(),
  description: text().notNull(),
  supports: jsonb().$type<string[]>().notNull().default([]),
  goalCents: integer(),
  isDefault: boolean().notNull().default(false),
  coverMediaId: uuid().references(() => mediaAssets.id, { onDelete: "set null" }),
  sortOrder: integer().notNull().default(0),
  status: contentStatus().notNull().default("published"),
  ...timestamps,
  ...softDelete,
});

export const donationOptions = pgTable(
  "donation_options",
  {
    id: id(),
    campaignId: uuid().references(() => donationCampaigns.id, { onDelete: "cascade" }),
    amountCents: integer().notNull(),
    label: text().notNull(),
    description: text(),
    isDefault: boolean().notNull().default(false),
    sortOrder: integer().notNull().default(0),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("donation_options_campaign_amount_unique").on(t.campaignId, t.amountCents),
    check("donation_options_amount_positive", sql`${t.amountCents} > 0`),
  ],
);

export const donationRecords = pgTable(
  "donation_records",
  {
    id: id(),
    reference: text().notNull().unique(),
    campaignId: uuid().references(() => donationCampaigns.id, { onDelete: "set null" }),
    userId: uuid().references(() => users.id, { onDelete: "set null" }),
    amountCents: integer().notNull(),
    currency: text().notNull().default("USD"),
    frequency: donationFrequency().notNull().default("one_time"),
    status: donationStatus().notNull().default("simulated"),
    firstName: text().notNull(),
    lastName: text().notNull(),
    email: text().notNull(),
    classYear: integer(),
    affiliation: text(),
    tributeType: text(),
    tributeName: text(),
    message: text(),
    isAnonymous: boolean().notNull().default(false),
    paymentProvider: text().notNull().default("demo"),
    providerReference: text(),
    ...timestamps,
  },
  (t) => [
    index("donation_records_campaign_idx").on(t.campaignId),
    index("donation_records_created_idx").on(t.createdAt),
    check("donation_records_amount_positive", sql`${t.amountCents} > 0`),
  ],
);

/* ========================================================================== */
/* Community voices & inbound                                                  */
/* ========================================================================== */

export const testimonials = pgTable(
  "testimonials",
  {
    id: id(),
    name: text().notNull(),
    classYear: integer(),
    audience: testimonialAudience().notNull(),
    quote: text().notNull(),
    context: text(),
    sourceUrl: text(),
    mediaId: uuid().references(() => mediaAssets.id, { onDelete: "set null" }),
    isFeatured: boolean().notNull().default(false),
    sortOrder: integer().notNull().default(0),
    status: contentStatus().notNull().default("published"),
    ...timestamps,
  },
  (t) => [index("testimonials_audience_idx").on(t.audience)],
);

export const contactSubmissions = pgTable(
  "contact_submissions",
  {
    id: id(),
    name: text().notNull(),
    email: text().notNull(),
    classYear: integer(),
    topic: text().notNull(),
    message: text().notNull(),
    status: text().notNull().default("new"),
    ...timestamps,
  },
  (t) => [index("contact_submissions_created_idx").on(t.createdAt)],
);

/* ========================================================================== */
/* Relations                                                                   */
/* ========================================================================== */

export const usersRelations = relations(users, ({ many }) => ({
  registrations: many(registrations),
  donations: many(donationRecords),
}));

export const pagesRelations = relations(pages, ({ one }) => ({
  hero: one(mediaAssets, { fields: [pages.heroMediaId], references: [mediaAssets.id] }),
}));

export const navigationItemsRelations = relations(navigationItems, ({ one, many }) => ({
  parent: one(navigationItems, { fields: [navigationItems.parentId], references: [navigationItems.id], relationName: "nav" }),
  children: many(navigationItems, { relationName: "nav" }),
}));

export const storyCategoriesRelations = relations(storyCategories, ({ many }) => ({
  stories: many(stories),
}));

export const storiesRelations = relations(stories, ({ one }) => ({
  category: one(storyCategories, { fields: [stories.categoryId], references: [storyCategories.id] }),
  cover: one(mediaAssets, { fields: [stories.coverMediaId], references: [mediaAssets.id] }),
  bulletinArticle: one(bulletinArticles, { fields: [stories.bulletinArticleId], references: [bulletinArticles.id] }),
}));

export const alumniProfilesRelations = relations(alumniProfiles, ({ one }) => ({
  portrait: one(mediaAssets, { fields: [alumniProfiles.portraitMediaId], references: [mediaAssets.id] }),
  bulletinArticle: one(bulletinArticles, { fields: [alumniProfiles.bulletinArticleId], references: [bulletinArticles.id] }),
}));

export const bulletinEditionsRelations = relations(bulletinEditions, ({ one, many }) => ({
  cover: one(mediaAssets, { fields: [bulletinEditions.coverMediaId], references: [mediaAssets.id] }),
  articles: many(bulletinArticles),
}));

export const bulletinArticlesRelations = relations(bulletinArticles, ({ one, many }) => ({
  edition: one(bulletinEditions, { fields: [bulletinArticles.editionId], references: [bulletinEditions.id] }),
  hero: one(mediaAssets, { fields: [bulletinArticles.heroMediaId], references: [mediaAssets.id] }),
  media: many(bulletinMedia),
}));

export const bulletinMediaRelations = relations(bulletinMedia, ({ one }) => ({
  article: one(bulletinArticles, { fields: [bulletinMedia.articleId], references: [bulletinArticles.id] }),
  media: one(mediaAssets, { fields: [bulletinMedia.mediaId], references: [mediaAssets.id] }),
}));

export const eventCategoriesRelations = relations(eventCategories, ({ many }) => ({
  events: many(events),
}));

export const eventVenuesRelations = relations(eventVenues, ({ many }) => ({
  events: many(events),
}));

export const eventsRelations = relations(events, ({ one, many }) => ({
  category: one(eventCategories, { fields: [events.categoryId], references: [eventCategories.id] }),
  venue: one(eventVenues, { fields: [events.venueId], references: [eventVenues.id] }),
  cover: one(mediaAssets, { fields: [events.coverMediaId], references: [mediaAssets.id] }),
  tickets: many(tickets),
  registrations: many(registrations),
}));

export const ticketsRelations = relations(tickets, ({ one, many }) => ({
  event: one(events, { fields: [tickets.eventId], references: [events.id] }),
  attendees: many(attendees),
}));

export const registrationsRelations = relations(registrations, ({ one, many }) => ({
  event: one(events, { fields: [registrations.eventId], references: [events.id] }),
  user: one(users, { fields: [registrations.userId], references: [users.id] }),
  attendees: many(attendees),
}));

export const attendeesRelations = relations(attendees, ({ one }) => ({
  registration: one(registrations, { fields: [attendees.registrationId], references: [registrations.id] }),
  ticket: one(tickets, { fields: [attendees.ticketId], references: [tickets.id] }),
}));

export const donationCampaignsRelations = relations(donationCampaigns, ({ one, many }) => ({
  cover: one(mediaAssets, { fields: [donationCampaigns.coverMediaId], references: [mediaAssets.id] }),
  options: many(donationOptions),
  donations: many(donationRecords),
}));

export const donationOptionsRelations = relations(donationOptions, ({ one }) => ({
  campaign: one(donationCampaigns, { fields: [donationOptions.campaignId], references: [donationCampaigns.id] }),
}));

export const donationRecordsRelations = relations(donationRecords, ({ one }) => ({
  campaign: one(donationCampaigns, { fields: [donationRecords.campaignId], references: [donationCampaigns.id] }),
  user: one(users, { fields: [donationRecords.userId], references: [users.id] }),
}));

export const testimonialsRelations = relations(testimonials, ({ one }) => ({
  media: one(mediaAssets, { fields: [testimonials.mediaId], references: [mediaAssets.id] }),
}));

export type MediaAsset = typeof mediaAssets.$inferSelect;
export type Event = typeof events.$inferSelect;
export type Ticket = typeof tickets.$inferSelect;
export type BulletinEdition = typeof bulletinEditions.$inferSelect;
export type BulletinArticle = typeof bulletinArticles.$inferSelect;
export type Story = typeof stories.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
export type DonationCampaign = typeof donationCampaigns.$inferSelect;
export type AlumniProfile = typeof alumniProfiles.$inferSelect;
