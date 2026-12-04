import type { BlsaContent } from "@blsa/types";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsaMission({ mission }: { mission: BlsaContent["mission"] }) {
  return (
    <Section tone="lavender" labelledBy="blsa-mission-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="blsa-mission-title" eyebrow={mission.eyebrow} title={mission.title} size="xl" className="max-w-3xl" />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="bg-white/70 p-8 paper-grain sm:p-10">
              <p className="font-display text-xl leading-relaxed text-purple-deep">{mission.statement}</p>
              <ol className="mt-8 list-decimal space-y-4 pl-5 text-base leading-relaxed text-stone-strong marker:font-caps marker:text-gold-deep">
                {mission.pillars.map((pillar) => (
                  <li key={pillar.slice(0, 24)}>{pillar}</li>
                ))}
              </ol>
            </div>
          </Reveal>

          <div>
            <p className="eyebrow text-gold-deep">What we believe</p>
            <ul className="mt-6 space-y-5">
              {mission.beliefs.map((belief, index) => (
                <Reveal key={belief.slice(0, 32)} delay={0.05 * index} as="li">
                  <p className="border-l-2 border-gold/60 pl-5 text-base leading-relaxed text-stone-strong">{belief}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}