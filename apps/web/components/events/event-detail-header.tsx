import { Badge } from "@blsa/ui";
import Image from "next/image";

import { EventStatusBadge } from "@/components/events/event-status";
import { VerificationBadge } from "@/components/events/verification-badge";
import type { EventDetail } from "@/lib/data/events";
import { formatEventDateRange, formatEventTimeRange, formatPrice, venueLine } from "@/lib/format";

export function EventDetailHeader({ event }: { event: EventDetail }) {
  const spots =
    event.spotsRemaining == null ? null : event.spotsRemaining === 0 ? "At capacity" : `${event.spotsRemaining} spots remaining`;

  return (
    <header className="relative overflow-hidden bg-purple-deep text-ivory">
      <div className="grid lg:min-h-[min(58svh,36rem)] lg:grid-cols-12">
        <div className="relative order-first aspect-[16/11] lg:order-last lg:col-span-5 lg:aspect-auto xl:col-span-6">
          {event.cover && (
            <Image
              src={event.cover.src}
              alt={event.cover.alt}
              fill
              priority
              sizes="(min-width: 1280px) 50vw, (min-width: 1024px) 42vw, 100vw"
              placeholder={event.cover.blurDataUrl ? "blur" : "empty"}
              blurDataURL={event.cover.blurDataUrl ?? undefined}
              className="object-cover"
            />
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-purple-deep via-purple-deep/25 to-transparent lg:bg-gradient-to-r lg:from-purple-deep lg:via-purple-deep/20 lg:to-transparent" />
        </div>

        <div className="flex flex-col justify-end lg:col-span-7 lg:justify-center xl:col-span-6">
          <div className="container-page py-12 lg:mr-0 lg:max-w-none lg:py-20 lg:pr-12 lg:pl-[max(3rem,calc((100vw-84rem)/2+3rem))]">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="gold">{event.category.name}</Badge>
              <VerificationBadge verification={event.verification} />
              <EventStatusBadge status={event.status} />
            </div>
            <h1 className="mt-6 font-display text-display-lg font-light text-balance">{event.title}</h1>
            <p className="mt-5 max-w-2xl text-lede text-ivory/80">{event.summary}</p>
            <dl className="mt-8 grid gap-4 border-t border-ivory/15 pt-8 sm:grid-cols-2">
              <div>
                <dt className="font-caps text-[0.6875rem] tracking-[0.16em] text-gold uppercase">When</dt>
                <dd className="mt-2 text-sm text-ivory/90">{formatEventDateRange(event.startsAt, event.endsAt, event.timezone)}</dd>
                <dd className="mt-1 text-sm text-ivory/70">{formatEventTimeRange(event.startsAt, event.endsAt, event.timezone)}</dd>
              </div>
              <div>
                <dt className="font-caps text-[0.6875rem] tracking-[0.16em] text-gold uppercase">Where</dt>
                <dd className="mt-2 text-sm text-ivory/90">{venueLine(event.venue)}</dd>
                {event.host && <dd className="mt-1 text-sm text-ivory/70">Hosted by {event.host}</dd>}
              </div>
              <div>
                <dt className="font-caps text-[0.6875rem] tracking-[0.16em] text-gold uppercase">Tickets</dt>
                <dd className="mt-2 text-sm text-ivory/90">
                  {event.fromPriceCents == null ? "Details at registration" : `From ${formatPrice(event.fromPriceCents)}`}
                </dd>
              </div>
              {spots && (
                <div>
                  <dt className="font-caps text-[0.6875rem] tracking-[0.16em] text-gold uppercase">Availability</dt>
                  <dd className="mt-2 text-sm text-ivory/90">{spots}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </header>
  );
}