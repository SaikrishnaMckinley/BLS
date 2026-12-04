import type { StoreContent } from "@blsa/types";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";
import { storeCheckoutIsExternal, storeCheckoutUrl } from "@/lib/store-url";

const tones: Record<StoreContent["categories"]["groups"][number]["tone"], string> = {
  violet: "bg-purple-deep text-ivory [--accent:var(--color-gold)]",
  gold: "bg-gold/15 text-purple-deep [--accent:var(--color-gold-deep)]",
  ink: "bg-ink text-ivory [--accent:var(--color-gold)]",
  lavender: "bg-lavender text-purple-deep [--accent:var(--color-purple)]",
};

export function StoreCategories({ categories }: { categories: StoreContent["categories"] }) {
  const href = storeCheckoutUrl();
  const external = storeCheckoutIsExternal();
  const linkProps = external ? { target: "_blank" as const, rel: "noreferrer" } : {};

  return (
    <Section id="categories" tone="parchment" labelledBy="store-categories-title">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            id="store-categories-title"
            eyebrow={categories.eyebrow}
            title={categories.title}
            lede={categories.lede}
            size="xl"
            action={
              <a
                href={href}
                {...linkProps}
                className="inline-flex items-center gap-2 font-caps text-[0.75rem] tracking-[0.14em] text-gold-deep uppercase link-underline"
              >
                Shop online
                <ArrowUpRight className="size-3.5" />
              </a>
            }
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categories.groups.map((group, index) => (
            <Reveal key={group.title} delay={0.04 * index} as="li">
              <a
                href={href}
                {...linkProps}
                className={`group flex h-full min-h-[14rem] flex-col justify-between p-7 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgb(33_22_75/0.45)] sm:p-8 ${tones[group.tone]}`}
              >
                <div>
                  <h3 className="font-display text-2xl leading-snug">{group.title}</h3>
                  <ul className="mt-5 space-y-1.5 text-sm leading-snug opacity-90">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[color:var(--accent)]" aria-hidden>
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-caps text-[0.625rem] tracking-[0.16em] uppercase opacity-80 transition-opacity group-hover:opacity-100">
                  Shop this category
                  <ArrowUpRight className="size-3" />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={0.15} className="mt-8">
          <p className="text-sm text-stone">Current pricing and availability are shown when you open the online store.</p>
        </Reveal>
      </div>
    </Section>
  );
}