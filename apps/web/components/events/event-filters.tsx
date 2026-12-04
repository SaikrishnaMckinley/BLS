"use client";

import { cn } from "@blsa/ui";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Category = { slug: string; name: string };

type EventFiltersProps = {
  categories: Category[];
  activeCategory?: string;
  view: "upcoming" | "past";
};

export function EventFilters({ categories, activeCategory, view }: EventFiltersProps) {
  const pathname = usePathname();

  function hrefFor(category?: string, nextView: "upcoming" | "past" = view) {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (nextView === "past") params.set("view", "past");
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <FilterChip href={hrefFor(undefined, view)} active={!activeCategory}>
          All gatherings
        </FilterChip>
        {categories.map((category) => (
          <FilterChip key={category.slug} href={hrefFor(category.slug, view)} active={activeCategory === category.slug}>
            {category.name}
          </FilterChip>
        ))}
      </div>

      <div className="inline-flex rounded-sm border border-line bg-white p-1" role="tablist" aria-label="Event timeframe">
        <ViewTab href={hrefFor(activeCategory, "upcoming")} active={view === "upcoming"}>
          Upcoming
        </ViewTab>
        <ViewTab href={hrefFor(activeCategory, "past")} active={view === "past"}>
          Past events
        </ViewTab>
      </div>
    </div>
  );
}

function FilterChip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-sm border px-3.5 py-2 font-caps text-[0.6875rem] tracking-[0.12em] uppercase transition-colors",
        active ? "border-purple-deep bg-purple-deep text-ivory" : "border-line bg-white text-stone-strong hocus:border-purple hocus:text-purple-deep",
      )}
    >
      {children}
    </Link>
  );
}

function ViewTab({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      role="tab"
      aria-selected={active}
      className={cn(
        "rounded-xs px-4 py-2 text-sm font-medium transition-colors",
        active ? "bg-purple-deep text-ivory" : "text-stone-strong hocus:text-purple-deep",
      )}
    >
      {children}
    </Link>
  );
}