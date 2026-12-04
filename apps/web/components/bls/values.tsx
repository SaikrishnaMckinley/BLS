import type { BlsContent } from "@blsa/types";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsValues({ values }: { values: BlsContent["values"] }) {
  return (
    <Section tone="purple" labelledBy="bls-values-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="bls-values-title" eyebrow={values.eyebrow} title={values.title} lede={values.lede} tone="dark" size="xl" align="center" />
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {values.items.map((item, index) => (
            <Reveal key={item.letter} delay={0.05 * index} as="li">
              <article className="group relative h-full overflow-hidden border border-ivory/12 bg-ivory/5 p-8 transition-colors hover:bg-ivory/10">
                <span className="font-display text-[4.5rem] leading-none text-gold/25 transition-colors group-hover:text-gold/40">{item.letter}</span>
                <p className="mt-4 font-display text-xl leading-snug text-ivory">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}