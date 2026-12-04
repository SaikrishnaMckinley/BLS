import type { HomeContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { EventCard } from "@/components/shared/event-card";
import { Section, SectionHeader } from "@/components/site/section";
import type { EventSummary } from "@/lib/data/events";

export function HomeEvents({ section, events }: { section: HomeContent["events"]; events: EventSummary[] }) {
  const featured = events.find((e) => e.isFeatured) ?? events[0];
  const rows = events.filter((e) => e.slug !== featured?.slug).slice(0, 4);

  return (
    <Section id="events" tone="parchment" labelledBy="home-events-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            id="home-events-title"
            eyebrow={section.eyebrow}
            title={section.title}
            lede={section.lede}
            align="split"
            action={
              <Button asChild variant="outline" size="lg">
                <Link href="/events">
                  View all events
                  <ArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
                </Link>
              </Button>
            }
          />
        </Reveal>

        {featured ? (
          <Reveal delay={0.1} className="mt-14 lg:mt-20">
            <EventCard event={featured} variant="featured" />
          </Reveal>
        ) : (
          <p className="mt-14 text-stone-strong">New gatherings will be announced soon.</p>
        )}

        {rows.length > 0 ? (
          <div className="mt-6 lg:mt-10">
            {rows.map((event, index) => (
              <Reveal key={event.slug} delay={0.05 * index}>
                <EventCard event={event} variant="row" />
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </Section>
  );
}