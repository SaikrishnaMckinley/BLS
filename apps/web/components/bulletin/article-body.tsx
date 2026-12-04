import type { ArticleBlock } from "@blsa/types";
import { cn } from "@blsa/ui";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Picture } from "@/components/media/picture";
import type { MediaMap } from "@/lib/data/media";
import { maxWidthForMedia, nativeAspectStyle, preferContainFit } from "@/lib/media/image-fit";

type ArticleBodyProps = {
  blocks: ArticleBlock[];
  media: MediaMap;
  className?: string;
};

export function ArticleBody({ blocks, media, className }: ArticleBodyProps) {
  return (
    <div className={cn("article-body", className)}>
      {blocks.map((block, index) => (
        <Block key={index} block={block} media={media} />
      ))}
    </div>
  );
}

function Block({ block, media }: { block: ArticleBlock; media: MediaMap }) {
  switch (block.type) {
    case "paragraph":
      return <p className={cn(block.dropCap && "drop-cap")}>{block.text}</p>;
    case "heading":
      return <h2 className="mt-12 mb-4 font-display text-display-sm text-purple-deep first:mt-0">{block.text}</h2>;
    case "pullquote":
      return (
        <blockquote className="my-10 border-y border-gold/35 py-8 text-center sm:my-12 sm:py-10">
          <p className="font-display text-2xl leading-snug text-purple-deep sm:text-3xl">&ldquo;{block.text}&rdquo;</p>
          {block.attribution ? <cite className="mt-4 block font-caps text-xs tracking-[0.14em] text-stone not-italic uppercase">{block.attribution}</cite> : null}
        </blockquote>
      );
    case "image":
      return <ArticleImage block={block} asset={media[block.media]} />;
    case "gallery":
      return <ArticleGallery block={block} media={media} />;
    case "qa":
      return <ArticleQA block={block} />;
    case "list":
      return <ArticleList block={block} />;
    case "timeline":
      return <ArticleTimeline block={block} />;
    case "sidebar":
      return <ArticleSidebar block={block} />;
    case "revisions":
      return <ArticleRevisions block={block} />;
    case "profiles":
      return <ArticleProfiles block={block} media={media} />;
    case "stats":
      return <ArticleStats block={block} />;
    case "divider":
      return <hr className="my-12 border-0 border-t border-line" aria-hidden />;
    default:
      return null;
  }
}

function ArticleImage({ block, asset }: { block: Extract<ArticleBlock, { type: "image" }>; asset: MediaMap[string] | undefined }) {
  const layout = block.layout ?? "inline";
  const caption = block.caption ?? asset?.caption;

  if (layout === "full") {
    return (
      <figure className="relative left-1/2 my-12 w-screen max-w-[100vw] -translate-x-1/2 sm:my-14">
        {asset ? (
          <div
            className="relative mx-auto max-h-[85vh] w-full bg-purple-deep"
            style={{ ...nativeAspectStyle(asset), maxWidth: maxWidthForMedia(asset, 2.5) }}
          >
            <Picture media={asset} fill fit="contain" sizes="100vw" quality={85} />
          </div>
        ) : (
          <div className="aspect-[16/10] bg-lavender paper-grain" aria-hidden />
        )}
        <Caption caption={caption} credit={asset?.credit} className="container-page mt-4" />
      </figure>
    );
  }

  if (layout === "wide") {
    const tall = asset ? asset.height > asset.width : false;
    return (
      <figure className="relative my-10 -mx-[clamp(1.25rem,4.2vw,3rem)] sm:my-12 lg:-mx-[max(3rem,calc((100vw-84rem)/2+3rem))]">
        {asset ? (
          tall ? (
            <div
              className="relative mx-auto max-h-[42rem] w-full bg-parchment"
              style={{ ...nativeAspectStyle(asset), maxWidth: maxWidthForMedia(asset, 2.25) }}
            >
              <AdaptiveImage media={asset} minWidth={720} sizes="(min-width: 1024px) 48rem, 92vw" mat="parchment" />
            </div>
          ) : (
            <div
              className="relative mx-auto w-full overflow-hidden bg-parchment"
              style={{ ...nativeAspectStyle(asset), maxWidth: maxWidthForMedia(asset, 2.25) }}
            >
              <Picture
                media={asset}
                fill
                fit={preferContainFit(asset, 640) ? "contain" : "cover"}
                sizes="(min-width: 1024px) 52rem, 92vw"
                quality={85}
              />
            </div>
          )
        ) : (
          <div className="aspect-[16/10] bg-lavender paper-grain" aria-hidden />
        )}
        <Caption caption={caption} credit={asset?.credit} className="mt-4 px-[clamp(1.25rem,4.2vw,3rem)] lg:px-[max(3rem,calc((100vw-84rem)/2+3rem))]" />
      </figure>
    );
  }

  if (layout === "portrait") {
    return (
      <figure className="my-10 sm:my-12 lg:float-right lg:ml-10 lg:max-w-[min(100%,24rem)]">
        {asset ? (
          <div
            className="relative aspect-[3/4] w-full overflow-hidden border border-purple/15 bg-lavender paper-grain p-3 shadow-[0_22px_44px_-32px_rgb(33_22_75/0.55)] sm:p-4"
          >
            <AdaptiveImage media={asset} minWidth={480} sizes="(min-width: 1024px) 24rem, 88vw" mat="lavender" fit="contain" />
          </div>
        ) : (
          <div className="aspect-[3/4] bg-lavender paper-grain" aria-hidden />
        )}
        <Caption caption={caption} credit={asset?.credit} className="mt-3" />
      </figure>
    );
  }

  if (!asset) {
    return (
      <figure className="my-8">
        <div className="aspect-[4/3] bg-lavender paper-grain" aria-hidden />
      </figure>
    );
  }

  return (
    <figure className="my-8">
      <div
        className="relative mx-auto overflow-hidden rounded-sm bg-parchment"
        style={{ ...nativeAspectStyle(asset), maxWidth: maxWidthForMedia(asset, 2) }}
      >
        <Picture
          media={asset}
          fill
          fit={preferContainFit(asset, 520) ? "contain" : "cover"}
          sizes="(min-width: 1024px) 36rem, 100vw"
          quality={85}
        />
      </div>
      <Caption caption={caption} credit={asset.credit} className="mt-3" />
    </figure>
  );
}

function Caption({ caption, credit, className }: { caption?: string | null; credit?: string | null; className?: string }) {
  if (!caption && !credit) return null;
  return (
    <figcaption className={cn("flex flex-col gap-1 text-[0.8125rem] leading-relaxed text-stone-strong sm:flex-row sm:justify-between sm:gap-6", className)}>
      {caption ? <span className="max-w-prose">{caption}</span> : null}
      {credit ? <span className="shrink-0 font-caps text-[0.6875rem] tracking-[0.12em] uppercase text-stone">{credit}</span> : null}
    </figcaption>
  );
}

function ArticleGallery({ block, media }: { block: Extract<ArticleBlock, { type: "gallery" }>; media: MediaMap }) {
  const isPair = block.items.length === 2;

  return (
    <figure
      className={cn(
        "my-12 sm:my-14",
        isPair &&
          "relative left-1/2 w-[min(100vw-2.5rem,52rem)] max-w-none -translate-x-1/2 lg:w-[min(100vw-4rem,56rem)]",
      )}
    >
      <ul
        className={cn(
          "grid gap-4 sm:gap-5",
          isPair ? "grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3",
        )}
      >
        {block.items.map((item, i) => {
          const asset = media[item.media];
          const span = !isPair && block.items.length <= 5 && i === 0 ? "sm:col-span-2 lg:col-span-2" : "";
          return (
            <li key={item.media + i} className={cn("group flex flex-col", span)}>
              {asset ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-lavender/35 paper-grain">
                  <AdaptiveImage
                    media={asset}
                    minWidth={isPair ? 720 : i === 0 && block.items.length <= 5 ? 560 : 320}
                    sizes={isPair ? "(min-width: 1024px) 26vw, 44vw" : "(min-width: 1024px) 28vw, 45vw"}
                    mat="lavender"
                    fit="contain"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] bg-lavender paper-grain" aria-hidden />
              )}
              {item.caption ? <p className="mt-2 text-center text-[0.8125rem] leading-snug text-stone-strong">{item.caption}</p> : null}
            </li>
          );
        })}
      </ul>
      {block.caption ? <figcaption className="mt-4 text-center text-sm text-stone-strong">{block.caption}</figcaption> : null}
    </figure>
  );
}

function ArticleQA({ block }: { block: Extract<ArticleBlock, { type: "qa" }> }) {
  return (
    <div className="my-10 border-l-2 border-purple/30 pl-6 sm:my-12 sm:pl-8">
      <h3 className="font-display text-xl leading-snug text-purple-deep sm:text-2xl">{block.question}</h3>
      <div className="mt-4 space-y-4">
        {block.answer.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </div>
  );
}

function ArticleList({ block }: { block: Extract<ArticleBlock, { type: "list" }> }) {
  const numbered = block.style === "numbered";
  return (
    <aside className="my-10 rounded-sm bg-lavender/35 px-6 py-8 sm:my-12 sm:px-8">
      <h3 className="font-display text-2xl text-purple-deep">{block.title}</h3>
      {block.intro ? <p className="mt-3 text-stone-strong">{block.intro}</p> : null}
      {numbered ? (
        <ol className="mt-6 list-decimal space-y-4 pl-5 marker:text-purple">
          {block.items.map((item) => (
            <li key={item.term}>
              <strong className="font-display text-lg text-purple-deep">{item.term}</strong>
              <p className="mt-1">{item.detail}</p>
            </li>
          ))}
        </ol>
      ) : (
        <dl className="mt-6 space-y-5">
          {block.items.map((item) => (
            <div key={item.term}>
              <dt className="font-display text-lg text-purple-deep">{item.term}</dt>
              <dd className="mt-1">{item.detail}</dd>
            </div>
          ))}
        </dl>
      )}
    </aside>
  );
}

function ArticleTimeline({ block }: { block: Extract<ArticleBlock, { type: "timeline" }> }) {
  return (
    <aside className="my-12 border-y border-line py-10 sm:my-14">
      <h3 className="font-display text-2xl text-purple-deep">{block.title}</h3>
      <ol className="mt-8 space-y-0">
        {block.items.map((item, i) => (
          <li key={item.period} className="relative grid gap-2 border-l border-gold/40 py-4 pl-6 sm:grid-cols-[8rem_1fr] sm:gap-8 sm:pl-8">
            <span className="absolute top-5 left-0 size-2 -translate-x-1/2 rounded-full bg-gold" aria-hidden />
            <span className="font-caps text-xs tracking-[0.14em] text-purple uppercase">{item.period}</span>
            <span className={cn(i === block.items.length - 1 && "font-display text-lg text-purple-deep")}>{item.label}</span>
          </li>
        ))}
      </ol>
    </aside>
  );
}

function ArticleSidebar({ block }: { block: Extract<ArticleBlock, { type: "sidebar" }> }) {
  return (
    <aside className="my-10 border border-gold/40 bg-ivory px-6 py-8 shadow-[0_20px_50px_-40px_rgb(33_22_75/0.55)] sm:my-12 sm:float-right sm:ml-8 sm:max-w-[min(100%,20rem)] sm:px-7">
      <h3 className="font-display text-xl text-purple-deep">{block.title}</h3>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-stone-strong sm:text-[0.9375rem]">
        {block.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </aside>
  );
}

function ArticleRevisions({ block }: { block: Extract<ArticleBlock, { type: "revisions" }> }) {
  return (
    <div className="my-12 overflow-x-auto sm:my-14">
      <h3 className="font-display text-2xl text-purple-deep">{block.title}</h3>
      <table className="mt-6 w-full min-w-[32rem] border-collapse text-left text-[0.9375rem]">
        <thead>
          <tr className="border-b border-line font-caps text-[0.6875rem] tracking-[0.12em] text-stone uppercase">
            <th className="py-3 pr-4 font-medium">Topic</th>
            <th className="py-3 pr-4 font-medium">Before</th>
            <th className="py-3 font-medium">Now</th>
          </tr>
        </thead>
        <tbody>
          {block.items.map((item) => (
            <tr key={item.topic} className="border-b border-line/80 align-top">
              <th scope="row" className="py-4 pr-4 font-display text-base font-normal text-purple-deep">
                {item.topic}
              </th>
              <td className="py-4 pr-4 text-stone-strong">{item.before}</td>
              <td className="py-4 text-stone-strong">{item.now}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ArticleProfiles({ block, media }: { block: Extract<ArticleBlock, { type: "profiles" }>; media: MediaMap }) {
  return (
    <div className="my-12 grid gap-10 sm:my-14 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-14">
      {block.items.map((item) => (
        <article key={item.name} className="grid gap-5 sm:grid-cols-[7.5rem_1fr] sm:items-start">
          {item.media ? (
            <div className="relative mx-auto aspect-square w-[7.5rem] overflow-hidden rounded-full bg-lavender sm:mx-0">
              <AdaptiveImage media={media[item.media]} minWidth={180} sizes="120px" mat="lavender" imgClassName="object-cover" />
            </div>
          ) : (
            <div className="mx-auto flex size-[7.5rem] items-center justify-center rounded-full bg-purple-deep/8 font-display text-2xl text-purple sm:mx-0" aria-hidden>
              {item.name.charAt(0)}
            </div>
          )}
          <div>
            <header>
              <h3 className="font-display text-xl text-purple-deep">{item.name}</h3>
              {item.location ? <p className="mt-1 font-caps text-[0.6875rem] tracking-[0.14em] text-purple uppercase">{item.location}</p> : null}
            </header>
            <blockquote className="mt-3 border-l border-gold/50 pl-4 text-[0.9375rem] leading-relaxed text-stone-strong italic">&ldquo;{item.quote}&rdquo;</blockquote>
          </div>
        </article>
      ))}
    </div>
  );
}

function ArticleStats({ block }: { block: Extract<ArticleBlock, { type: "stats" }> }) {
  return (
    <aside className="my-12 bg-purple-deep px-6 py-10 text-ivory sm:my-14 sm:px-10 sm:py-12">
      <h3 className="font-display text-2xl text-gold-light">{block.title}</h3>
      <ul className="mt-8 columns-2 gap-x-8 sm:columns-3 lg:columns-4">
        {block.items.map((item) => (
          <li key={item.label} className="mb-3 break-inside-avoid text-sm leading-snug">
            <span className="font-caps text-[0.625rem] tracking-[0.12em] text-ivory/55 uppercase">{item.label}</span>
            <span className="mt-0.5 block font-display text-xl tabular-nums">{item.value}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}