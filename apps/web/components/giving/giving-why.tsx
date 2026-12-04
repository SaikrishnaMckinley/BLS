import type { GivingContent } from "@blsa/types";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function GivingWhy({ why }: { why: GivingContent["why"] }) {
  return (
    <Section id="why" tone="white" labelledBy="giving-why-title">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <SectionHeader id="giving-why-title" eyebrow={why.eyebrow} title={why.title} size="xl" />
            <div className="mt-8 space-y-5 text-[0.9375rem] leading-relaxed text-stone-strong sm:text-base">
              {why.body.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <blockquote className="relative border-l-2 border-gold pl-8">
              <p className="font-display text-display-sm leading-snug text-purple-deep">&ldquo;{why.quote.text}&rdquo;</p>
              <footer className="mt-6 font-caps text-xs tracking-[0.14em] text-gold-deep uppercase">{why.quote.attribution}</footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}