import type { HomeContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { MediaMap } from "@/lib/data/media";

export function HomeCommunity({
  community,
  media,
}: {
  community: HomeContent["community"];
  media: MediaMap;
}) {
  const photo = media[community.media];

  return (
    <Section id="community" tone="lavender" labelledBy="home-community-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            id="home-community-title"
            eyebrow={community.eyebrow}
            title={community.title}
            lede={community.body}
            align="split"
            size="xl"
            action={
              <Button asChild variant="outline" size="lg">
                <Link href="/blsa">
                  Explore the Association
                  <ArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
                </Link>
              </Button>
            }
          />
        </Reveal>

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:items-start lg:gap-12">
          <ol className="grid gap-0 lg:col-span-5 lg:gap-0">
            {community.pillars.map((pillar, index) => (
              <li
                key={pillar.title}
                className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-purple-deep/12 py-8 first:border-t-0 first:pt-0 lg:grid-cols-[4rem_1fr]"
              >
                <Reveal delay={0.05 * index} className="contents">
                  <span className="font-display text-3xl leading-none text-gold-deep/90 lg:text-4xl">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-display-sm text-purple-deep">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone-strong sm:text-base">{pillar.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="relative lg:col-span-7">
            <Reveal delay={0.15} className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/11] lg:aspect-[5/6]">
              <AdaptiveImage
                media={photo}
                minWidth={640}
                sizes="(min-width: 1024px) 42vw, 100vw"
                mat="purple"
                position="50% 30%"
              />
            </Reveal>
            <Reveal delay={0.22} className="relative z-10 mx-6 -mt-10 bg-purple-deep px-8 py-10 text-ivory sm:mx-10 lg:absolute lg:right-0 lg:bottom-0 lg:mx-0 lg:max-w-md lg:translate-y-1/4">
              <blockquote>
                <p className="font-display text-xl leading-relaxed text-balance sm:text-2xl">&ldquo;{community.quote.text}&rdquo;</p>
                <footer className="mt-6 font-caps text-[0.6875rem] leading-relaxed tracking-[0.14em] text-gold/90 uppercase">
                  {community.quote.attribution}
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}