import { Badge } from "@blsa/ui";

import { AdminPageHeader } from "@/components/admin/shell";
import { DataTable } from "@/components/admin/data-table";
import { formatCurrency, formatDate } from "@/lib/format";
import { getAdminDonations } from "@/lib/admin/stats";

export default async function AdminGivingPage() {
  const gifts = await getAdminDonations();

  return (
    <>
      <AdminPageHeader title="Giving" />
      <p className="mb-6 max-w-2xl text-sm leading-relaxed text-stone-strong">
        Gift records submitted through the public giving experience.
      </p>
      <DataTable
        headers={["Reference", "Donor", "Amount", "Frequency", "Campaign", "Status", "Created"]}
        rows={gifts.map((g) => [
          <span key="ref" className="font-mono text-xs">
            {g.reference}
          </span>,
          <div key="d">
            <p>{g.name}</p>
            <p className="text-xs text-stone">{g.email}</p>
          </div>,
          formatCurrency(g.amountCents),
          g.frequency.replaceAll("_", " "),
          g.campaign ?? "—",
          <Badge key="st" tone="purple">
            {g.status}
          </Badge>,
          formatDate(g.createdAt),
        ])}
      />
    </>
  );
}
