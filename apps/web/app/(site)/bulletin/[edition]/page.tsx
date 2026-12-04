import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/bulletin/article-card";
import { EditionCover } from "@/components/bulletin/edition-cover";
import { TableOfContents } from "@/components/bulletin/table-of-contents";
import { Section, SectionHeader } from "@/components/site/section";
import { getEdition } from "@/lib/data/bulletin";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ edition: string }> };

export const instant = false;

export async function generateStaticParams() {
  return [{ edition: "fall-2026" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { edition: slug } = await params;
  const edition = await getEdition(slug);
  if (!edition) return {};
  return pageMetadata({
    title: `${edition.title} · ${edition.theme}`,
    description: edition.dek ?? `The ${edition.season} ${edition.year} BLSA Bulletin.`,
    path: `/bulletin/${edition.slug}`,
    image: edition.cover
      ? { src: edition.cover.src, alt: edition.cover.alt, width: edition.cover.width, height: edition.cover.height }
      : null,
  });
}

export default async function BulletinEditionPage({ params }: Props) {
  const { edition: slug } = await params;
  const edition = await getEdition(slug);
  if (!edition) notFound();

  const features = edition.articles.filter((a) => a.section === "feature" || a.heroLayout === "feature");
  const featureSlugs = new Set(features.slice(0, 3).map((a) => a.slug));
  const rest = edition.articles.filter((a) => !featureSlugs.has(a.slug));
  const first = edition.articles[0]?.slug;

  return (
    <>
      <EditionCover edition={edition} firstArticleSlug={first} />
      <Section id="bulletin-contents" tone="ivory" labelledBy="bulletin-toc-title">
        <div className="container-page">
          <SectionHeader
            id="bulletin-toc-title"
            eyebrow={`${edition.season} ${edition.year}`}
            title="In this issue"
            lede="Fourteen stories of curiosity — from physics classrooms and Assembly Hall to alumni laboratories, clinics, and stages around the world."
            size="lg"
            align="split"
          />
          <div className="mt-14">
            <TableOfContents edition={edition} />
          </div>
        </div>
      </Section>

      {features.length > 0 ? (
        <Section tone="parchment" labelledBy="bulletin-features-title">
          <div className="container-page">
            <SectionHeader id="bulletin-features-title" eyebrow="Features" title="Minds in motion" size="md" />
            <div className="mt-12 space-y-10">
              {features.slice(0, 3).map((article, index) => (
                <ArticleCard key={article.slug} article={article} editionSlug={edition.slug} variant={index === 0 ? "feature" : "standard"} />
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      <Section tone="white" labelledBy="bulletin-all-title" spacing="tight">
        <div className="container-page">
          <SectionHeader id="bulletin-all-title" eyebrow="The edition" title="Continue reading" size="md" />
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} editionSlug={edition.slug} variant="standard" />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
