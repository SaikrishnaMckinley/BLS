import type { Metadata } from "next";
import Link from "next/link";

import { LegalDocument } from "@/components/legal/legal-document";
import { pageMetadata } from "@/lib/seo";
import { links } from "@blsa/config";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility",
  description: "Accessibility commitments for the Boston Latin School Association website and link to the official BLSA accessibility statement.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <LegalDocument
      title="Accessibility"
      description="We aim for an inclusive experience across BLSA digital properties. The authoritative school accessibility statement remains on bls.org."
      lastUpdated="December 4, 2026"
    >
      <p>
        The Boston Latin School Association is committed to digital accessibility. This site uses semantic structure, keyboard-navigable
        components, visible focus indicators, and descriptive text for imagery where provided in content.
      </p>
      <h2 className="font-display text-display-sm text-purple-deep">Built-in accommodations</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Skip link to main content</li>
        <li>Keyboard-navigable navigation, accordions, and forms</li>
        <li>Reduced-motion support via user preferences</li>
        <li>Structured headings on long-form Bulletin articles</li>
      </ul>
      <h2 className="font-display text-display-sm text-purple-deep">Official BLSA resources</h2>
      <p>
        For the school&apos;s accessibility statement or to file a concern, use the{" "}
        <a href={links.accessibilityStatement} className="link-underline text-purple-mid" target="_blank" rel="noreferrer">
          BLSA web accessibility page
        </a>{" "}
        or the{" "}
        <a href={links.accessibilityComplaint} className="link-underline text-purple-mid" target="_blank" rel="noreferrer">
          complaint form
        </a>
        . To reach the association from this site,{" "}
        <Link href="/blsa#contact" className="link-underline text-purple-mid">
          contact the BLSA
        </Link>
        .
      </p>
    </LegalDocument>
  );
}