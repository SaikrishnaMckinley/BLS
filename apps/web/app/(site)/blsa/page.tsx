import type { Metadata } from "next";

import { BlsaAbout } from "@/components/blsa/about";
import { BlsaCommunity } from "@/components/blsa/community";
import { BlsaContact } from "@/components/blsa/contact";
import { BlsaEngagement } from "@/components/blsa/engagement";
import { BlsaHistory } from "@/components/blsa/history";
import { BlsaLeadership } from "@/components/blsa/leadership";
import { BlsaMission } from "@/components/blsa/mission";
import { BlsaSupport } from "@/components/blsa/support";
import { BlsaTrustees } from "@/components/blsa/trustees";
import { PageHero } from "@/components/shared/page-hero";
import { getPage } from "@/lib/data/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("blsa");
  const cover = page.media[page.content.hero.media];
  return pageMetadata({
    title: page.seoTitle ?? page.title,
    description: page.seoDescription ?? page.description ?? "",
    path: "/blsa",
    image: cover ? { src: cover.src, alt: cover.alt, width: cover.width, height: cover.height } : null,
  });
}

export default async function BlsaPage() {
  const page = await getPage("blsa");
  const { content, media } = page;

  return (
    <>
      <PageHero hero={content.hero} media={media} density="compact" />
      <BlsaAbout about={content.about} />
      <BlsaMission mission={content.mission} />
      <BlsaHistory history={content.history} />
      <BlsaCommunity community={content.community} media={media} />
      <BlsaEngagement engagement={content.engagement} />
      <BlsaLeadership leadership={content.leadership} media={media} />
      <BlsaTrustees trustees={content.leadership.trustees} />
      <BlsaSupport support={content.support} />
      <BlsaContact contact={content.contact} />
    </>
  );
}