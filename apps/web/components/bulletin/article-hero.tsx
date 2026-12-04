import { cn } from "@blsa/ui";
import Link from "next/link";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Picture } from "@/components/media/picture";
import type { Article } from "@/lib/data/bulletin";

type ArticleHeroProps = {
  article: Article;
  className?: string;
};

const accentRing: Record<string, string> = {
  gold: "border-gold/40",
  violet: "border-purple/35",
};

export function ArticleHero({ article, className }: ArticleHeroProps) {
  const layout = article.heroLayout;
  const ring = (article.accent && accentRing[article.accent]) || "border-line";

  return (
    <header className={cn("relative", className)}>
      <div className="container-page border-b border-line pb-6 pt-8 sm:pt-10">
        <p className="eyebrow text-purple">
          <Link href={`/bulletin/${article.edition.slug}`} className="transition-colors hover:text-purple-deep">
            {article.edition.season} {article.edition.year} Bulletin
          </Link>
          <span className="mx-2 text-stone">·</span>
          <span>{article.edition.theme}</span>
        </p>
      </div>

      {layout === "typographic" ? (
        <TypographicHero article={article} ring={ring} />
      ) : layout === "founders" ? (
        <FoundersHero article={article} />
      ) : layout === "atlas" ? (
        <AtlasHero article={article} ring={ring} />
      ) : layout === "split" ? (
        <SplitHero article={article} ring={ring} />
      ) : layout === "portrait" ? (
        <PortraitHero article={article} ring={ring} />
      ) : (
        <CoverHero article={article} />
      )}
    </header>
  );
}

function HeroMeta({ article, className, light }: { article: Article; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      {article.kicker ? <p className={cn("eyebrow", light ? "text-gold" : "text-purple")}>{article.kicker}</p> : null}
      {article.subject ? <p className={cn("mt-2 text-sm", light ? "text-ivory/75" : "text-stone-strong")}>{article.subject}</p> : null}
      <h1 className={cn("mt-4 font-display text-display-xl font-light text-balance", light ? "text-ivory" : "text-purple-deep")}>{article.title}</h1>
      <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl", light ? "text-ivory/82" : "text-stone-strong")}>{article.dek}</p>
      <p className={cn("mt-6 font-caps text-[0.6875rem] tracking-[0.16em] uppercase", light ? "text-ivory/55" : "text-stone")}>
        {article.readingMinutes} min read
        {article.byline ? ` · ${article.byline}` : ""}
        {article.pageStart ? ` · Page ${article.pageStart}` : ""}
      </p>
    </div>
  );
}

function CoverHero({ article }: { article: Article }) {
  return (
    <div className="relative min-h-[min(70vh,40rem)] bg-purple-deep text-ivory">
      <AdaptiveImage media={article.hero} minWidth={1200} sizes="100vw" mat="purple" preload />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-purple-deep via-purple-deep/50 to-purple-deep/15" />
      <div className="container-page relative flex min-h-[min(70vh,40rem)] flex-col justify-end pb-12 pt-24 sm:pb-16">
        <HeroMeta article={article} light />
      </div>
    </div>
  );
}

function SplitHero({ article, ring }: { article: Article; ring: string }) {
  return (
    <div className="grid lg:grid-cols-12 lg:gap-0">
      <div className="relative aspect-[4/5] bg-parchment lg:col-span-5 lg:aspect-auto lg:min-h-[28rem]">
        <AdaptiveImage media={article.hero} minWidth={400} sizes="(min-width: 1024px) 42vw, 100vw" mat="parchment" preload />
      </div>
      <div className={cn("flex flex-col justify-center border-l bg-ivory px-8 py-12 sm:px-12 lg:col-span-7 lg:px-16 lg:py-20", ring)}>
        <HeroMeta article={article} />
      </div>
    </div>
  );
}

function PortraitHero({ article, ring }: { article: Article; ring: string }) {
  return (
    <div className="bg-lavender/40">
      <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div
          className={cn(
            "relative mx-auto w-full max-w-md overflow-hidden border border-purple/15 bg-lavender p-3 paper-grain shadow-[0_24px_50px_-36px_rgb(33_22_75/0.6)] sm:p-4 lg:col-span-5 lg:max-w-sm xl:max-w-md",
            ring,
          )}
          style={{ aspectRatio: "3 / 4" }}
        >
          <AdaptiveImage media={article.hero} minWidth={720} sizes="(min-width: 1024px) 24rem, 88vw" mat="lavender" fit="contain" preload />
        </div>
        <HeroMeta article={article} className="lg:col-span-7" />
      </div>
    </div>
  );
}

function TypographicHero({ article, ring }: { article: Article; ring: string }) {
  return (
    <div className="border-b border-line bg-ivory">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <HeroMeta article={article} className="lg:col-span-7" />
        <div className={cn("relative aspect-[4/3] overflow-hidden bg-parchment lg:col-span-5", ring)}>
          <AdaptiveImage media={article.hero} minWidth={520} sizes="(min-width: 1024px) 34vw, 100vw" mat="parchment" />
        </div>
      </div>
    </div>
  );
}

function FoundersHero({ article }: { article: Article }) {
  return (
    <div className="bg-ivory">
      <div className="container-page py-12 lg:py-16">
        <HeroMeta article={article} className="max-w-3xl" />
        <FoundersGallery mediaMap={article.media} />
      </div>
    </div>
  );
}

function FoundersGallery({ mediaMap }: { mediaMap: Article["media"] }) {
  const founders = ["founder-benjamin-franklin", "founder-john-hancock", "founder-samuel-adams", "founder-robert-treat-paine", "founder-william-hooper"];
  return (
    <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
      {founders.map((slug) => {
        const asset = mediaMap[slug];
        if (!asset) return null;
        return (
          <li key={slug} className="flex flex-col items-center text-center">
            <div className="relative aspect-[3/4] w-full max-w-[9rem] bg-parchment p-2 shadow-[0_12px_28px_-18px_rgb(33_22_75/0.5)] sm:max-w-[10rem]">
              <Picture media={asset} sizes="120px" fill imgClassName="object-contain p-1" />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function AtlasHero({ article, ring }: { article: Article; ring: string }) {
  return (
    <div className="relative overflow-hidden bg-purple-deep text-ivory">
      <div className="absolute inset-0 opacity-40">
        <AdaptiveImage media={article.hero} minWidth={1400} sizes="100vw" mat="purple" imgClassName="object-cover opacity-60" />
      </div>
      <div aria-hidden className="paper-grain absolute inset-0 bg-purple-deep/75" />
      <div className="container-page relative grid gap-10 py-16 lg:grid-cols-12 lg:items-end lg:py-20">
        <HeroMeta article={article} className="lg:col-span-6" light />
        <div className={cn("relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden border border-ivory/20 lg:col-span-5 lg:col-start-8 lg:max-w-none", ring)}>
          <AdaptiveImage media={article.hero} minWidth={520} sizes="(min-width: 1024px) 36vw, 80vw" mat="purple" />
        </div>
      </div>
    </div>
  );
}