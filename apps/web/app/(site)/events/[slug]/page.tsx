import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EventDetailBody } from "@/components/events/event-detail-body";
import { EventDetailHeader } from "@/components/events/event-detail-header";
import { getEvent, getEventSlugs } from "@/lib/data/events";
import { JsonLd, pageMetadata } from "@/lib/seo";

type EventPageProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export async function generateStaticParams() {
  const slugs = await getEventSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) {
    return pageMetadata({
      title: "Event not found",
      description: "The requested BLSA event could not be found.",
      path: `/events/${slug}`,
      noIndex: true,
    });
  }

  return pageMetadata({
    title: event.title,
    description: event.summary,
    path: `/events/${event.slug}`,
    image: event.cover ? { src: event.cover.src, alt: event.cover.alt, width: event.cover.width, height: event.cover.height } : null,
    type: "article",
    publishedTime: event.startsAt.toISOString(),
  });
}

export default async function EventDetailPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.summary,
    startDate: event.startsAt.toISOString(),
    ...(event.endsAt ? { endDate: event.endsAt.toISOString() } : {}),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: event.isPast ? "https://schema.org/EventScheduled" : "https://schema.org/EventScheduled",
    location: event.venue
      ? {
          "@type": "Place",
          name: event.venue.name,
          address: {
            "@type": "PostalAddress",
            addressLocality: event.venue.city,
            addressRegion: event.venue.region ?? undefined,
          },
        }
      : undefined,
    organizer: { "@type": "Organization", name: event.host ?? "Boston Latin School Association" },
    image: event.cover?.src,
  };

  return (
    <>
      <EventDetailHeader event={event} />
      <EventDetailBody event={event} />
      <JsonLd data={jsonLd} />
    </>
  );
}