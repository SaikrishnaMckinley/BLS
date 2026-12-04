import type { ReactNode } from "react";

import { Section, SectionHeader } from "@/components/site/section";

type LegalDocumentProps = {
  title: string;
  description: string;
  lastUpdated: string;
  children: ReactNode;
};

export function LegalDocument({ title, description, lastUpdated, children }: LegalDocumentProps) {
  return (
  <>
    <Section tone="purple" spacing="tight">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <SectionHeader eyebrow="BLSA Platform" title={title} lede={description} size="lg" />
        <p className="mt-6 text-sm text-ivory/70">Last updated {lastUpdated}</p>
      </div>
    </Section>
    <Section tone="white" spacing="tight">
      <div className="container-prose py-12 sm:py-16">
        <div className="space-y-6 text-[0.9375rem] leading-relaxed text-stone-strong">{children}</div>
      </div>
    </Section>
  </>
  );
}