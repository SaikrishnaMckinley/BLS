import type { StoreContent } from "@blsa/types";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import { storeCheckoutIsExternal, storeCheckoutUrl } from "@/lib/store-url";

export function StoreVisit({ visit }: { visit: StoreContent["visit"] }) {
  const href = storeCheckoutUrl();
  const external = storeCheckoutIsExternal();
  const linkProps = external ? { target: "_blank" as const, rel: "noreferrer" } : {};

  return (
    <Section tone="white" labelledBy="store-visit-title" className="border-t border-line">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="store-visit-title" eyebrow={visit.eyebrow} title={visit.title} lede={visit.lede} size="lg" />
        </Reveal>
        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {visit.hours.map((block, index) => (
            <Reveal key={block.title} delay={0.05 * index} as="li" className="border-t-2 border-gold pt-6">
              <h3 className="font-display text-xl text-purple-deep">{block.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-strong sm:text-base">{block.body}</p>
              {block.title.includes("Online") ? (
                <a href={href} {...linkProps} className="mt-4 inline-block text-sm font-medium text-purple link-underline">
                  Open the online store
                </a>
              ) : null}
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}