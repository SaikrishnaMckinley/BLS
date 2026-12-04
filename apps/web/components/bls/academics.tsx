import type { BlsContent } from "@blsa/types";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function BlsAcademics({ academics }: { academics: BlsContent["academics"] }) {
  return (
    <Section tone="white" labelledBy="bls-academics-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            id="bls-academics-title"
            eyebrow={academics.eyebrow}
            title={academics.title}
            lede={academics.body}
            align="split"
            size="xl"
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold-deep">Graduation requirements</p>
            <dl className="mt-6 divide-y divide-line">
              {academics.requirements.map((req, index) => (
                <Reveal key={req.label} delay={0.04 * index}>
                  <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-5 sm:grid-cols-[6.5rem_1fr]">
                    <dt className="font-display text-xl text-purple">{req.value}</dt>
                    <dd>
                      <span className="font-medium text-ink">{req.label}</span>
                      {req.detail ? <p className="mt-1 text-sm text-stone">{req.detail}</p> : null}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {academics.programs.map((program, index) => (
              <Reveal key={program.title} delay={0.05 * index} as="li">
                <ProgramCard program={program} />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function ProgramCard({ program }: { program: BlsContent["academics"]["programs"][number] }) {
  const external = program.external || (program.href?.startsWith("http") ?? false);
  const inner = (
    <>
      <h3 className="font-display text-xl text-purple-deep group-hover:text-purple">{program.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-stone-strong">{program.body}</p>
      {program.href ? (
        <span className="mt-4 inline-flex items-center gap-1.5 font-caps text-[0.6875rem] tracking-[0.14em] text-gold-deep uppercase">
          Learn more
          <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      ) : null}
    </>
  );

  const className =
    "group flex h-full flex-col border border-line bg-ivory p-6 transition-[border-color,box-shadow] hover:border-purple/25 hover:shadow-[0_16px_40px_-28px_rgb(33_22_75/0.35)]";

  if (!program.href) return <article className={className}>{inner}</article>;

  if (external) {
    return (
      <a href={program.href} target="_blank" rel="noreferrer" className={className}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={program.href} className={className}>
      {inner}
    </Link>
  );
}