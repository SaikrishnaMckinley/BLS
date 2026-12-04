import type { BlsaContent } from "@blsa/types";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { MediaMap } from "@/lib/data/media";

export function BlsaLeadership({
  leadership,
  media,
}: {
  leadership: BlsaContent["leadership"];
  media: MediaMap;
}) {
  const { letter, staff } = leadership;
  const photo = media[letter.media];

  return (
    <Section tone="purple" labelledBy="blsa-leadership-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="blsa-leadership-title" eyebrow={leadership.eyebrow} title={leadership.title} tone="dark" size="xl" />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/11] lg:aspect-[4/5]">
              <AdaptiveImage media={photo} minWidth={560} sizes="(min-width: 1024px) 36vw, 100vw" mat="purple" position="50% 25%" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <blockquote className="border-l-2 border-gold pl-8">
                <p className="font-display text-2xl leading-relaxed text-ivory text-balance sm:text-3xl">&ldquo;{letter.quote}&rdquo;</p>
              </blockquote>
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {letter.people.map((person, index) => (
                <Reveal key={person.name} delay={0.1 + index * 0.05}>
                  <li>
                    <p className="font-display text-lg text-gold-light">{person.name}</p>
                    <p className="mt-1 text-sm text-ivory/75">{person.title}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20">
          <p id="blsa-staff-label" className="font-caps text-[0.6875rem] tracking-[0.18em] text-gold/80 uppercase">
            Association staff
          </p>
          <ul aria-labelledby="blsa-staff-label" className="mt-6 grid gap-px overflow-hidden rounded-sm border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {staff.map((member, index) => (
              <Reveal key={member.name} delay={0.03 * index} as="li" className="bg-purple-deep/40 px-6 py-5 backdrop-blur-sm">
                <p className="font-medium text-ivory">{member.name}</p>
                <p className="mt-1 text-sm text-ivory/70">{member.title}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}