import type { BlsaContent } from "@blsa/types";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsaAbout({ about }: { about: BlsaContent["about"] }) {
  return (
    <Section tone="ivory" labelledBy="blsa-about-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="blsa-about-title" eyebrow={about.eyebrow} title={about.title} size="xl" align="split" />
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-7">
            {about.body.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 28)} delay={index * 0.06}>
                <p className="text-base leading-relaxed text-stone-strong sm:text-[1.0625rem] sm:leading-[1.75]">{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {about.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={0.05 * index}>
                <div>
                  <dt className="font-display text-display-sm leading-none text-purple-deep">{stat.value}</dt>
                  <dd className="mt-2 font-caps text-[0.6875rem] tracking-[0.16em] text-gold-deep uppercase">{stat.label}</dd>
                  {stat.detail ? <dd className="mt-1 text-sm text-stone">{stat.detail}</dd> : null}
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}