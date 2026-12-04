import type { BlsaContent } from "@blsa/types";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsaHistory({ history }: { history: BlsaContent["history"] }) {
  return (
    <Section tone="white" labelledBy="blsa-history-title" className="border-t border-line">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="blsa-history-title" eyebrow={history.eyebrow} title={history.title} size="lg" />
        </Reveal>

        <div className="mt-12 overflow-x-auto pb-2">
          <ol className="flex min-w-[48rem] gap-0 lg:min-w-0 lg:grid lg:grid-cols-3">
            {history.timeline.map((entry, index) => (
              <Reveal key={entry.title} delay={0.04 * index} as="li" className="relative flex-1 border-t-2 border-purple-deep/20 px-5 pt-8 first:pl-0 last:pr-0 lg:px-6">
                {index < history.timeline.length - 1 ? (
                  <span aria-hidden className="absolute top-0 right-0 hidden h-2 w-px bg-gold lg:block" />
                ) : null}
                <span className="font-caps text-[0.75rem] tracking-[0.18em] text-gold-deep uppercase">{entry.year}</span>
                <h3 className="mt-3 font-display text-xl text-purple-deep">{entry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-strong">{entry.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}