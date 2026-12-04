import type { HomeContent } from "@blsa/types";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { MediaMap } from "@/lib/data/media";

export function HomeIntro({ intro, media }: { intro: HomeContent["intro"]; media: MediaMap }) {
  const [primarySlug, secondarySlug] = intro.media;
  const primary = primarySlug ? media[primarySlug] : undefined;
  const secondary = secondarySlug ? media[secondarySlug] : undefined;

  return (
    <Section id="about" tone="ivory" labelledBy="home-intro-title">
      <div className="container-page">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <div className="lg:col-span-5 lg:pt-2">
            <Reveal>
              <SectionHeader
                id="home-intro-title"
                eyebrow={intro.eyebrow}
                title={intro.title}
                size="xl"
                className="max-w-xl"
              />
            </Reveal>
            <div className="mt-10 space-y-6">
              {intro.body.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
                  <p className="text-base leading-relaxed text-stone-strong sm:text-[1.0625rem] sm:leading-[1.75]">{paragraph}</p>
                </Reveal>
              ))}
            </div>
            <p className="sr-only">Key facts about Boston Latin School</p>
            <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-12 sm:gap-x-10">
              {intro.stats.map((stat, index) => (
                <li key={stat.label}>
                  <Reveal delay={0.05 * index}>
                    <StatItem stat={stat} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-7 lg:min-h-[36rem]">
            <Reveal delay={0.12} className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[72%]">
              <AdaptiveImage
                media={primary}
                minWidth={720}
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 70vw, 100vw"
                mat="lavender"
                position="50% 35%"
              />
            </Reveal>
            {secondary ? (
              <Reveal delay={0.2} className="relative -mt-16 ml-[12%] aspect-[4/5] w-[58%] overflow-hidden shadow-[0_28px_60px_-28px_rgb(33_22_75/0.5)] sm:-mt-24 sm:w-[52%] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:aspect-[3/4] lg:w-[46%]">
                <AdaptiveImage
                  media={secondary}
                  minWidth={480}
                  sizes="(min-width: 1024px) 24vw, 52vw"
                  mat="parchment"
                  position="50% 40%"
                />
                <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-purple-deep/10" />
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
}

function StatItem({ stat }: { stat: HomeContent["intro"]["stats"][number] }) {
  return (
    <>
      <p className="font-display text-display-md leading-none text-purple-deep">{stat.value}</p>
      <p className="mt-2 font-caps text-[0.6875rem] tracking-[0.16em] text-gold-deep uppercase">{stat.label}</p>
      {stat.detail ? <p className="mt-1.5 text-sm leading-snug text-stone">{stat.detail}</p> : null}
    </>
  );
}