import { contact, links, primaryNav, site, social } from "@blsa/config";
import { Shield } from "@blsa/ui";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { NewsletterForm } from "./newsletter-form";

export function SiteFooter() {
  const assoc = contact.association;
  const school = contact.school;
  return (
    <footer data-site-footer className="relative overflow-hidden bg-purple-deep text-ivory">
      <Shield className="pointer-events-none absolute -right-24 -bottom-40 h-[38rem] text-white/[0.035]" />

      <div className="container-page relative py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-gold">Sumus Primi</p>
            <p className="mt-5 max-w-sm font-display text-display-sm leading-snug">
              Connecting generations of Latin School since 1844.
            </p>
            <div className="mt-10 max-w-sm">
              <p className="mb-2 font-caps text-xs tracking-[0.16em] text-ivory/70 uppercase">The @blsa eNewsletter</p>
              <NewsletterForm />
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            {primaryNav.slice(0, 3).map((item) => (
              <div key={item.label}>
                <Link href={item.href} className="eyebrow text-gold hover:text-gold-light">
                  {item.label}
                </Link>
                <ul className="mt-5 space-y-3">
                  {item.children?.slice(0, 4).map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} className="link-underline text-sm text-ivory/80 hover:text-ivory">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="sm:col-start-1">
              <p className="eyebrow text-gold">Connect</p>
              <ul className="mt-5 space-y-3">
                <li><Link href="/events" className="link-underline text-sm text-ivory/80 hover:text-ivory">Upcoming Events</Link></li>
                <li><Link href="/school-store" className="link-underline text-sm text-ivory/80 hover:text-ivory">School Store</Link></li>
                <li><Link href="/bulletin" className="link-underline text-sm text-ivory/80 hover:text-ivory">The Bulletin</Link></li>
                <li><Link href="/blsa#contact" className="link-underline text-sm text-ivory/80 hover:text-ivory">Contact the BLSA</Link></li>
              </ul>
            </div>
          </nav>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
            <address className="text-sm leading-relaxed text-ivory/80 not-italic">
              <p className="eyebrow mb-3 text-gold">{assoc.name}</p>
              <span className="block">{assoc.street}</span>
              <span className="block">{assoc.city}, {assoc.region} {assoc.postalCode}</span>
              <a href={assoc.phoneHref} className="mt-2 block hover:text-ivory">{assoc.phone}</a>
              <a href={`mailto:${assoc.email}`} className="block hover:text-ivory">{assoc.email}</a>
            </address>
            <address className="text-sm leading-relaxed text-ivory/80 not-italic">
              <p className="eyebrow mb-3 text-gold">{school.name}</p>
              <span className="block">{school.street}</span>
              <span className="block">{school.city}, {school.region} {school.postalCode}</span>
              <a href={school.phoneHref} className="mt-2 block hover:text-ivory">{school.phone}</a>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-ivory/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-caps text-xs tracking-[0.14em] text-ivory/75 uppercase hover:text-gold">
                  {s.label}
                  <ArrowUpRight aria-hidden className="size-3" />
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-ivory/60">
            <li><a href={links.home} target="_blank" rel="noreferrer" className="hover:text-ivory">bls.org</a></li>
            <li><Link href="/privacy" className="hover:text-ivory">Privacy</Link></li>
            <li><Link href="/accessibility" className="hover:text-ivory">Accessibility</Link></li>
            <li><span>Tax ID {assoc.taxId}</span></li>
            <li><span>© 2026 {site.name}</span></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
