import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/shell";
import { getAdminSession } from "@/lib/admin/session";

/** Session uses cookies(); must not be statically prerendered (Next 16 + PPR). */
export const instant = false;

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return <AdminShell session={session}>{children}</AdminShell>;
}
