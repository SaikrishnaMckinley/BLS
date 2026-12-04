import type { HeroContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import type { MediaMap } from "@/lib/data/media";

type PageHeroProps = {
  hero: HeroContent;
  media: MediaMap;
  /** Compact heroes for secondary pages. */
  density?: "default" | "compact";
};

export function PageHero({ hero, media, density = "default" }: PageHeroProps) {
  const image = media[hero.media];
  const tall = density === "default";

  return (
    <section aria-labelledby="page-hero-title" className="relative isolate overflow-hidden bg-purple-deep text-ivory">
      <div className={`grid lg:grid-cols-12 ${tall ? "lg:min-h-[min(70svh,42rem)]" : "lg:min-h-[min(56svh,34rem)]"}`}>
        <div className={`relative order-first aspect-[5/4] sm:aspect-[16/10] lg:order-last lg:col-span-5 lg:aspect-auto xl:col-span-6`}>
          {image ? (
            image.width >= 900 ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1280px) 50vw, (min-width: 1024px) 42vw, 100vw"
                placeholder={image.blurDataUrl ? "blur" : "empty"}
                blurDataURL={image.blurDataUrl ?? undefined}
                className="object-cover object-[50%_28%]"
              />
            ) : (
              <AdaptiveImage media={image} minWidth={900} sizes="50vw" mat="purple" />
            )
          ) : null}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-purple-deep via-purple-deep/20 to-transparent lg:bg-gradient-to-r lg:from-purple-deep lg:via-purple-deep/15 lg:to-transparent" />
        </div>

        <div className="relative flex flex-col justify-center lg:col-span-7 xl:col-span-6">
          <Reveal className="container-page py-14 sm:py-16 lg:mr-0 lg:max-w-none lg:py-24 lg:pr-12 lg:pl-[max(3rem,calc((100vw-84rem)/2+3rem))]">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span aria-hidden className="h-px w-10 bg-gold/70" />
              {hero.eyebrow}
            </p>
            <h1 id="page-hero-title" className="mt-6 font-display text-display-xl font-light text-balance">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lede text-ivory/80">{hero.lede}</p>
            {(hero.primaryCta || hero.secondaryCta) && (
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {hero.primaryCta && <HeroCta cta={hero.primaryCta} variant="gold" />}
                {hero.secondaryCta && <HeroCta cta={hero.secondaryCta} variant="outline-light" />}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HeroCta({
  cta,
  variant,
}: {
  cta: NonNullable<HeroContent["primaryCta"]>;
  variant: "gold" | "outline-light";
}) {
  const external = cta.external || cta.href.startsWith("http");
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <Button asChild variant={variant} size="lg">
      {external ? (
        <a href={cta.href} target="_blank" rel="noreferrer">
          {cta.label}
          <Icon />
        </a>
      ) : (
        <Link href={cta.href}>
          {cta.label}
          <Icon className="transition-transform duration-300 group-hover/button:translate-x-1" />
        </Link>
      )}
    </Button>
  );
}
