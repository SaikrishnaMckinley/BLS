import { Badge } from "@blsa/ui";
import Link from "next/link";

import { AdminPageHeader } from "@/components/admin/shell";
import { DataTable } from "@/components/admin/data-table";
import { getAdminArticles } from "@/lib/admin/stats";

export default async function AdminBulletinPage() {
  const articles = await getAdminArticles();

  return (
    <>
      <AdminPageHeader title="Bulletin" />
      <DataTable
        headers={["Article", "Section", "Page", "Status", ""]}
        rows={articles.map((a) => [
          <div key="t">
            <p className="font-medium text-purple-deep">{a.title}</p>
            {a.isFeature ? <Badge tone="gold" className="mt-2">Feature</Badge> : null}
          </div>,
          a.section,
          a.pageStart ?? "—",
          <Badge key="st" tone={a.status === "published" ? "success" : "stone"}>
            {a.status}
          </Badge>,
          <Link key="l" href={`/bulletin/${a.edition}/${a.slug}`} className="font-caps text-[0.6875rem] tracking-[0.12em] text-purple uppercase">
            Open
          </Link>,
        ])}
      />
    </>
  );
}
