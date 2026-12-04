import type { BlsaContent } from "@blsa/types";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { MediaMap } from "@/lib/data/media";

export function BlsaCommunity({
  community,
  media,
}: {
  community: BlsaContent["community"];
  media: MediaMap;
}) {
  const photo = media[community.media];

  return (
    <Section tone="parchment" labelledBy="blsa-community-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="blsa-community-title" eyebrow={community.eyebrow} title={community.title} lede={community.lede} align="split" size="xl" />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <ul className="grid gap-px bg-line lg:col-span-6">
            {community.audiences.map((audience, index) => (
              <Reveal key={audience.title} delay={0.04 * index} as="li" className="bg-parchment p-7 sm:p-8">
                <h3 className="font-display text-2xl text-purple-deep">{audience.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-strong sm:text-base">{audience.body}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.1} className="relative min-h-[20rem] lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
              <AdaptiveImage media={photo} minWidth={600} sizes="(min-width: 1024px) 42vw, 100vw" mat="lavender" position="50% 28%" />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}