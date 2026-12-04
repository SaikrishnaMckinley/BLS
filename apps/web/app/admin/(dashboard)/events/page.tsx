import { Badge } from "@blsa/ui";
import Link from "next/link";

import { AdminPageHeader } from "@/components/admin/shell";
import { DataTable } from "@/components/admin/data-table";
import { formatDate } from "@/lib/format";
import { getAdminEvents } from "@/lib/admin/stats";

export default async function AdminEventsPage() {
  const events = await getAdminEvents();

  return (
    <>
      <AdminPageHeader title="Events" />
      <DataTable
        headers={["Event", "Category", "Starts", "Status", "Regs", ""]}
        rows={events.map((e) => [
          <div key="t">
            <p className="font-medium text-purple-deep">{e.title}</p>
            <p className="mt-1 font-mono text-xs text-stone">{e.slug}</p>
          </div>,
          e.category,
          formatDate(e.startsAt),
          <div key="s" className="flex flex-wrap gap-2">
            <Badge tone="lavender">{e.status.replaceAll("_", " ")}</Badge>
            {e.verification === "verified" ? <Badge tone="success">Verified</Badge> : <Badge tone="purple">BLSA</Badge>}
          </div>,
          String(e.registrations),
          <Link key="l" href={`/events/${e.slug}`} className="font-caps text-[0.6875rem] tracking-[0.12em] text-purple uppercase">
            Open
          </Link>,
        ])}
      />
    </>
  );
}
