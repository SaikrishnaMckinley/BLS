import type { HomeContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function HomeStore({ store }: { store: HomeContent["store"] }) {
  return (
    <Section id="store" tone="white" labelledBy="home-store-title" className="border-t border-line">
      <div className="container-page">
        <Reveal className="relative overflow-hidden bg-purple-deep px-8 py-16 text-ivory sm:px-12 sm:py-20 lg:grid lg:grid-cols-12 lg:items-end lg:gap-12 lg:px-16 lg:py-24">
          <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-gold/10 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-gold/50 via-gold/20 to-transparent" />

          <div className="relative lg:col-span-6">
            <SectionHeader
              id="home-store-title"
              eyebrow={store.eyebrow}
              title={store.title}
              lede={store.lede}
              tone="dark"
              size="lg"
            />
            <div className="mt-10">
              <Button asChild variant="gold" size="lg">
                <Link href={store.cta.href}>
                  {store.cta.label}
                  <ArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative mt-12 lg:col-span-6 lg:mt-0">
            <p className="font-caps text-[0.6875rem] tracking-[0.18em] text-gold/80 uppercase">Featured categories</p>
            <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
              {store.categories.map((category, index) => (
                <li key={category} className="flex items-center gap-3">
                  {index > 0 ? <span aria-hidden className="hidden text-gold/35 sm:inline">·</span> : null}
                  <Link href={`${store.cta.href}#categories`} className="font-display text-lg text-ivory/90 transition-colors hover:text-gold-light sm:text-xl">
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}