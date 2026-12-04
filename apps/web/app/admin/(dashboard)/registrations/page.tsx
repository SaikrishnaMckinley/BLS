import { Badge } from "@blsa/ui";

import { AdminPageHeader } from "@/components/admin/shell";
import { DataTable } from "@/components/admin/data-table";
import { formatCurrency, formatDate } from "@/lib/format";
import { getAdminRegistrations } from "@/lib/admin/stats";

export default async function AdminRegistrationsPage() {
  const rows = await getAdminRegistrations();

  return (
    <>
      <AdminPageHeader title="Registrations" />
      <DataTable
        headers={["Reference", "Guest", "Event", "Status", "Total", "Created"]}
        rows={rows.map((r) => [
          <span key="ref" className="font-mono text-xs">
            {r.reference}
          </span>,
          <div key="g">
            <p>{r.name}</p>
            <p className="text-xs text-stone">{r.email}</p>
          </div>,
          r.event,
          <div key="s" className="flex flex-wrap gap-2">
            <Badge tone="lavender">{r.status}</Badge>
          </div>,
          formatCurrency(r.totalCents),
          formatDate(r.createdAt),
        ])}
      />
    </>
  );
}
