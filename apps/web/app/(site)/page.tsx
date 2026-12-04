import type { Metadata } from "next";

import { HomeBulletin } from "@/components/home/bulletin";
import { HomeCommunity } from "@/components/home/community";
import { HomeEvents } from "@/components/home/events";
import { HomeHero } from "@/components/home/hero";
import { HomeImpact } from "@/components/home/impact";
import { HomeIntro } from "@/components/home/intro";
import { HomeMission } from "@/components/home/mission";
import { HomeStore } from "@/components/home/store";
import { HomeStories } from "@/components/home/stories";
import { getEdition } from "@/lib/data/bulletin";
import { getStories } from "@/lib/data/community";
import { HOME_MISSION_DEFAULT } from "@/lib/content/home-defaults";
import { getPage } from "@/lib/data/content";
import { getEvents } from "@/lib/data/events";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("home");
  const cover = page.media[page.content.hero.media];
  return pageMetadata({
    title: page.seoTitle ?? page.title,
    description: page.seoDescription ?? page.description ?? "",
    path: "/",
    image: cover ? { src: cover.src, alt: cover.alt, width: cover.width, height: cover.height } : null,
  });
}

export default async function HomePage() {
  const page = await getPage("home");
  const [stories, events, edition] = await Promise.all([
    getStories({ featured: true, limit: 4 }),
    getEvents(),
    getEdition("fall-2026"),
  ]);

  const upcoming = events.filter((event) => !event.isPast);

  const mission = page.content.mission ?? HOME_MISSION_DEFAULT;

  return (
    <>
      <HomeHero hero={page.content.hero} media={page.media} />
      <HomeIntro intro={page.content.intro} media={page.media} />
      <HomeMission mission={mission} />
      <HomeStories section={page.content.stories} stories={stories} />
      <HomeCommunity community={page.content.community} media={page.media} />
      <HomeImpact impact={page.content.impact} media={page.media} />
      <HomeEvents section={page.content.events} events={upcoming} />
      <HomeBulletin section={page.content.bulletin} edition={edition} />
      <HomeStore store={page.content.store} />
    </>
  );
}