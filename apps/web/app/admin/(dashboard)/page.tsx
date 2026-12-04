import Link from "next/link";

import { AdminPageHeader } from "@/components/admin/shell";
import { DataTable, StatGrid } from "@/components/admin/data-table";
import { formatCurrency, formatDate } from "@/lib/format";
import { getAdminOverview } from "@/lib/admin/stats";

export default async function AdminOverviewPage() {
  const data = await getAdminOverview();
  const { counts } = data;

  return (
    <>
      <AdminPageHeader title="Overview" />
      <StatGrid
        items={[
          { label: "Published events", value: String(counts.events) },
          { label: "Active registrations", value: String(counts.registrations) },
          { label: "Gifts recorded", value: String(counts.donations), hint: formatCurrency(counts.donationTotalCents) },
          { label: "Media library", value: String(counts.media), hint: `${counts.articles} bulletin articles · ${counts.stories} stories` },
        ]}
      />

      <div className="mt-10 grid gap-8 xl:grid-cols-2">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl text-purple-deep">Recent registrations</h2>
            <Link href="/admin/registrations" className="font-caps text-[0.6875rem] tracking-[0.14em] text-purple uppercase">
              View all
            </Link>
          </div>
          <DataTable
            headers={["Reference", "Guest", "Event", "Total", "When"]}
            rows={data.recentRegs.map((r) => [
              <span key="ref" className="font-mono text-xs">
                {r.reference}
              </span>,
              <>
                {r.name}
              </>,
              r.event,
              formatCurrency(r.totalCents),
              formatDate(r.createdAt),
            ])}
          />
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl text-purple-deep">Recent gifts</h2>
            <Link href="/admin/giving" className="font-caps text-[0.6875rem] tracking-[0.14em] text-purple uppercase">
              View all
            </Link>
          </div>
          <DataTable
            headers={["Reference", "Donor", "Amount", "Designation", "When"]}
            rows={data.recentGifts.map((g) => [
              <span key="ref" className="font-mono text-xs">
                {g.reference}
              </span>,
              g.name,
              formatCurrency(g.amountCents),
              g.designation ?? "Annual Fund",
              formatDate(g.createdAt),
            ])}
          />
        </section>
      </div>
    </>
  );
}
