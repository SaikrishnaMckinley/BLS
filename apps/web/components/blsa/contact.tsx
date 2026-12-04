import type { BlsaContent } from "@blsa/types";
import { contact as addresses } from "@blsa/config";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

import { BlsaContactForm } from "./contact-form";

export function BlsaContact({ contact }: { contact: BlsaContent["contact"] }) {
  const assoc = addresses.association;
  const school = addresses.school;

  return (
    <Section id="contact" tone="ivory" labelledBy="blsa-contact-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="blsa-contact-title" eyebrow={contact.eyebrow} title={contact.title} lede={contact.lede} size="xl" align="split" />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <Reveal>
              <address className="not-italic">
                <p className="eyebrow text-gold-deep">{assoc.name}</p>
                <span className="mt-4 block text-base leading-relaxed text-stone-strong">
                  {assoc.street}
                  <br />
                  {assoc.city}, {assoc.region} {assoc.postalCode}
                </span>
                <a href={assoc.phoneHref} className="mt-3 block text-purple hover:underline">
                  {assoc.phone}
                </a>
                <a href={`mailto:${assoc.email}`} className="mt-1 block text-purple hover:underline">
                  {assoc.email}
                </a>
                <p className="mt-4 text-sm text-stone">Tax ID {assoc.taxId}</p>
              </address>
            </Reveal>
            <Reveal delay={0.06}>
              <address className="not-italic border-t border-line pt-8 lg:border-t-0 lg:pt-0">
                <p className="eyebrow text-gold-deep">{school.name}</p>
                <span className="mt-4 block text-base leading-relaxed text-stone-strong">
                  {school.street}
                  <br />
                  {school.city}, {school.region} {school.postalCode}
                </span>
                <a href={school.phoneHref} className="mt-3 block text-purple hover:underline">
                  {school.phone}
                </a>
              </address>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <BlsaContactForm />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}