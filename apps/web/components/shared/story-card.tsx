import { cn } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { StoryCard as StoryCardData } from "@/lib/data/community";

type StoryCardProps = {
  story: StoryCardData;
  variant?: "feature" | "editorial" | "compact";
  className?: string;
};

export function StoryCard({ story, variant = "editorial", className }: StoryCardProps) {
  if (variant === "feature") {
    return (
      <article className={cn("group relative grid overflow-hidden bg-purple-deep text-ivory lg:min-h-[34rem] lg:grid-cols-12", className)}>
        <Link href={story.href} className="absolute inset-0 z-10" aria-label={story.title} />
        <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:col-span-7 lg:aspect-auto">
          {story.cover && (
            <Image
              src={story.cover.src}
              alt={story.cover.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
              placeholder={story.cover.blurDataUrl ? "blur" : "empty"}
              blurDataURL={story.cover.blurDataUrl ?? undefined}
            />
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-purple-deep via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-purple-deep/80" />
        </div>
        <div className="relative flex flex-col justify-end p-8 sm:p-10 lg:col-span-5 lg:p-14">
          <p className="eyebrow text-gold">{story.kicker ?? story.category.name}</p>
          <h3 className="mt-4 font-display text-display-md text-balance transition-colors group-hover:text-gold-light">{story.title}</h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75 sm:text-base">{story.dek}</p>
          <span className="mt-8 inline-flex items-center gap-2 font-caps text-xs tracking-[0.16em] text-gold uppercase">
            Read the story
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className={cn("group", className)}>
        <Link href={story.href} className="block">
          <p className="eyebrow text-purple">{story.kicker ?? story.category.name}</p>
          <h3 className="mt-3 font-display text-xl leading-snug text-purple-deep transition-colors group-hover:text-purple">{story.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-strong">{story.dek}</p>
        </Link>
      </article>
    );
  }

  return (
    <article className={cn("group flex h-full flex-col", className)}>
      <Link href={story.href} className="relative block aspect-[4/5] overflow-hidden bg-parchment">
        {story.cover && (
          <Image
            src={story.cover.src}
            alt={story.cover.alt}
            fill
            sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
            placeholder={story.cover.blurDataUrl ? "blur" : "empty"}
            blurDataURL={story.cover.blurDataUrl ?? undefined}
          />
        )}
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className="eyebrow text-purple">{story.kicker ?? story.category.name}</p>
        <h3 className="mt-3 font-display text-display-sm leading-snug text-purple-deep">
          <Link href={story.href} className="link-underline transition-colors hover:text-purple">
            {story.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-stone-strong">{story.dek}</p>
        {story.readingMinutes ? (
          <p className="mt-4 font-caps text-[0.6875rem] tracking-[0.16em] text-stone uppercase">{story.readingMinutes} min read</p>
        ) : null}
      </div>
    </article>
  );
}
