import type { HeroContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { MediaMap } from "@/lib/data/media";

import { HeroReveal } from "./hero-reveal";

export function HomeHero({ hero, media }: { hero: HeroContent; media: MediaMap }) {
  const image = media[hero.media];
  const [lead, ...rest] = hero.title.split(" What ");

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-purple-deep text-ivory">
      <div className="grid lg:min-h-[min(calc(100svh-8.5rem),58rem)] lg:grid-cols-12">
        {/* Photograph — bleeds to the right edge on desktop, leads on mobile */}
        <div className="relative order-first aspect-[4/5] sm:aspect-[16/11] lg:order-last lg:col-span-5 lg:aspect-auto xl:col-span-6">
          {image && (
            <HeroReveal className="absolute inset-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                loading="eager"
                fetchPriority="high"
                quality={85}
                sizes="(min-width: 1280px) 50vw, (min-width: 1024px) 42vw, 100vw"
                placeholder={image.blurDataUrl ? "blur" : "empty"}
                blurDataURL={image.blurDataUrl ?? undefined}
                className="object-cover object-[50%_30%]"
              />
            </HeroReveal>
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-purple-deep via-purple-deep/10 to-transparent lg:bg-gradient-to-r lg:from-purple-deep lg:via-purple-deep/0 lg:to-transparent lg:[background-size:35%_100%] lg:bg-no-repeat" />
        </div>

        <div className="relative flex flex-col justify-between lg:col-span-7 xl:col-span-6">
          <div className="container-page flex flex-1 flex-col justify-center pt-4 pb-14 sm:pt-12 lg:mr-0 lg:max-w-none lg:py-24 lg:pr-12 lg:pl-[max(3rem,calc((100vw-84rem)/2+3rem))]">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span aria-hidden className="h-px w-10 bg-gold/70" />
              {hero.eyebrow}
            </p>
            <h1 id="hero-title" className="mt-7 font-display text-display-2xl font-light text-balance">
              {lead}
              {rest.length > 0 && (
                <>
                  {" "}
                  <em className="font-normal text-gold-light">What {rest.join(" What ")}</em>
                </>
              )}
            </h1>
            <p className="mt-8 max-w-xl text-lede text-ivory/80">{hero.lede}</p>
            <div className="mt-11 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {hero.primaryCta && (
                <Button asChild variant="gold" size="lg">
                  <Link href={hero.primaryCta.href}>
                    {hero.primaryCta.label}
                    <ArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
                  </Link>
                </Button>
              )}
              {hero.secondaryCta && (
                <Button asChild variant="outline-light" size="lg">
                  <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Link>
                </Button>
              )}
            </div>
          </div>

          <div className="container-page border-t border-ivory/12 py-5 lg:mr-0 lg:max-w-none lg:pr-12 lg:pl-[max(3rem,calc((100vw-84rem)/2+3rem))]">
            <div className="flex flex-col gap-1 text-[0.8125rem] text-ivory/65 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <p>
                <span className="font-caps text-[0.6875rem] tracking-[0.18em] text-gold uppercase">Fall 2026 Bulletin · </span>
                {image?.caption?.replace(/^On the cover:\s*/i, "On the cover: ") ?? "Minds in Motion"}
              </p>
              <Link href="/bulletin/fall-2026" className="group inline-flex shrink-0 items-center gap-1.5 text-gold hover:text-gold-light">
                <span className="link-underline">Read the issue</span>
                <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
