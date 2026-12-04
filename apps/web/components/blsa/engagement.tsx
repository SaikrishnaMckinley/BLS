import type { BlsaContent } from "@blsa/types";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsaEngagement({ engagement }: { engagement: BlsaContent["engagement"] }) {
  return (
    <Section id="engagement" tone="ivory" labelledBy="blsa-engagement-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="blsa-engagement-title" eyebrow={engagement.eyebrow} title={engagement.title} size="xl" />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {engagement.ways.map((way, index) => (
            <Reveal key={way.title} delay={0.04 * index} as="li">
              <WayCard way={way} />
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function WayCard({ way }: { way: BlsaContent["engagement"]["ways"][number] }) {
  const external = way.external || (way.href?.startsWith("http") ?? false);
  const className =
    "group flex h-full flex-col justify-between border border-line bg-white p-6 transition-[border-color,transform] hover:-translate-y-0.5 hover:border-purple/20 hover:shadow-[0_20px_48px_-32px_rgb(33_22_75/0.4)]";

  const footer = way.href ? (
    <span className="mt-5 inline-flex items-center gap-1.5 font-caps text-[0.6875rem] tracking-[0.14em] text-gold-deep uppercase">
      {external ? "Open link" : "View details"}
      {external ? <ArrowUpRight className="size-3.5" /> : <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />}
    </span>
  ) : null;

  const body = (
    <>
      <div>
        <h3 className="font-display text-xl text-purple-deep">{way.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-stone-strong">{way.body}</p>
      </div>
      {footer}
    </>
  );

  if (!way.href) return <article className={className}>{body}</article>;

  if (external) {
    return (
      <a href={way.href} target="_blank" rel="noreferrer" className={className}>
        {body}
      </a>
    );
  }

  return (
    <Link href={way.href} className={className}>
      {body}
    </Link>
  );
}