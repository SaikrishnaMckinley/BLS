import type { Metadata } from "next";

import { LegalDocument } from "@/components/legal/legal-document";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "How the Boston Latin School Association handles personal information on bls.org and related digital services.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy"
      description="This summary describes how information may be collected when you interact with BLSA digital services. For the authoritative policy, refer to bls.org."
      lastUpdated="December 4, 2026"
    >
      <p>
        The Boston Latin School Association respects the privacy of alumni, families, faculty, and friends. Information you provide through
        forms on this site—such as giving, event registration, or contact requests—may be used to fulfill your request and to communicate with
        you about BLSA programs.
      </p>
      <h2 className="font-display text-display-sm text-purple-deep">Information we may collect</h2>
      <p>
        Depending on how you engage with the site, we may collect your name, email address, class year, affiliation, and details you choose to
        submit in message or registration fields.
      </p>
      <h2 className="font-display text-display-sm text-purple-deep">How information is used</h2>
      <p>
        We use this information to process gifts and registrations, respond to inquiries, send newsletters you opt into, and improve our
        programs. The BLSA does not sell personal information.
      </p>
      <h2 className="font-display text-display-sm text-purple-deep">Official policies</h2>
      <p>
        For privacy practices governing the school and association, please refer to{" "}
        <a href="https://www.bls.org" className="link-underline text-purple-mid">
          bls.org
        </a>{" "}
        or contact the BLSA directly with questions.
      </p>
    </LegalDocument>
  );
}