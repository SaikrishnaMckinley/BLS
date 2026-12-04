import { DonationForm } from "@/components/giving/donation-form";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import type { Campaign } from "@/lib/data/community";

type DonationSectionProps = {
  campaigns: Campaign[];
  presets: { amountCents: number; label: string; isDefault: boolean }[];
};

export function DonationSection({ campaigns, presets }: DonationSectionProps) {
  return (
    <Section id="give" tone="lavender" labelledBy="giving-form-title">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5 lg:pt-4">
            <SectionHeader
              id="giving-form-title"
              eyebrow="Make a Gift"
              title="A few steps to support Latin School."
              lede="Choose an amount, designation, and frequency. Your gift supports students, faculty, and programs across Boston Latin School."
              size="lg"
            />
            <p className="mt-8 text-sm leading-relaxed text-stone-strong">
              Complete your gift on this page. You will see a confirmation number for your records; card processing will be connected in a later release.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border border-line bg-white p-6 shadow-sm sm:p-8 lg:p-10">
              <DonationForm campaigns={campaigns} presets={presets} />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}