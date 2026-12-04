import type { BlsaContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsaSupport({ support }: { support: BlsaContent["support"] }) {
  return (
    <Section tone="lavender" labelledBy="blsa-support-title">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          <Reveal className="lg:col-span-7">
            <SectionHeader id="blsa-support-title" eyebrow={support.eyebrow} title={support.title} size="lg" />
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-stone-strong">{support.body}</p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <Button asChild variant="primary" size="lg">
              <Link href="/giving">
                See the impact of giving
                <ArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {support.roles.map((role, index) => (
            <Reveal key={role} delay={0.03 * index} as="li" className="flex items-start gap-3 border-t border-purple-deep/12 py-4">
              <span className="mt-1 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
              <span className="text-sm leading-relaxed text-stone-strong sm:text-base">{role}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}