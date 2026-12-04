import type { HomeContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { MediaMap } from "@/lib/data/media";

export function HomeImpact({ impact, media }: { impact: HomeContent["impact"]; media: MediaMap }) {
  const photo = media[impact.media];

  return (
    <Section id="impact" tone="purple" labelledBy="home-impact-title" className="overflow-hidden">
      <div className="grid lg:min-h-[38rem] lg:grid-cols-12">
        <div className="relative order-last lg:order-first lg:col-span-5 xl:col-span-6">
          <Reveal className="relative aspect-[16/11] lg:absolute lg:inset-0 lg:aspect-auto">
            <AdaptiveImage
              media={photo}
              minWidth={800}
              sizes="(min-width: 1280px) 50vw, (min-width: 1024px) 42vw, 100vw"
              mat="purple"
              position="50% 35%"
            />
          </Reveal>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-purple-deep via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-purple-deep/20 lg:to-purple-deep" />
        </div>

        <div className="container-page py-20 sm:py-28 lg:col-span-7 lg:mr-0 lg:max-w-none lg:py-36 lg:pr-[max(3rem,calc((100vw-84rem)/2+3rem))] lg:pl-12 xl:col-span-6">
          <Reveal>
            <SectionHeader
              id="home-impact-title"
              eyebrow={impact.eyebrow}
              title={impact.title}
              lede={impact.lede}
              tone="dark"
              size="xl"
            />
          </Reveal>

          <ul className="mt-12 grid gap-0 sm:grid-cols-2 sm:gap-x-10">
            {impact.areas.map((area, index) => (
              <li key={area.title}>
                <Reveal delay={0.04 * index}>
                  <div className="border-t border-ivory/15 py-7">
                    <h3 className="font-display text-xl text-gold-light">{area.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/72 sm:text-[0.9375rem]">{area.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.2} className="mt-12">
            <Button asChild variant="gold" size="lg">
              <Link href={impact.cta.href}>
                {impact.cta.label}
                <ArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}