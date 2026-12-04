import type { HomeContent } from "@blsa/types";
import { Button, cn } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { Edition } from "@/lib/data/bulletin";

export function HomeBulletin({ section, edition }: { section: HomeContent["bulletin"]; edition: Edition | null }) {
  const href = edition ? `/bulletin/${edition.slug}` : "/bulletin";
  const seasonLabel = edition ? `${edition.season} ${edition.year}` : "Latest edition";

  return (
    <Section id="bulletin" tone="ivory" labelledBy="home-bulletin-title" spacing="tight">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative lg:col-span-7">
            <Link
              href={href}
              className="group relative block aspect-[3/4] max-w-md overflow-hidden bg-purple-deep shadow-[0_32px_80px_-36px_rgb(33_22_75/0.65)] lg:max-w-none"
            >
              <AdaptiveImage
                media={edition?.cover}
                minWidth={520}
                sizes="(min-width: 1024px) 40vw, 85vw"
                mat="purple"
                position="50% 12%"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-purple-deep/80 via-transparent to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
                <p className="font-caps text-[0.6875rem] tracking-[0.18em] text-gold uppercase">{seasonLabel}</p>
                <p className="mt-3 font-display text-display-sm text-ivory">{edition?.theme ?? section.title}</p>
                {edition?.dek ? <p className="mt-3 max-w-md text-sm text-ivory/75">{edition.dek}</p> : null}
                <span className="mt-6 inline-flex items-center gap-2 font-caps text-xs tracking-[0.16em] text-gold uppercase">
                  Open the edition
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <SectionHeader id="home-bulletin-title" eyebrow={section.eyebrow} title={section.title} lede={section.lede} size="xl" />
            </Reveal>
            {edition && edition.articles.length > 0 ? (
              <ul className="mt-10 space-y-0 border-t border-line">
                {edition.articles.slice(0, 4).map((article, index) => (
                  <li key={article.slug} className="border-b border-line py-5">
                    <Reveal delay={0.05 * index}>
                      <Link href={`/bulletin/${edition.slug}/${article.slug}`} className="group block">
                        <p className="eyebrow text-purple">{article.kicker ?? article.section}</p>
                        <p className="mt-2 font-display text-xl leading-snug text-purple-deep transition-colors group-hover:text-purple">
                          {article.title}
                        </p>
                        {article.readingMinutes ? (
                          <p className="mt-2 font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase">{article.readingMinutes} min</p>
                        ) : null}
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            ) : null}
            <Reveal delay={0.15} className={cn(edition?.articles.length ? "mt-10" : "mt-12")}>
              <Button asChild variant="ghost" size="lg" className="px-0 text-gold-deep hover:bg-transparent hover:text-purple">
                <Link href={href}>
                  Browse the Bulletin
                  <ArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
                </Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}