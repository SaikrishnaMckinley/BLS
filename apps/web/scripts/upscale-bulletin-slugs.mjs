#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const webRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = join(webRoot, "../..");
const manifestPath = join(repoRoot, "packages/database/src/seed/data/media-manifest.json");
const publicRoot = join(webRoot, "public");
const TARGET_LONG_EDGE = 2048;
const MAX_SCALE = 8;

const SLUGS = new Set([
  "paul-mockapetris-portrait",
  "paul-mockapetris-1966",
  "paul-mockapetris-rome-1996",
  "paul-mockapetris-honoris-causa",
  "dns-rfc-family-tree",
  "paul-mockapetris-seated",
]);

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

async function upscaleEntry(entry) {
  const srcPath = join(publicRoot, entry.path);
  const meta = await sharp(srcPath).metadata();
  const width = meta.width ?? entry.width;
  const height = meta.height ?? entry.height;
  const longEdge = Math.max(width, height);
  if (longEdge >= TARGET_LONG_EDGE) {
    console.log(`skip ${entry.slug} (${width}×${height})`);
    return entry;
  }

  const scale = Math.min(TARGET_LONG_EDGE / longEdge, MAX_SCALE);
  const nextW = Math.round(width * scale);
  const nextH = Math.round(height * scale);

  const buf = await sharp(srcPath)
    .resize(nextW, nextH, { kernel: sharp.kernel.lanczos3 })
    .sharpen({ sigma: 1.1, m1: 0.8, m2: 0.45 })
    .jpeg({ quality: 90, progressive: true, chromaSubsampling: "4:4:4" })
    .toBuffer();

  writeFileSync(srcPath, buf);

  const tiny = await sharp(buf).resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
  const blurDataUrl = `data:image/webp;base64,${tiny.toString("base64")}`;

  console.log(`upscaled ${entry.slug}: ${width}×${height} → ${nextW}×${nextH}`);

  return {
    ...entry,
    width: nextW,
    height: nextH,
    nativeWidth: entry.nativeWidth ?? width,
    nativeHeight: entry.nativeHeight ?? height,
    upscaled: true,
    blurDataUrl,
  };
}

const updated = [];
for (const entry of manifest) {
  updated.push(SLUGS.has(entry.slug) ? await upscaleEntry(entry) : entry);
}

writeFileSync(manifestPath, `${JSON.stringify(updated, null, 2)}\n`);
console.log("\nManifest updated. Run: pnpm db:seed");