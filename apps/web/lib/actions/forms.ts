"use server";

import { getDb, schema } from "@blsa/database";
import type { ActionResult } from "@blsa/types";
import { contactSchema, newsletterSchema, z } from "@blsa/validation";

function fieldErrors(error: z.ZodError) {
  return z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
}

export async function subscribeNewsletter(_prev: ActionResult<{ email: string }> | null, formData: FormData): Promise<ActionResult<{ email: string }>> {
  const parsed = newsletterSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { ok: false, error: "Enter a valid email address.", fieldErrors: fieldErrors(parsed.error) };

  await getDb().insert(schema.contactSubmissions).values({
    name: "Newsletter subscriber",
    email: parsed.data.email,
    topic: "newsletter",
    message: "Requested @blsa eNewsletter updates via the website footer.",
  });
  return { ok: true, data: { email: parsed.data.email } };
}

export async function submitContact(_prev: ActionResult<{ name: string }> | null, formData: FormData): Promise<ActionResult<{ name: string }>> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: "Please check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };

  const { name, email, classYear, topic, message } = parsed.data;
  await getDb().insert(schema.contactSubmissions).values({ name, email, classYear: classYear ?? null, topic, message });
  return { ok: true, data: { name } };
}
