import type { BlsContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/site/section";

export function BlsExploreCta({ cta }: { cta: BlsContent["cta"] }) {
  return (
    <Section tone="parchment" spacing="tight" labelledBy="bls-cta-title">
      <Reveal className="container-page flex flex-col items-start justify-between gap-8 border border-line bg-white p-8 sm:p-12 lg:flex-row lg:items-end lg:p-16">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-deep">{cta.eyebrow}</p>
          <h2 id="bls-cta-title" className="mt-4 font-display text-display-md text-purple-deep">
            {cta.title}
          </h2>
          {cta.lede ? <p className="mt-4 text-lede text-stone-strong">{cta.lede}</p> : null}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="primary" size="lg">
            {cta.primary.external ? (
              <a href={cta.primary.href} target="_blank" rel="noreferrer">
                {cta.primary.label}
                <ArrowUpRight />
              </a>
            ) : (
              <Link href={cta.primary.href}>{cta.primary.label}</Link>
            )}
          </Button>
          <Button asChild variant="outline" size="lg">
            {cta.secondary.external ? (
              <a href={cta.secondary.href} target="_blank" rel="noreferrer">
                {cta.secondary.label}
              </a>
            ) : (
              <Link href={cta.secondary.href}>{cta.secondary.label}</Link>
            )}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
