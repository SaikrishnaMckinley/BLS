import { Button, cn } from "@blsa/ui";
import { Download } from "lucide-react";
import Link from "next/link";

import { AdaptiveImage } from "@/components/media/adaptive-image";
import { Reveal } from "@/components/motion/reveal";
import type { Edition } from "@/lib/data/bulletin";

type EditionCoverProps = {
  edition: Edition;
  firstArticleSlug?: string | null;
  className?: string;
};

export function EditionCover({ edition, firstArticleSlug, className }: EditionCoverProps) {
  const seasonLine = `${edition.season} ${edition.year}`;
  const readHref = firstArticleSlug ? `/bulletin/${edition.slug}/${firstArticleSlug}` : "#bulletin-contents";

  return (
    <section className={cn("relative overflow-hidden bg-purple-deep text-ivory", className)}>
      <div className="absolute inset-0">
        <AdaptiveImage media={edition.cover} minWidth={1280} sizes="100vw" mat="purple" preload />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-purple-deep via-purple-deep/55 to-purple-deep/25" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgb(33_22_75/0.9),transparent)]" />
      </div>

      <div className="container-page relative flex min-h-[min(92vh,54rem)] flex-col justify-end pb-14 pt-32 sm:pb-20 sm:pt-40 lg:min-h-[min(88vh,60rem)] lg:pb-24">
        <Reveal className="max-w-4xl">
          <p className="eyebrow text-gold">BLSA Bulletin</p>
          <p className="mt-4 font-caps text-sm tracking-[0.22em] text-ivory/70 uppercase">{seasonLine}</p>
          <h1 className="mt-6 font-display text-display-2xl font-light text-balance text-ivory">{edition.theme}</h1>
          {edition.dek ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/82 sm:text-xl">{edition.dek}</p> : null}
          {edition.dedication ? (
            <p className="mt-8 max-w-xl border-l-2 border-gold/50 pl-4 text-sm leading-relaxed text-ivory/65 italic">{edition.dedication}</p>
          ) : null}
          <div className="mt-10 flex flex-wrap items-center gap-4" data-no-print>
            <Button asChild variant="primary" size="lg">
              <Link href={readHref}>{firstArticleSlug ? "Begin reading" : "Explore the issue"}</Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="border border-ivory/25 text-ivory hover:bg-ivory/10">
              <a href="#bulletin-contents">Table of contents</a>
            </Button>
            {edition.pdfUrl ? (
              <a
                href={edition.pdfUrl}
                className="inline-flex items-center gap-2 px-2 py-2 font-caps text-xs tracking-[0.14em] text-ivory/65 uppercase transition-colors hover:text-gold"
                download
              >
                <Download className="size-4" aria-hidden />
                Download PDF
              </a>
            ) : null}
          </div>
          {edition.pageCount ? (
            <p className="mt-8 font-caps text-[0.6875rem] tracking-[0.16em] text-ivory/45 uppercase">{edition.pageCount} pages · Digital edition</p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}