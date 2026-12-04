import type { BlsContent } from "@blsa/types";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsAchievements({ achievements }: { achievements: BlsContent["achievements"] }) {
  return (
    <Section id="stories" tone="lavender" labelledBy="bls-achievements-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            id="bls-achievements-title"
            eyebrow={achievements.eyebrow}
            title={achievements.title}
            lede={achievements.lede}
            size="lg"
            align="split"
          />
        </Reveal>
        <ul className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {achievements.items.map((item, index) => (
            <Reveal key={item.title} as="li" delay={0.04 * index} className="bg-ivory p-7 sm:p-8">
              <h3 className="font-display text-xl text-purple-deep">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-strong">{item.body}</p>
              {item.href ? (
                <Link
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="mt-5 inline-block font-caps text-[0.6875rem] tracking-[0.14em] text-gold-deep uppercase link-underline"
                >
                  Learn more
                </Link>
              ) : null}
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
