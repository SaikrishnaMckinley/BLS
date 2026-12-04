import { contact, links, site } from "@blsa/config";

import { AdminPageHeader } from "@/components/admin/shell";

export default function AdminSettingsPage() {
  return (
    <>
      <AdminPageHeader title="Settings" />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-md border border-line bg-white p-6 shadow-soft">
          <h2 className="font-display text-xl text-purple-deep">Institution</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div>
              <dt className="text-stone">Name</dt>
              <dd className="font-medium">{site.name}</dd>
            </div>
            <div>
              <dt className="text-stone">Association address</dt>
              <dd>
                {contact.association.street}, {contact.association.city}, {contact.association.region}{" "}
                {contact.association.postalCode}
              </dd>
            </div>
            <div>
              <dt className="text-stone">Contact</dt>
              <dd>
                {contact.association.phone} · {contact.association.email}
              </dd>
            </div>
            <div>
              <dt className="text-stone">Tax ID</dt>
              <dd>{contact.association.taxId}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-md border border-line bg-white p-6 shadow-soft">
          <h2 className="font-display text-xl text-purple-deep">Platform</h2>
          <p className="mt-2 text-sm text-stone-strong">
            Gifts and RSVPs are recorded on this site (card processing via Stripe is planned). See{" "}
            <code className="text-xs">docs/INTEGRATIONS.md</code>.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            {[
              ["Give online", "/giving#give"],
              ["Events", "/events"],
              ["School store", "/school-store"],
              ["Reference: bls.org", links.home],
            ].map(([label, href]) => (
              <li key={label} className="flex flex-col gap-0.5 border-b border-line py-2 last:border-0">
                <span className="text-stone">{label}</span>
                <a href={href} target="_blank" rel="noreferrer" className="break-all text-purple hover:underline">
                  {href}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
