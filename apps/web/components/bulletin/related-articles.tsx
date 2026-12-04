import { cn } from "@blsa/ui";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import type { ArticleSummary } from "@/lib/data/bulletin";
import { ArticleCard } from "./article-card";

type RelatedArticlesProps = {
  editionSlug: string;
  previous: ArticleSummary | null;
  next: ArticleSummary | null;
  related: ArticleSummary[];
  className?: string;
};

export function RelatedArticles({ editionSlug, previous, next, related, className }: RelatedArticlesProps) {
  return (
    <section className={cn("border-t border-line bg-parchment/50", className)} aria-labelledby="related-articles-heading">
      <nav aria-label="Previous and next article" className="container-page grid gap-4 border-b border-line py-8 sm:grid-cols-2 sm:gap-8">
        <NavLink
          direction="prev"
          href={previous ? `/bulletin/${editionSlug}/${previous.slug}` : undefined}
          label={previous?.title}
          kicker={previous?.kicker}
        />
        <NavLink
          direction="next"
          href={next ? `/bulletin/${editionSlug}/${next.slug}` : undefined}
          label={next?.title}
          kicker={next?.kicker}
          className="sm:text-right"
        />
      </nav>

      {related.length > 0 ? (
        <div className="container-page py-12 lg:py-16">
          <h2 id="related-articles-heading" className="font-display text-display-sm text-purple-deep">
            More from this issue
          </h2>
          <ul className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {related.map((article) => (
              <li key={article.slug}>
                <ArticleCard editionSlug={editionSlug} article={article} variant="standard" />
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <Link href={`/bulletin/${editionSlug}#bulletin-contents`} className="font-caps text-xs tracking-[0.14em] text-purple uppercase link-underline">
              Return to table of contents
            </Link>
          </p>
        </div>
      ) : null}
    </section>
  );
}

function NavLink({
  direction,
  href,
  label,
  kicker,
  className,
}: {
  direction: "prev" | "next";
  href?: string;
  label?: string;
  kicker?: string | null;
  className?: string;
}) {
  const Icon = direction === "prev" ? ArrowLeft : ArrowRight;
  if (!href || !label) {
    return <div className={className} />;
  }
  return (
    <Link href={href} className={cn("group flex flex-col gap-2 py-2 transition-colors", className)}>
      <span className={cn("inline-flex items-center gap-2 font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase", direction === "next" && "sm:justify-end")}>
        {direction === "prev" ? (
          <>
            <Icon className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            Previous
          </>
        ) : (
          <>
            Next
            <Icon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </span>
      {kicker ? <span className={cn("font-caps text-[0.6875rem] tracking-[0.12em] text-purple uppercase", direction === "next" && "sm:text-right")}>{kicker}</span> : null}
      <span className={cn("font-display text-xl leading-snug text-purple-deep group-hover:text-purple", direction === "next" && "sm:text-right")}>{label}</span>
    </Link>
  );
}