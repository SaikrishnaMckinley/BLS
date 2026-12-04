import { Badge } from "@blsa/ui";
import Link from "next/link";

import { AdminPageHeader } from "@/components/admin/shell";
import { DataTable } from "@/components/admin/data-table";
import { formatDate } from "@/lib/format";
import { getAdminStories } from "@/lib/admin/stats";

export default async function AdminStoriesPage() {
  const stories = await getAdminStories();

  return (
    <>
      <AdminPageHeader title="Stories" />
      <DataTable
        headers={["Title", "Category", "Status", "Updated", ""]}
        rows={stories.map((s) => [
          <div key="t">
            <p className="font-medium text-purple-deep">{s.title}</p>
            {s.isFeatured ? <Badge tone="gold" className="mt-2">Featured</Badge> : null}
          </div>,
          s.category,
          <Badge key="st" tone={s.status === "published" ? "success" : "stone"}>
            {s.status}
          </Badge>,
          formatDate(s.updatedAt),
          <Link key="l" href={`/bulletin`} className="font-caps text-[0.6875rem] tracking-[0.12em] text-purple uppercase">
            View
          </Link>,
        ])}
      />
    </>
  );
}
