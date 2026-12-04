import { cn } from "@blsa/ui";
import Image from "next/image";

import type { Media } from "@/lib/data/media";
import { preferContainFit } from "@/lib/media/image-fit";

type AdaptiveImageProps = {
  media: Media | null | undefined;
  /** Prefer `object-cover` once the source is at least this wide (CSS reference px). */
  minWidth: number;
  sizes: string;
  className?: string;
  preload?: boolean;
  position?: string;
  mat?: "parchment" | "lavender" | "purple";
  imgClassName?: string;
  /** Force fit; default is cover when large enough, contain for small bulletin sources. */
  fit?: "cover" | "contain";
};

const mats = {
  parchment: "bg-parchment",
  lavender: "bg-lavender",
  purple: "bg-purple-deep",
} as const;

/**
 * Fills its positioned parent. Large sources crop with `object-cover`; smaller bulletin
 * extractions scale up to the frame with `object-contain` so they are not postage-stamp sized.
 */
export function AdaptiveImage({
  media,
  minWidth,
  sizes,
  className,
  preload,
  position,
  mat = "parchment",
  imgClassName,
  fit,
}: AdaptiveImageProps) {
  if (!media) return <div aria-hidden className={cn("absolute inset-0 paper-grain", mats[mat], className)} />;

  const contain = fit === "contain" || (fit !== "cover" && preferContainFit(media, minWidth));
  const blur = media.blurDataUrl && !media.src.endsWith(".png") ? ({ placeholder: "blur", blurDataURL: media.blurDataUrl } as const) : {};

  return (
    <div className={cn("absolute inset-0 overflow-hidden", contain && cn("paper-grain", mats[mat]), className)}>
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        style={position ? { objectPosition: position } : undefined}
        className={cn(contain ? "object-contain" : "object-cover", imgClassName)}
        {...blur}
      />
    </div>
  );
}