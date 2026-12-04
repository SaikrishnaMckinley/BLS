import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleBody } from "@/components/bulletin/article-body";
import { ArticleHero } from "@/components/bulletin/article-hero";
import { ReadingProgress } from "@/components/bulletin/reading-progress";
import { RelatedArticles } from "@/components/bulletin/related-articles";
import { articleJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { getArticle, getArticleParams } from "@/lib/data/bulletin";

type Props = { params: Promise<{ edition: string; slug: string }> };

export const instant = false;

export async function generateStaticParams() {
  return getArticleParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { edition, slug } = await params;
  const article = await getArticle(edition, slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.dek,
    path: `/bulletin/${edition}/${slug}`,
    type: "article",
    image: article.hero
      ? { src: article.hero.src, alt: article.hero.alt, width: article.hero.width, height: article.hero.height }
      : null,
  });
}

export default async function BulletinArticlePage({ params }: Props) {
  const { edition, slug } = await params;
  const article = await getArticle(edition, slug);
  if (!article) notFound();

  const path = `/bulletin/${edition}/${slug}`;
  const jsonLd = articleJsonLd({
    title: article.title,
    description: article.dek,
    path,
    image: article.hero?.src ?? null,
    author: article.byline,
    section: article.section,
  });

  return (
    <>
      <ReadingProgress />
      <article>
        <ArticleHero article={article} />
        <div className="container-prose py-12 sm:py-16 lg:py-20">
          <ArticleBody blocks={article.body} media={article.media} />
        </div>
        <RelatedArticles
          editionSlug={article.edition.slug}
          previous={article.previous}
          next={article.next}
          related={article.related}
        />
      </article>
      <JsonLd data={jsonLd} />
    </>
  );
}
