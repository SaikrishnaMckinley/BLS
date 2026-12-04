import type { BlsContent } from "@blsa/types";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { MediaMap } from "@/lib/data/media";

export function BlsFaculty({ faculty, media }: { faculty: BlsContent["faculty"]; media: MediaMap }) {
  const photo = media[faculty.media];

  return (
    <Section id="faculty" tone="ivory" labelledBy="bls-faculty-title">
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
          <AdaptiveImage media={photo} minWidth={640} sizes="(min-width: 1024px) 40vw, 100vw" mat="parchment" />
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeader id="bls-faculty-title" eyebrow={faculty.eyebrow} title={faculty.title} size="xl" />
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-stone-strong sm:text-lede">{faculty.body}</p>
            <blockquote className="mt-12 border-l-2 border-gold pl-6">
              <p className="font-display text-display-sm text-purple-deep text-balance">“{faculty.quote.text}”</p>
              <footer className="mt-4 font-caps text-xs tracking-[0.14em] text-gold-deep uppercase">{faculty.quote.attribution}</footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
