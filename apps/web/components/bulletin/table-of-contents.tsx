import { cn } from "@blsa/ui";
import Link from "next/link";

import type { ArticleSummary, Edition } from "@/lib/data/bulletin";
import { groupArticlesBySection } from "@/lib/bulletin/sections";

type TableOfContentsProps = {
  edition: Edition;
  className?: string;
};

export function TableOfContents({ edition, className }: TableOfContentsProps) {
  const groups = groupArticlesBySection(edition.articles);

  return (
    <nav id="bulletin-contents" aria-label="Table of contents" className={cn("scroll-mt-28", className)}>
      <div className="mb-10 border-b border-line pb-6 lg:mb-14">
        <p className="eyebrow text-purple">In this issue</p>
        <h2 className="mt-3 font-display text-display-lg text-purple-deep">Table of contents</h2>
      </div>
      <ol className="space-y-12 lg:space-y-16">
        {groups.map((group) => (
          <li key={group.section}>
            <h3 className="font-display text-2xl text-purple-deep">{group.label}</h3>
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {group.articles.map((article) => (
                <TocRow key={article.slug} editionSlug={edition.slug} article={article} />
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function TocRow({ editionSlug, article }: { editionSlug: string; article: ArticleSummary }) {
  const href = `/bulletin/${editionSlug}/${article.slug}`;
  return (
    <li>
      <Link href={href} className="group grid gap-2 py-5 transition-colors sm:grid-cols-[auto_1fr_auto] sm:items-baseline sm:gap-8">
        {article.pageStart ? (
          <span className="font-caps text-[0.6875rem] tracking-[0.16em] text-stone tabular-nums uppercase sm:w-12">{article.pageStart}</span>
        ) : (
          <span className="hidden sm:block sm:w-12" aria-hidden />
        )}
        <span>
          <span className="block font-caps text-[0.6875rem] tracking-[0.14em] text-purple uppercase">{article.kicker}</span>
          <span className="mt-1 block font-display text-xl leading-snug text-purple-deep transition-colors group-hover:text-purple sm:text-2xl">
            {article.title}
          </span>
          {article.subject ? <span className="mt-1 block text-sm text-stone-strong">{article.subject}</span> : null}
        </span>
        <span className="font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase sm:text-right">{article.readingMinutes} min</span>
      </Link>
    </li>
  );
}