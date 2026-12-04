import { Badge, cn } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { formatEventDay, formatPrice, venueLine } from "@/lib/format";
import type { EventSummary } from "@/lib/data/events";

type EventCardProps = {
  event: EventSummary;
  variant?: "featured" | "row" | "grid";
  className?: string;
};

export function EventCard({ event, variant = "grid", className }: EventCardProps) {
  const day = formatEventDay(event.startsAt, event.timezone);
  const href = `/events/${event.slug}`;

  if (variant === "featured") {
    return (
      <article className={cn("group relative overflow-hidden bg-ink text-ivory", className)}>
        <Link href={href} className="absolute inset-0 z-10" aria-label={event.title} />
        <div className="relative aspect-[16/11] sm:aspect-[21/9]">
          {event.cover && (
            <Image
              src={event.cover.src}
              alt={event.cover.alt}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
              placeholder={event.cover.blurDataUrl ? "blur" : "empty"}
              blurDataURL={event.cover.blurDataUrl ?? undefined}
            />
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="gold">{event.category.name}</Badge>
          </div>
          <h3 className="mt-4 max-w-3xl font-display text-display-md text-balance">{event.title}</h3>
          <p className="mt-3 max-w-2xl text-sm text-ivory/75 sm:text-base">{event.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-caps text-xs tracking-[0.14em] text-gold uppercase">
            <span>
              {day.weekday} · {day.month} {day.day}, {day.year}
            </span>
            <span>{venueLine(event.venue)}</span>
            <span className="inline-flex items-center gap-1.5">
              {event.status === "registration_open" ? "Register" : "View details"}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "row") {
    return (
      <article className={cn("group grid gap-5 border-t border-line py-7 sm:grid-cols-[5.5rem_1fr_auto] sm:items-start", className)}>
        <time dateTime={event.startsAt.toISOString()} className="flex flex-col">
          <span className="font-caps text-[0.6875rem] tracking-[0.16em] text-stone uppercase">{day.month}</span>
          <span className="font-display text-4xl leading-none text-purple-deep">{day.day}</span>
          <span className="mt-1 font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase">{day.weekday}</span>
        </time>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{event.category.name}</Badge>
          </div>
          <h3 className="mt-3 font-display text-display-sm text-purple-deep">
            <Link href={href} className="link-underline hover:text-purple">
              {event.title}
            </Link>
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-strong">{event.summary}</p>
          <p className="mt-3 text-sm text-stone">{venueLine(event.venue)}</p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <p className="font-caps text-xs tracking-[0.14em] text-purple uppercase">
            {event.fromPriceCents == null ? "Details" : `From ${formatPrice(event.fromPriceCents)}`}
          </p>
          <Link href={href} className="inline-flex items-center gap-1.5 font-caps text-xs tracking-[0.14em] text-gold-deep uppercase hover:text-purple">
            {event.status === "registration_open" ? "RSVP" : "View"}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className={cn("group flex h-full flex-col overflow-hidden border border-line bg-white", className)}>
      <Link href={href} className="relative block aspect-[16/11] overflow-hidden bg-parchment">
        {event.cover && (
          <Image
            src={event.cover.src}
            alt={event.cover.alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
            placeholder={event.cover.blurDataUrl ? "blur" : "empty"}
            blurDataURL={event.cover.blurDataUrl ?? undefined}
          />
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Badge tone="purple">{event.category.name}</Badge>
          {event.verification === "verified" ? <Badge tone="success">Verified</Badge> : null}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <time dateTime={event.startsAt.toISOString()} className="font-caps text-[0.6875rem] tracking-[0.16em] text-stone uppercase">
          {day.weekday}, {day.month} {day.day}
        </time>
        <h3 className="mt-2 font-display text-xl leading-snug text-purple-deep">
          <Link href={href} className="hover:text-purple">
            {event.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-stone-strong">{event.summary}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="text-xs text-stone">{venueLine(event.venue)}</span>
          <span className="inline-flex items-center gap-1 font-caps text-[0.6875rem] tracking-[0.14em] text-gold-deep uppercase">
            {event.status === "registration_open" ? "RSVP" : "Details"}
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
