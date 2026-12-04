const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const usdCents = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

export function formatCurrency(cents: number, { exact = false } = {}): string {
  if (!exact && cents % 100 === 0) return usd.format(cents / 100);
  return usdCents.format(cents / 100);
}

export function formatPrice(cents: number): string {
  return cents === 0 ? "Free" : formatCurrency(cents);
}

/** ’73 style class year. */
export function classYear(year: number | null | undefined): string {
  if (!year) return "";
  return `’${String(year).slice(-2)}`;
}

function parts(date: Date, timeZone: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", { timeZone, ...options }).format(date);
}

export function formatEventDay(date: Date, timeZone = "America/New_York") {
  return {
    weekday: parts(date, timeZone, { weekday: "short" }),
    month: parts(date, timeZone, { month: "short" }),
    day: parts(date, timeZone, { day: "numeric" }),
    year: parts(date, timeZone, { year: "numeric" }),
  };
}

export function formatEventDate(date: Date, timeZone = "America/New_York"): string {
  return parts(date, timeZone, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

function formatTime(date: Date, timeZone: string): string {
  return parts(date, timeZone, { hour: "numeric", minute: "2-digit" }).replace(":00", "").replace("AM", "a.m.").replace("PM", "p.m.");
}

export function formatEventTimeRange(start: Date, end: Date | null, timeZone = "America/New_York"): string {
  const sameDay = end && parts(start, timeZone, { dateStyle: "short" }) === parts(end, timeZone, { dateStyle: "short" });
  const zone = parts(start, timeZone, { timeZoneName: "short" }).split(" ").pop();
  if (!end) return `${formatTime(start, timeZone)} ${zone}`;
  if (sameDay) return `${formatTime(start, timeZone)} – ${formatTime(end, timeZone)} ${zone}`;
  return `${parts(start, timeZone, { month: "short", day: "numeric" })} – ${parts(end, timeZone, { month: "short", day: "numeric" })}`;
}

export function formatEventDateRange(start: Date, end: Date | null, timeZone = "America/New_York"): string {
  if (end && parts(start, timeZone, { dateStyle: "short" }) !== parts(end, timeZone, { dateStyle: "short" })) {
    const sameMonth = parts(start, timeZone, { month: "long" }) === parts(end, timeZone, { month: "long" });
    return sameMonth
      ? `${parts(start, timeZone, { weekday: "short", month: "long", day: "numeric" })} – ${parts(end, timeZone, { weekday: "short", day: "numeric", year: "numeric" })}`
      : `${parts(start, timeZone, { month: "long", day: "numeric" })} – ${parts(end, timeZone, { month: "long", day: "numeric", year: "numeric" })}`;
  }
  return formatEventDate(start, timeZone);
}

export function formatDate(date: Date | string, style: "long" | "medium" | "short" = "medium"): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: style, timeZone: "America/New_York" }).format(new Date(date));
}

export function venueLine(venue: { name: string; city: string; region: string | null } | null): string {
  if (!venue) return "Location to be announced";
  return `${venue.name}, ${venue.city}${venue.region ? `, ${venue.region}` : ""}`;
}
