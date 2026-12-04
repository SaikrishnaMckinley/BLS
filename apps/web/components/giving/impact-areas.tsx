import type { GivingContent } from "@blsa/types";
import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { Campaign } from "@/lib/data/community";

export function ImpactAreas({ impact, campaigns }: { impact: GivingContent["impact"]; campaigns: Campaign[] }) {
  return (
    <Section id="impact" tone="parchment" labelledBy="giving-impact-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="giving-impact-title" eyebrow={impact.eyebrow} title={impact.title} lede={impact.lede} align="split" />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {campaigns.map((campaign, index) => (
            <Reveal key={campaign.slug} delay={0.04 * index}>
              <article className="group flex h-full flex-col overflow-hidden border border-line bg-white">
                <div className="relative aspect-[16/10] bg-lavender">
                  {campaign.cover && (
                    <Image
                      src={campaign.cover.src}
                      alt={campaign.cover.alt}
                      fill
                      sizes="(min-width: 1280px) 28vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                      placeholder={campaign.cover.blurDataUrl ? "blur" : "empty"}
                      blurDataURL={campaign.cover.blurDataUrl ?? undefined}
                    />
                  )}
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-purple-deep/70 via-transparent to-transparent" />
                  <h3 className="absolute inset-x-0 bottom-0 p-5 font-display text-xl text-ivory">{campaign.shortName}</h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm leading-relaxed text-stone-strong">{campaign.description}</p>
                  <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-stone">
                    {campaign.supports.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-16 border-t border-line pt-10">
          <p className="font-caps text-xs tracking-[0.16em] text-gold-deep uppercase">Key roles supported by donors</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {impact.keyRoles.map((role) => (
              <li key={role} className="text-sm text-stone-strong">
                {role}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}