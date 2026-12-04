import type { Metadata } from "next";

import { EventFilters } from "@/components/events/event-filters";
import { Reveal } from "@/components/motion/reveal";
import { EventCard } from "@/components/shared/event-card";
import { Section, SectionHeader } from "@/components/site/section";
import { getEventCategories, getEvents } from "@/lib/data/events";
import { pageMetadata } from "@/lib/seo";

/** Filters depend on searchParams; allow a blocking shell for this dynamic hub. */
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Upcoming Events",
    description:
      "Reunions, regional gatherings, young alumni evenings, and signature celebrations — discover Boston Latin School Association events near you.",
    path: "/events",
  });
}

type EventsPageProps = {
  searchParams: Promise<{ category?: string; view?: string }>;
};

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const params = await searchParams;
  const view = params.view === "past" ? "past" : "upcoming";
  const category = params.category?.trim() || undefined;

  const [events, categories] = await Promise.all([getEvents(), getEventCategories()]);

  let filtered = events.filter((event) => (view === "past" ? event.isPast : !event.isPast));
  if (category) {
    filtered = filtered.filter((event) => event.category.slug === category);
  }

  filtered.sort((a, b) => {
    const diff = a.startsAt.getTime() - b.startsAt.getTime();
    return view === "past" ? -diff : diff;
  });

  const featured = view === "upcoming" ? (filtered.find((event) => event.isFeatured) ?? filtered[0]) : undefined;
  const grid = featured ? filtered.filter((event) => event.slug !== featured.slug) : filtered;

  return (
    <>
      <section className="bg-purple-deep text-ivory">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span aria-hidden className="h-px w-10 bg-gold/70" />
            Upcoming Events
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-display-xl font-light text-balance">Reunions, receptions, and gatherings.</h1>
          <p className="mt-6 max-w-2xl text-lede text-ivory/80">
            Reconnect with classmates, meet alumni in your region, and celebrate Latin School — from School Street to cities around the world.
          </p>
        </div>
      </section>

      <Section tone="parchment" spacing="tight">
        <div className="container-page">
          <EventFilters categories={categories} activeCategory={category} view={view} />

          {filtered.length === 0 ? (
            <p className="mt-14 text-stone-strong">No events match this filter yet. Try another category or check back soon.</p>
          ) : (
            <>
              {featured && (
                <Reveal className="mt-14">
                  <EventCard event={featured} variant="featured" />
                </Reveal>
              )}

              {grid.length > 0 && (
                <div className="mt-10">
                  {view === "upcoming" ? (
                    <SectionHeader
                      eyebrow="On the calendar"
                      title={category ? categories.find((c) => c.slug === category)?.name ?? "Filtered events" : "All upcoming gatherings"}
                      className="mb-8"
                    />
                  ) : (
                    <SectionHeader eyebrow="Archive" title="Recent celebrations" className="mb-8" />
                  )}
                  <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {grid.map((event, index) => (
                      <Reveal key={event.slug} delay={0.04 * index} as="li">
                        <EventCard event={event} variant="grid" className="h-full" />
                      </Reveal>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </Section>
    </>
  );
}