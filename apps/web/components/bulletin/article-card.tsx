import { cn } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import type { ArticleSummary } from "@/lib/data/bulletin";

type ArticleCardProps = {
  editionSlug: string;
  article: ArticleSummary;
  variant?: "feature" | "standard";
  className?: string;
};

export function ArticleCard({ editionSlug, article, variant = "standard", className }: ArticleCardProps) {
  const href = `/bulletin/${editionSlug}/${article.slug}`;

  if (variant === "feature") {
    return (
      <article className={cn("group relative grid overflow-hidden bg-purple-deep text-ivory lg:min-h-[32rem] lg:grid-cols-12", className)}>
        <Link href={href} className="absolute inset-0 z-10" aria-label={article.title} />
        <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:col-span-7 lg:aspect-auto">
          <AdaptiveImage media={article.hero} minWidth={720} sizes="(min-width: 1024px) 58vw, 100vw" mat="purple" preload={false} />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-purple-deep via-purple-deep/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-purple-deep/85" />
        </div>
        <div className="relative flex flex-col justify-end p-8 sm:p-10 lg:col-span-5 lg:p-12">
          <p className="eyebrow text-gold">{article.kicker ?? article.section}</p>
          {article.subject ? <p className="mt-2 text-sm text-ivory/70">{article.subject}</p> : null}
          <h3 className="mt-3 font-display text-display-md text-balance transition-colors group-hover:text-gold-light">{article.title}</h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/78 sm:text-base">{article.dek}</p>
          <p className="mt-6 flex items-center gap-4 font-caps text-[0.6875rem] tracking-[0.16em] text-ivory/55 uppercase">
            <span>{article.readingMinutes} min read</span>
            {article.pageStart ? <span>Page {article.pageStart}</span> : null}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 font-caps text-xs tracking-[0.16em] text-gold uppercase">
            Read
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    );
  }

  return (
    <article className={cn("group flex h-full flex-col border-t border-line pt-8", className)}>
      <Link
        href={href}
        className="relative block aspect-[5/4] overflow-hidden bg-parchment sm:aspect-[4/3]"
      >
        <AdaptiveImage media={article.hero} minWidth={320} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw" mat="parchment" />
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className="eyebrow text-purple">{article.kicker ?? article.section}</p>
        <h3 className="mt-3 font-display text-display-sm leading-snug text-purple-deep">
          <Link href={href} className="link-underline transition-colors hover:text-purple">
            {article.title}
          </Link>
        </h3>
        {article.subject ? <p className="mt-1 text-sm text-stone-strong">{article.subject}</p> : null}
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-stone-strong">{article.dek}</p>
        <p className="mt-4 font-caps text-[0.6875rem] tracking-[0.16em] text-stone uppercase">
          {article.readingMinutes} min read
          {article.pageStart ? ` · Page ${article.pageStart}` : ""}
        </p>
      </div>
    </article>
  );
}