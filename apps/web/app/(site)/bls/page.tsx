import type { Metadata } from "next";

import { BlsAcademics } from "@/components/bls/academics";
import { BlsAchievements } from "@/components/bls/achievements";
import { BlsExploreCta } from "@/components/bls/explore-cta";
import { BlsFaculty } from "@/components/bls/faculty";
import { BlsHeritage } from "@/components/bls/heritage";
import { BlsIntroduction } from "@/components/bls/introduction";
import { BlsStudentLife } from "@/components/bls/student-life";
import { BlsValues } from "@/components/bls/values";
import { PageHero } from "@/components/shared/page-hero";
import { getPage } from "@/lib/data/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("bls");
  const cover = page.media[page.content.hero.media];
  return pageMetadata({
    title: page.seoTitle ?? page.title,
    description: page.seoDescription ?? page.description ?? "",
    path: "/bls",
    image: cover ? { src: cover.src, alt: cover.alt, width: cover.width, height: cover.height } : null,
  });
}

export default async function BlsPage() {
  const page = await getPage("bls");
  const { content, media } = page;

  return (
    <>
      <PageHero hero={content.hero} media={media} />
      <BlsIntroduction introduction={content.introduction} />
      <BlsHeritage heritage={content.heritage} media={media} />
      <BlsAcademics academics={content.academics} />
      <BlsStudentLife studentLife={content.studentLife} media={media} />
      <BlsValues values={content.values} />
      <BlsFaculty faculty={content.faculty} media={media} />
      <BlsAchievements achievements={content.achievements} />
      <BlsExploreCta cta={content.cta} />
    </>
  );
}