import type { BlsContent } from "@blsa/types";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { MediaMap } from "@/lib/data/media";

export function BlsHeritage({
  heritage,
  media,
}: {
  heritage: BlsContent["heritage"];
  media: MediaMap;
}) {
  return (
    <Section id="heritage" tone="parchment" labelledBy="bls-heritage-title" className="overflow-hidden">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            id="bls-heritage-title"
            eyebrow={heritage.eyebrow}
            title={heritage.title}
            lede={heritage.lede}
            size="xl"
            className="max-w-3xl"
          />
        </Reveal>

        <ol className="relative mt-16 lg:mt-24">
          <div aria-hidden className="absolute top-0 bottom-0 left-[1.125rem] w-px bg-purple-deep/15 lg:left-1/2 lg:-translate-x-px" />
          {heritage.timeline.map((entry, index) => {
            const photo = entry.media ? media[entry.media] : undefined;
            const flip = index % 2 === 1;
            return (
              <Reveal key={entry.year + entry.title} delay={0.03 * index} as="li" className="relative grid gap-8 pb-14 lg:grid-cols-2 lg:gap-16 lg:pb-20">
                <div className={flip ? "lg:order-2 lg:pl-12" : "lg:pr-12 lg:text-right"}>
                  <div className={`flex items-start gap-4 lg:gap-0 ${flip ? "" : "lg:flex-row-reverse"}`}>
                    <span className="relative z-10 mt-1.5 flex size-4 shrink-0 rounded-full border-2 border-gold bg-gold lg:absolute lg:top-2 lg:left-1/2 lg:-translate-x-1/2" aria-hidden />
                    <div className={flip ? "lg:pt-1" : "lg:ml-auto lg:max-w-md lg:pt-1"}>
                      <p className="font-caps text-[0.75rem] tracking-[0.18em] text-gold-deep uppercase">{entry.year}</p>
                      <h3 className="mt-2 font-display text-display-sm text-purple-deep">{entry.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-stone-strong sm:text-base">{entry.body}</p>
                    </div>
                  </div>
                </div>
                <div className={flip ? "lg:order-1 lg:pr-12" : "lg:pl-12"}>
                  {photo ? (
                    <div className="relative aspect-[16/10] overflow-hidden shadow-[0_20px_50px_-24px_rgb(33_22_75/0.45)]">
                      <AdaptiveImage media={photo} minWidth={520} sizes="(min-width: 1024px) 40vw, 100vw" mat="lavender" />
                    </div>
                  ) : (
                    <div aria-hidden className="hidden h-full min-h-[6rem] lg:block" />
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}