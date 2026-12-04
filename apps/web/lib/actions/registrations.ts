"use server";

import { getDb, createReference, schema } from "@blsa/database";
import type { ActionResult, RegistrationReceipt } from "@blsa/types";
import { registrationSchema, z, type RegistrationInput } from "@blsa/validation";
import { and, eq, inArray, ne, sql } from "drizzle-orm";
import { updateTag } from "next/cache";

import { upsertConstituent } from "@/lib/actions/constituents";

function fieldErrors(error: z.ZodError) {
  return z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
}

export async function submitRegistration(input: RegistrationInput): Promise<ActionResult<RegistrationReceipt>> {
  const parsed = registrationSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  }

  const data = parsed.data;
  const db = getDb();

  try {
    const receipt = await db.transaction(async (tx) => {
      const [event] = await tx
        .select()
        .from(schema.events)
        .where(and(eq(schema.events.slug, data.eventSlug), eq(schema.events.publicationStatus, "published")))
        .limit(1);
      if (!event) throw new Error("Event not found.");
      if (event.status !== "registration_open") throw new Error("Registration is not open for this event.");

      const selected = data.tickets.filter((t) => t.quantity > 0);
      const ticketIds = selected.map((t) => t.ticketId);
      const ticketRows = await tx
        .select()
        .from(schema.tickets)
        .where(and(eq(schema.tickets.eventId, event.id), eq(schema.tickets.isActive, true), inArray(schema.tickets.id, ticketIds)));

      if (ticketRows.length !== ticketIds.length) throw new Error("One or more tickets are no longer available.");
      if (ticketRows.length === 0) throw new Error("Select at least one ticket.");

      const soldRows = await tx
        .select({ ticketId: schema.attendees.ticketId, sold: sql<number>`count(*)::int` })
        .from(schema.attendees)
        .innerJoin(schema.registrations, eq(schema.attendees.registrationId, schema.registrations.id))
        .where(and(eq(schema.registrations.eventId, event.id), ne(schema.registrations.status, "cancelled"), inArray(schema.attendees.ticketId, ticketIds)))
        .groupBy(schema.attendees.ticketId);
      const sold = new Map(soldRows.map((s) => [s.ticketId, s.sold]));

      let totalCents = 0;
      let attendeeCount = 0;
      for (const choice of selected) {
        const ticket = ticketRows.find((t) => t.id === choice.ticketId)!;
        if (choice.quantity > ticket.maxPerOrder) throw new Error(`Maximum ${ticket.maxPerOrder} of “${ticket.name}” per order.`);
        if (ticket.quantity != null) {
          const remaining = ticket.quantity - (sold.get(ticket.id) ?? 0);
          if (choice.quantity > remaining) throw new Error(`Only ${remaining} of “${ticket.name}” remaining.`);
        }
        totalCents += ticket.priceCents * choice.quantity;
        attendeeCount += choice.quantity;
      }

      if (data.attendees.length !== attendeeCount) {
        throw new Error(`Provide details for all ${attendeeCount} attendees.`);
      }

      if (event.capacity != null) {
        const capacityRows = await tx
          .select({ value: sql<number>`count(*)::int` })
          .from(schema.attendees)
          .innerJoin(schema.registrations, eq(schema.attendees.registrationId, schema.registrations.id))
          .where(and(eq(schema.registrations.eventId, event.id), ne(schema.registrations.status, "cancelled")));
        const current = capacityRows[0]?.value ?? 0;
        if (current + attendeeCount > event.capacity) throw new Error("This event does not have enough remaining capacity.");
      }

      const userId = await upsertConstituent({
        email: data.purchaser.email,
        firstName: data.purchaser.firstName,
        lastName: data.purchaser.lastName,
        classYear: data.purchaser.classYear ?? null,
        phone: data.purchaser.phone ?? null,
      });

      const reference = createReference("RSVP");
      const [reg] = await tx
        .insert(schema.registrations)
        .values({
          reference,
          eventId: event.id,
          userId,
          firstName: data.purchaser.firstName,
          lastName: data.purchaser.lastName,
          email: data.purchaser.email.toLowerCase(),
          phone: data.purchaser.phone ?? null,
          classYear: data.purchaser.classYear ?? null,
          status: "confirmed",
          totalCents,
          notes: data.notes ?? null,
          isDemo: false,
        })
        .returning({ id: schema.registrations.id });

      const attendeeRows = [];
      let cursor = 0;
      for (const choice of selected) {
        for (let i = 0; i < choice.quantity; i += 1) {
          const person = data.attendees[cursor++]!;
          attendeeRows.push({
            registrationId: reg!.id,
            ticketId: choice.ticketId,
            firstName: person.firstName,
            lastName: person.lastName,
            classYear: person.classYear ?? null,
            dietary: person.dietary ?? null,
          });
        }
      }
      await tx.insert(schema.attendees).values(attendeeRows);

      return {
        reference,
        eventSlug: event.slug,
        eventTitle: event.title,
        totalCents,
        attendeeCount,
        status: "confirmed" as const,
      } satisfies RegistrationReceipt;
    });

    updateTag("events");
    updateTag("admin");
    return { ok: true, data: receipt };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Registration could not be completed." };
  }
}