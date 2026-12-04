import type { Metadata } from "next";

import { DonationSection } from "@/components/giving/donation-section";
import { GivingFaq } from "@/components/giving/giving-faq";
import { GivingWhy } from "@/components/giving/giving-why";
import { ImpactAreas } from "@/components/giving/impact-areas";
import { WaysToGive } from "@/components/giving/ways-to-give";
import { PageHero } from "@/components/shared/page-hero";
import { getCampaigns, getDonationPresets } from "@/lib/data/community";
import { getPage } from "@/lib/data/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("giving");
  const cover = page.media[page.content.hero.media];
  return pageMetadata({
    title: page.seoTitle ?? page.title,
    description: page.seoDescription ?? page.description ?? "",
    path: "/giving",
    image: cover ? { src: cover.src, alt: cover.alt, width: cover.width, height: cover.height } : null,
  });
}

export default async function GivingPage() {
  const page = await getPage("giving");
  const [campaigns, presets] = await Promise.all([getCampaigns(), getDonationPresets()]);

  return (
    <>
      <PageHero hero={page.content.hero} media={page.media} />
      <GivingWhy why={page.content.why} />
      <ImpactAreas impact={page.content.impact} campaigns={campaigns} />
      <DonationSection campaigns={campaigns} presets={presets} />
      <WaysToGive ways={page.content.ways} />
      <GivingFaq faq={page.content.faq} />
    </>
  );
}