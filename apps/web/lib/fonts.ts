import localFont from "next/font/local";

/* Self-hosted from Fontsource so builds need no network and no third-party font requests. */

export const newsreader = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2", style: "normal" },
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2", style: "italic" },
  ],
  variable: "--font-newsreader",
  weight: "200 800",
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
});

export const inter = localFont({
  src: [{ path: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", style: "normal" }],
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

export const jost = localFont({
  src: [{ path: "../node_modules/@fontsource-variable/jost/files/jost-latin-wght-normal.woff2", style: "normal" }],
  variable: "--font-jost",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: "Arial",
});
