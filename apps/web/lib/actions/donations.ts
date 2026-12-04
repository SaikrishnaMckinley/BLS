"use server";

import { getDb, createReference, schema } from "@blsa/database";
import type { ActionResult, DonationReceipt } from "@blsa/types";
import { donationSchema, z } from "@blsa/validation";
import { eq, or } from "drizzle-orm";
import { updateTag } from "next/cache";

import { upsertConstituent } from "@/lib/actions/constituents";

const { donationRecords, donationCampaigns } = schema;

function fieldErrors(error: z.ZodError) {
  return z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
}

export async function submitDonation(input: z.input<typeof donationSchema>): Promise<ActionResult<DonationReceipt>> {
  const parsed = donationSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  }

  const data = parsed.data;
  const amountCents = Math.round(data.amount * 100);

  const db = getDb();
  const [campaign] = await db
    .select({ id: donationCampaigns.id })
    .from(donationCampaigns)
    .where(or(eq(donationCampaigns.shortName, data.designation), eq(donationCampaigns.name, data.designation)))
    .limit(1);

  const userId = await upsertConstituent({
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    classYear: data.classYear ?? null,
    affiliation: data.affiliation,
  });

  const reference = createReference("GIFT");
  const now = new Date();

  await db.insert(donationRecords).values({
    reference,
    campaignId: campaign?.id ?? null,
    userId,
    amountCents,
    frequency: data.frequency,
    status: "succeeded",
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    classYear: data.classYear ?? null,
    affiliation: data.affiliation,
    tributeType: data.isTribute ? data.tributeType ?? null : null,
    tributeName: data.isTribute ? data.tributeName ?? null : null,
    message: data.message ?? null,
    isAnonymous: data.anonymous,
    paymentProvider: "blsa",
    providerReference: reference,
    createdAt: now,
    updatedAt: now,
  });

  updateTag("giving");
  updateTag("admin");

  const receipt: DonationReceipt = {
    reference,
    amountCents,
    frequency: data.frequency,
    designation: data.designation,
    donorName: data.anonymous ? "Anonymous" : `${data.firstName} ${data.lastName}`,
    email: data.email,
    createdAt: now.toISOString(),
  };

  return { ok: true, data: receipt };
}