import type { HomeContent } from "@blsa/types";

import { Section } from "@/components/site/section";

export function HomeMission({ mission }: { mission: HomeContent["mission"] }) {
  return (
    <Section id="mission" tone="purple" spacing="tight" labelledBy="home-mission-title">
      <div className="container-page">
        <div className="ml-auto max-w-xl text-right">
          <h2 id="home-mission-title" className="font-display text-[1.75rem] leading-tight text-ivory sm:text-[2rem]">
            {mission.title}
          </h2>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-ivory sm:mt-5 sm:text-base sm:leading-[1.7]">
            {mission.statement}
          </p>
        </div>
      </div>
    </Section>
  );
}