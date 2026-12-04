import type { StoreContent } from "@blsa/types";
import { Badge } from "@blsa/ui";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function StoreIntro({ intro }: { intro: StoreContent["intro"] }) {
  return (
    <Section tone="ivory" labelledBy="store-intro-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="store-intro-title" eyebrow={intro.eyebrow} title={intro.title} size="xl" align="split" />
        </Reveal>
        <Reveal delay={0.06} className="mt-6">
          <Badge tone="gold">100% of profits benefit students</Badge>
        </Reveal>
        <div className="mt-8 max-w-3xl space-y-6">
          {intro.body.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 28)} delay={0.08 + index * 0.06}>
              <p className="text-base leading-relaxed text-stone-strong sm:text-[1.0625rem] sm:leading-[1.75]">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}