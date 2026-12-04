"use server";

import type { ActionResult } from "@blsa/types";
import { adminLoginSchema } from "@blsa/validation";
import { redirect } from "next/navigation";

import { authenticateAdmin, createAdminSession, destroyAdminSession } from "@/lib/admin/session";

export async function loginAdmin(_prev: ActionResult<null> | null, formData: FormData): Promise<ActionResult<null>> {
  const parsed = adminLoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { ok: false, error: "Enter a valid email and password." };
  }

  const session = await authenticateAdmin(parsed.data.email, parsed.data.password);
  if (!session) return { ok: false, error: "Invalid credentials." };

  await createAdminSession(session);
  redirect("/admin");
}

export async function logoutAdmin() {
  await destroyAdminSession();
  redirect("/admin/login");
}
