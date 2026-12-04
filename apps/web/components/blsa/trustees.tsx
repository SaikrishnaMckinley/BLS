import type { BlsaContent } from "@blsa/types";
import { Badge, Button } from "@blsa/ui";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsaTrustees({ trustees }: { trustees: BlsaContent["leadership"]["trustees"] }) {
  const external = trustees.cta.external || trustees.cta.href.startsWith("http");

  return (
    <Section tone="white" labelledBy="blsa-trustees-title" className="border-t border-line">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeader id="blsa-trustees-title" eyebrow="Board of Trustees" title="Governance & stewardship" size="lg" />
            <p className="mt-8 text-base leading-relaxed text-stone-strong">{trustees.body}</p>
            <div className="mt-8">
              <Button asChild variant="outline" size="lg">
                {external ? (
                  <a href={trustees.cta.href} target="_blank" rel="noreferrer">
                    {trustees.cta.label}
                    <ArrowUpRight />
                  </a>
                ) : (
                  <a href={trustees.cta.href}>{trustees.cta.label}</a>
                )}
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="eyebrow text-gold-deep">Standing committees</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {trustees.committees.map((committee) => (
                <li key={committee}>
                  <Badge tone="lavender" className="px-3 py-1.5 text-[0.625rem]">
                    {committee}
                  </Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}