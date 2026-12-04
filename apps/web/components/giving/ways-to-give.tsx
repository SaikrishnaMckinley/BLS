import type { GivingContent } from "@blsa/types";
import { cn } from "@blsa/ui";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function WaysToGive({ ways }: { ways: GivingContent["ways"] }) {
  return (
    <Section id="ways" tone="ivory" labelledBy="giving-ways-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="giving-ways-title" eyebrow={ways.eyebrow} title={ways.title} lede={ways.lede} />
        </Reveal>

        <ul className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {ways.items.map((item, index) => {
            const external = item.external || item.href?.startsWith("http");
            const inner = (
              <>
                <h3 className="font-display text-lg text-purple-deep group-hover:text-purple">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-strong">{item.body}</p>
                {item.href && (
                  <span className="mt-5 inline-flex items-center gap-1.5 font-caps text-[0.6875rem] tracking-[0.14em] text-gold-deep uppercase">
                    {external ? "Official page" : "Learn more"}
                    <ArrowUpRight className="size-3.5" />
                  </span>
                )}
              </>
            );
            return (
              <Reveal key={item.title} delay={0.03 * index} as="li" className="bg-white">
                {item.href ? (
                  external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex h-full flex-col p-6 transition-colors hocus:bg-parchment sm:p-7"
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link href={item.href} className="group flex h-full flex-col p-6 transition-colors hocus:bg-parchment sm:p-7">
                      {inner}
                    </Link>
                  )
                ) : (
                  <div className={cn("flex h-full flex-col p-6 sm:p-7")}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}