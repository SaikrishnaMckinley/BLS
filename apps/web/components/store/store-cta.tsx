import type { StoreContent } from "@blsa/types";
import { Button } from "@blsa/ui";
import { ArrowUpRight } from "lucide-react";

import { storeCheckoutIsExternal, storeCheckoutUrl } from "@/lib/store-url";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/site/section";

export function StoreCta({ cta }: { cta: StoreContent["cta"] }) {
  const href = storeCheckoutUrl();
  const external = storeCheckoutIsExternal();

  return (
    <Section tone="lavender" spacing="tight" labelledBy="store-cta-title">
      <div className="container-page">
        <Reveal className="relative overflow-hidden bg-purple-deep px-8 py-14 text-ivory sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div aria-hidden className="pointer-events-none absolute -right-16 -bottom-24 size-72 rounded-full bg-gold/10 blur-3xl" />
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeader id="store-cta-title" eyebrow={cta.eyebrow} title={cta.title} lede={cta.lede} tone="dark" size="lg" align="center" />
            <ShopNote external={external} />
            <div className="mt-10 flex justify-center">
              <Button asChild variant="gold" size="lg">
                {external ? (
                  <a href={href} target="_blank" rel="noreferrer">
                    {cta.primary.label}
                    <ArrowUpRight />
                  </a>
                ) : (
                  <a href={href}>{cta.primary.label}</a>
                )}
              </Button>
            </div>
            <p className="mt-8 text-sm text-ivory/75">{cta.contact}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function ShopNote({ external }: { external: boolean }) {
  if (external) {
    return <p className="mt-4 text-sm text-ivory/70">You will continue to the BLSA online store to complete your purchase.</p>;
  }
  return (
    <p className="mt-4 text-sm text-ivory/70">
      Set <code className="text-ivory/90">NEXT_PUBLIC_STORE_URL</code> to your Shopify or commerce URL. Until then, contact the store team to place an order.
    </p>
  );
}