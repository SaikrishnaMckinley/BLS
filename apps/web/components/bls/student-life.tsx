import type { BlsContent } from "@blsa/types";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { MediaMap } from "@/lib/data/media";

export function BlsStudentLife({
  studentLife,
  media,
}: {
  studentLife: BlsContent["studentLife"];
  media: MediaMap;
}) {
  return (
    <Section tone="lavender" labelledBy="bls-student-life-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="bls-student-life-title" eyebrow={studentLife.eyebrow} title={studentLife.title} lede={studentLife.lede} size="xl" />
        </Reveal>

        <ul className="mt-16 space-y-20 lg:space-y-28">
          {studentLife.pillars.map((pillar, index) => {
            const photo = pillar.media ? media[pillar.media] : undefined;
            const reverse = index % 2 === 1;
            return (
              <Reveal key={pillar.title} delay={0.06}>
                <li className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={reverse ? "lg:order-2" : undefined}>
                    {photo ? (
                      <div className="relative aspect-[4/5] overflow-hidden shadow-[0_24px_56px_-28px_rgb(33_22_75/0.5)] sm:aspect-[16/11] lg:aspect-[5/6]">
                        <AdaptiveImage media={photo} minWidth={560} sizes="(min-width: 1024px) 38vw, 100vw" mat="purple" position="50% 32%" />
                      </div>
                    ) : (
                      <div className="flex aspect-[4/5] items-end bg-purple-deep/8 p-8 sm:aspect-[16/11] lg:aspect-[5/6]">
                        <span className="font-display text-6xl text-gold/30">{String(index + 1).padStart(2, "0")}</span>
                      </div>
                    )}
                  </div>
                  <PillarCopy pillar={pillar} index={index} reverse={reverse} />
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

function PillarCopy({
  pillar,
  index,
  reverse,
}: {
  pillar: BlsContent["studentLife"]["pillars"][number];
  index: number;
  reverse: boolean;
}) {
  const external = pillar.external || (pillar.href?.startsWith("http") ?? false);
  const link = pillar.href ? (
    external ? (
      <a
        href={pillar.href}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 font-caps text-[0.75rem] tracking-[0.14em] text-gold-deep uppercase link-underline"
      >
        On bls.org
        <ArrowUpRight className="size-3.5" />
      </a>
    ) : (
      <Link href={pillar.href} className="mt-6 inline-flex items-center gap-2 font-caps text-[0.75rem] tracking-[0.14em] text-gold-deep uppercase link-underline">
        Learn more
        <ArrowUpRight className="size-3.5" />
      </Link>
    )
  ) : null;

  return (
    <div className={reverse ? "lg:order-1" : undefined}>
      <span className="font-display text-4xl leading-none text-gold/40">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="mt-4 font-display text-display-md text-purple-deep">{pillar.title}</h3>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-stone-strong">{pillar.body}</p>
      {link}
    </div>
  );
}