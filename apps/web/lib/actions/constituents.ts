import { getDb, schema } from "@blsa/database";
import { eq, sql } from "drizzle-orm";

const { users } = schema;

type ConstituentInput = {
  email: string;
  firstName: string;
  lastName: string;
  classYear?: number | null;
  affiliation?: string | null;
  phone?: string | null;
};

/** Upsert a constituent row keyed by lowercased email. */
export async function upsertConstituent(data: ConstituentInput): Promise<string> {
  const db = getDb();
  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(sql`lower(${users.email})`, data.email))
    .limit(1);

  if (existing) {
    await db
      .update(users)
      .set({
        firstName: data.firstName,
        lastName: data.lastName,
        classYear: data.classYear ?? null,
        affiliation: data.affiliation ?? null,
        phone: data.phone ?? null,
        updatedAt: new Date(),
      })
      .where(eq(users.id, existing.id));
    return existing.id;
  }

  const [created] = await db
    .insert(users)
    .values({
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      classYear: data.classYear ?? null,
      affiliation: data.affiliation ?? null,
      phone: data.phone ?? null,
    })
    .returning({ id: users.id });

  return created!.id;
}