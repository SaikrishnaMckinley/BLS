import type { BlsContent } from "@blsa/types";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsIntroduction({ introduction }: { introduction: BlsContent["introduction"] }) {
  return (
    <Section tone="ivory" labelledBy="bls-intro-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="bls-intro-title" eyebrow={introduction.eyebrow} title={introduction.title} size="xl" />
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            {introduction.body.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 32)} delay={index * 0.06}>
                <p className="text-base leading-relaxed text-stone-strong sm:text-[1.0625rem] sm:leading-[1.75]">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <aside className="border-l-2 border-gold bg-parchment px-8 py-10 paper-grain">
              <p className="eyebrow text-gold-deep">Mission</p>
              <p className="mt-4 font-display text-xl leading-relaxed text-purple-deep text-balance">{introduction.mission}</p>
            </aside>
          </Reveal>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-line pt-14 sm:grid-cols-4">
          {introduction.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={0.04 * index} as="div">
              <div>
                <dt className="font-display text-display-md leading-none text-purple-deep">{stat.value}</dt>
                <dd className="mt-2 font-caps text-[0.6875rem] tracking-[0.16em] text-gold-deep uppercase">{stat.label}</dd>
                {stat.detail ? <dd className="mt-1.5 text-sm leading-snug text-stone">{stat.detail}</dd> : null}
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}