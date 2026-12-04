import type { ReactNode } from "react";

import { AnnouncementBar } from "@/components/site/announcement-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { JsonLd, organizationJsonLd } from "@/lib/seo";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-sm bg-gold px-4 py-3 font-caps text-xs tracking-[0.14em] text-purple-deep uppercase transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
      <JsonLd data={organizationJsonLd()} />
    </>
  );
}
