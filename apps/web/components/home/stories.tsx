import type { HomeContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { StoryCard } from "@/components/shared/story-card";
import { Section, SectionHeader } from "@/components/site/section";
import type { StoryCard as StoryCardData } from "@/lib/data/community";

export function HomeStories({ section, stories }: { section: HomeContent["stories"]; stories: StoryCardData[] }) {
  const [lead, ...rest] = stories;

  return (
    <Section id="stories" tone="white" labelledBy="home-stories-title" spacing="tight" className="border-y border-line">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            id="home-stories-title"
            eyebrow={section.eyebrow}
            title={section.title}
            lede={section.lede}
            align="split"
            action={
              <Button asChild variant="ghost" size="lg" className="px-0 text-gold-deep hover:bg-transparent hover:text-purple">
                <Link href="/bulletin/fall-2026">
                  Read the Bulletin
                  <ArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
                </Link>
              </Button>
            }
          />
        </Reveal>

        {lead ? (
          <Reveal delay={0.1} className="mt-14 lg:mt-20">
            <StoryCard story={lead} variant="feature" />
          </Reveal>
        ) : null}

        {rest.length > 0 ? (
          <ul className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-x-8 lg:mt-16 lg:grid-cols-3 lg:gap-x-10">
            {rest.map((story, index) => (
              <li key={story.slug}>
                <Reveal delay={0.06 * index}>
                  <StoryCard story={story} variant="editorial" />
                </Reveal>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Section>
  );
}