import { cn } from "@blsa/ui";
import Image from "next/image";

import type { Media } from "@/lib/data/media";

type PictureProps = {
  media: Media | null | undefined;
  sizes: string;
  className?: string;
  imgClassName?: string;
  /** Fill the parent box (parent must be positioned and sized). */
  fill?: boolean;
  fit?: "cover" | "contain";
  preload?: boolean;
  quality?: 60 | 75 | 85;
  alt?: string;
  position?: string;
};

export function Picture({
  media,
  sizes,
  className,
  imgClassName,
  fill = false,
  fit = "cover",
  preload = false,
  quality = 75,
  alt,
  position,
}: PictureProps) {
  if (!media) {
    return <div aria-hidden className={cn("bg-lavender paper-grain", fill && "absolute inset-0", className)} />;
  }
  const isPng = media.src.endsWith(".png");
  const image = (
    <Image
      src={media.src}
      alt={alt ?? media.alt}
      sizes={sizes}
      quality={quality}
      preload={preload}
      loading={preload ? "eager" : "lazy"}
      placeholder={media.blurDataUrl && !isPng ? "blur" : "empty"}
      blurDataURL={media.blurDataUrl ?? undefined}
      style={position ? { objectPosition: position } : undefined}
      className={cn(fill ? (fit === "contain" ? "object-contain" : "object-cover") : "h-auto w-full max-w-full", imgClassName)}
      {...(fill ? { fill: true } : { width: media.width, height: media.height })}
    />
  );
  if (fill) return <div className={cn("absolute inset-0 overflow-hidden", className)}>{image}</div>;
  return <div className={cn("overflow-hidden", className)}>{image}</div>;
}

type FigureProps = PictureProps & { caption?: string | null; credit?: string | null; captionClassName?: string; frameClassName?: string };

export function Figure({ caption, credit, captionClassName, frameClassName, className, ...props }: FigureProps) {
  const text = caption ?? props.media?.caption;
  const by = credit === null ? null : (credit ?? props.media?.credit);
  return (
    <figure className={className}>
      <Picture {...props} className={frameClassName} />
      {(text || by) && (
        <figcaption className={cn("mt-3 flex flex-col gap-1 text-[0.8125rem] leading-relaxed text-stone-strong sm:flex-row sm:justify-between sm:gap-6", captionClassName)}>
          {text && <span className="max-w-prose">{text}</span>}
          {by && <span className="shrink-0 font-caps text-[0.6875rem] tracking-[0.12em] uppercase text-stone">{by}</span>}
        </figcaption>
      )}
    </figure>
  );
}
