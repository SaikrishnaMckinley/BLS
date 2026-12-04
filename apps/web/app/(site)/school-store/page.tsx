import type { Metadata } from "next";

import { PageHero } from "@/components/shared/page-hero";
import { StoreCategories } from "@/components/store/categories";
import { StoreCta } from "@/components/store/store-cta";
import { StoreIntro } from "@/components/store/intro";
import { StoreVisit } from "@/components/store/visit";
import { getPage } from "@/lib/data/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("school-store");
  const cover = page.media[page.content.hero.media];
  return pageMetadata({
    title: page.seoTitle ?? page.title,
    description: page.seoDescription ?? page.description ?? "",
    path: "/school-store",
    image: cover ? { src: cover.src, alt: cover.alt, width: cover.width, height: cover.height } : null,
  });
}

export default async function SchoolStorePage() {
  const page = await getPage("school-store");
  const { content, media } = page;

  return (
    <>
      <PageHero hero={content.hero} media={media} density="compact" />
      <StoreIntro intro={content.intro} />
      <StoreCategories categories={content.categories} />
      <StoreVisit visit={content.visit} />
      <StoreCta cta={content.cta} />
    </>
  );
}