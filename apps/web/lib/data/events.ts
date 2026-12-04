import "server-only";

import { getDb, schema } from "@blsa/database";
import type { EventStatus, VerificationLevel } from "@blsa/types";
import { and, asc, eq, inArray, ne, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { toMedia, type Media } from "./media";

const { events, tickets, eventCategories, eventVenues, mediaAssets, registrations, attendees } = schema;

export type EventVenue = { name: string; addressLine: string | null; city: string; region: string | null; postalCode: string | null; notes: string | null };

export type TicketOption = {
  id: string;
  name: string;
  description: string | null;
  priceCents: number;
  maxPerOrder: number;
  remaining: number | null;
};

export type EventSummary = {
  slug: string;
  title: string;
  summary: string;
  startsAt: Date;
  endsAt: Date | null;
  timezone: string;
  status: EventStatus;
  verification: VerificationLevel;
  isFeatured: boolean;
  isPast: boolean;
  host: string | null;
  category: { slug: string; name: string };
  venue: EventVenue | null;
  cover: Media | null;
  fromPriceCents: number | null;
  externalRegistrationUrl: string | null;
  spotsRemaining: number | null;
};

export type EventDetail = EventSummary & {
  description: string;
  program: schema.EventProgramItem[];
  sourceUrl: string | null;
  capacity: number | null;
  tickets: TicketOption[];
};

async function loadEvents(where?: ReturnType<typeof eq>) {
  const db = getDb();
  const rows = await db
    .select({ event: events, category: eventCategories, venue: eventVenues, cover: mediaAssets })
    .from(events)
    .innerJoin(eventCategories, eq(events.categoryId, eventCategories.id))
    .leftJoin(eventVenues, eq(events.venueId, eventVenues.id))
    .leftJoin(mediaAssets, eq(events.coverMediaId, mediaAssets.id))
    .where(and(eq(events.publicationStatus, "published"), where))
    .orderBy(asc(events.startsAt));

  const ids = rows.map((r) => r.event.id);
  const ticketRows = ids.length
    ? await db.select().from(tickets).where(and(inArray(tickets.eventId, ids), eq(tickets.isActive, true))).orderBy(asc(tickets.sortOrder))
    : [];
  const soldRows = ids.length
    ? await db
        .select({ ticketId: attendees.ticketId, eventId: registrations.eventId, sold: sql<number>`count(*)::int` })
        .from(attendees)
        .innerJoin(registrations, eq(attendees.registrationId, registrations.id))
        .where(and(inArray(registrations.eventId, ids), ne(registrations.status, "cancelled")))
        .groupBy(attendees.ticketId, registrations.eventId)
    : [];

  const soldByTicket = new Map(soldRows.map((s) => [s.ticketId, s.sold]));
  const soldByEvent = new Map<string, number>();
  soldRows.forEach((s) => soldByEvent.set(s.eventId, (soldByEvent.get(s.eventId) ?? 0) + s.sold));
  const now = Date.now();

  return rows.map(({ event: e, category, venue, cover }) => {
    const eventTickets: TicketOption[] = ticketRows
      .filter((t) => t.eventId === e.id)
      .map((t) => ({
        id: t.id,
        name: t.name,
        description: t.description,
        priceCents: t.priceCents,
        maxPerOrder: t.maxPerOrder,
        remaining: t.quantity == null ? null : Math.max(0, t.quantity - (soldByTicket.get(t.id) ?? 0)),
      }));
    const spotsRemaining = e.capacity == null ? null : Math.max(0, e.capacity - (soldByEvent.get(e.id) ?? 0));
    const endsAt = e.endsAt ?? e.startsAt;
    return {
      slug: e.slug,
      title: e.title,
      summary: e.summary,
      description: e.description,
      startsAt: e.startsAt,
      endsAt: e.endsAt,
      timezone: e.timezone,
      status: spotsRemaining === 0 && e.status === "registration_open" ? "sold_out" : e.status,
      verification: e.verification,
      isFeatured: e.isFeatured,
      isPast: e.status === "completed" || endsAt.getTime() < now,
      host: e.host,
      category: { slug: category.slug, name: category.name },
      venue: venue
        ? { name: venue.name, addressLine: venue.addressLine, city: venue.city, region: venue.region, postalCode: venue.postalCode, notes: venue.notes }
        : null,
      cover: cover ? toMedia(cover) : null,
      fromPriceCents: eventTickets.length ? Math.min(...eventTickets.map((t) => t.priceCents)) : null,
      externalRegistrationUrl: e.externalRegistrationUrl,
      spotsRemaining,
      program: e.program,
      sourceUrl: e.sourceUrl,
      capacity: e.capacity,
      tickets: eventTickets,
    } satisfies EventDetail;
  });
}

export async function getEvents(): Promise<EventSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("events");
  const all = await loadEvents();
  return all.map(({ description: _d, program: _p, sourceUrl: _s, capacity: _c, tickets: _t, ...summary }) => summary);
}

export async function getEvent(slug: string): Promise<EventDetail | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("events", `event:${slug}`);
  const [event] = await loadEvents(eq(events.slug, slug));
  return event ?? null;
}

export async function getEventCategories() {
  "use cache";
  cacheLife("days");
  cacheTag("events");
  return getDb().select({ slug: eventCategories.slug, name: eventCategories.name }).from(eventCategories).orderBy(asc(eventCategories.sortOrder));
}

export async function getEventSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("events");
  const rows = await getDb().select({ slug: events.slug }).from(events).where(eq(events.publicationStatus, "published"));
  return rows.map((r) => r.slug);
}
