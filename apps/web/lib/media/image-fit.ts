import type { Media } from "@/lib/data/media";

/** True when the source should not be cropped to fill (bulletin extractions, diagrams). */
export function preferContainFit(media: Media, minWidth: number) {
  return media.width < minWidth;
}

export function nativeAspectRatio(media: Media) {
  return media.width / media.height;
}

export function nativeAspectStyle(media: Media): { aspectRatio: string } {
  return { aspectRatio: `${media.width} / ${media.height}` };
}

/** Cap breakout width; upscaled bulletin assets may use more of the column. */
export function maxWidthForMedia(media: Media, multiplier = 2.25) {
  const scale = media.width >= 1200 ? 1.1 : media.width >= 800 ? multiplier : 2;
  return `min(100%, ${Math.round(media.width * scale)}px)`;
}