"use client";

import type { RegistrationReceipt } from "@blsa/types";
import { Button, Checkbox, FieldError, Input, Label, Textarea } from "@blsa/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema, type RegistrationData, type RegistrationInput } from "@blsa/validation";
import { Loader2 } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";

import { RegistrationConfirmation } from "@/components/events/registration-confirmation";
import { TicketSelector, type TicketQuantity } from "@/components/events/ticket-selector";
import { submitRegistration } from "@/lib/actions/registrations";
import type { EventDetail, TicketOption } from "@/lib/data/events";

type RegistrationFormProps = {
  event: EventDetail;
};

function buildTicketState(tickets: TicketOption[]): TicketQuantity[] {
  return tickets.map((t) => ({ ticketId: t.id, quantity: 0 }));
}

function flattenAttendeeSlots(tickets: TicketQuantity[], ticketMeta: TicketOption[]) {
  const lines: { ticketId: string; ticketName: string }[] = [];
  for (const line of tickets) {
    const ticket = ticketMeta.find((t) => t.id === line.ticketId);
    if (!ticket || line.quantity <= 0) continue;
    for (let i = 0; i < line.quantity; i++) {
      lines.push({ ticketId: line.ticketId, ticketName: ticket.name });
    }
  }
  return lines;
}

export function RegistrationForm({ event }: RegistrationFormProps) {
  const [receipt, setReceipt] = useState<RegistrationReceipt | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [tickets, setTickets] = useState<TicketQuantity[]>(() => buildTicketState(event.tickets));

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    getValues,
    setError,
    formState: { errors },
  } = useForm<RegistrationInput, unknown, RegistrationData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      eventSlug: event.slug,
      tickets,
      purchaser: { firstName: "", lastName: "", email: "", phone: "", classYear: "" },
      attendees: [],
      notes: "",
    },
  });

  const seatCount = tickets.reduce((sum, line) => sum + line.quantity, 0);
  const { fields, replace } = useFieldArray({ control, name: "attendees" });

  useEffect(() => {
    if (seatCount === 0) {
      replace([]);
      return;
    }
    const existing = getValues("attendees");
    replace(
      Array.from({ length: seatCount }, (_, index) => existing[index] ?? { firstName: "", lastName: "", classYear: "", dietary: "" }),
    );
  }, [seatCount, getValues, replace]);

  function onTicketsChange(next: TicketQuantity[]) {
    setTickets(next);
    setValue("tickets", next, { shouldValidate: true });
  }

  const attendeeSlots = flattenAttendeeSlots(tickets, event.tickets);

  if (receipt) {
    return (
      <RegistrationConfirmation
        receipt={receipt}
        onReset={() => {
          setReceipt(null);
          setFormError(null);
          const fresh = buildTicketState(event.tickets);
          setTickets(fresh);
          reset({
            eventSlug: event.slug,
            tickets: fresh,
            purchaser: { firstName: "", lastName: "", email: "", phone: "", classYear: "" },
            attendees: [],
            notes: "",
          });
        }}
      />
    );
  }

  const onSubmit = handleSubmit((values) => {
    setFormError(null);
    startTransition(async () => {
      const result = await submitRegistration(values);
      if (result.ok) {
        setReceipt(result.data);
        return;
      }
      setFormError(result.error);
      if (result.fieldErrors) {
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          if (messages?.[0]) {
            setError(key as keyof RegistrationInput, { message: messages[0] });
          }
        }
      }
    });
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">
      <section aria-labelledby="tickets-heading">
        <h2 id="tickets-heading" className="font-display text-xl text-purple-deep">
          Select tickets
        </h2>
        <p className="mt-2 text-sm text-stone-strong">Choose the number of seats you would like to reserve.</p>
        <div className="mt-6">
          <TicketSelector tickets={event.tickets} value={tickets} onChange={onTicketsChange} />
        </div>
        <FieldError>{errors.tickets?.message as string | undefined}</FieldError>
      </section>

      <section aria-labelledby="purchaser-heading" className="space-y-5">
        <h2 id="purchaser-heading" className="font-display text-xl text-purple-deep">
          Primary contact
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="First name" htmlFor="purchaser-firstName" error={errors.purchaser?.firstName?.message}>
            <Input id="purchaser-firstName" autoComplete="given-name" aria-invalid={errors.purchaser?.firstName ? true : undefined} {...register("purchaser.firstName")} />
          </FormField>
          <FormField label="Last name" htmlFor="purchaser-lastName" error={errors.purchaser?.lastName?.message}>
            <Input id="purchaser-lastName" autoComplete="family-name" aria-invalid={errors.purchaser?.lastName ? true : undefined} {...register("purchaser.lastName")} />
          </FormField>
          <FormField label="Email" htmlFor="purchaser-email" className="sm:col-span-2" error={errors.purchaser?.email?.message}>
            <Input id="purchaser-email" type="email" autoComplete="email" aria-invalid={errors.purchaser?.email ? true : undefined} {...register("purchaser.email")} />
          </FormField>
          <FormField label="Phone (optional)" htmlFor="purchaser-phone">
            <Input id="purchaser-phone" autoComplete="tel" {...register("purchaser.phone")} />
          </FormField>
          <FormField label="Class year (optional)" htmlFor="purchaser-classYear">
            <Input id="purchaser-classYear" type="number" placeholder="e.g. 2011" {...register("purchaser.classYear")} />
          </FormField>
        </div>
      </section>

      {seatCount > 0 && (
        <section aria-labelledby="attendees-heading" className="space-y-5">
          <h2 id="attendees-heading" className="font-display text-xl text-purple-deep">
            Guest details
          </h2>
          <p className="text-sm text-stone-strong">Enter information for each attendee in your order.</p>
          <ul className="space-y-5">
            {fields.map((field, index) => {
              const slot = attendeeSlots[index];
              return (
                <li key={field.id} className="rounded-sm border border-line bg-parchment/40 p-5">
                  <p className="font-caps text-[0.6875rem] tracking-[0.14em] text-gold-deep uppercase">
                    Attendee {index + 1}
                    {slot ? ` · ${slot.ticketName}` : ""}
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <FormField label="First name" htmlFor={`attendee-${index}-firstName`} error={errors.attendees?.[index]?.firstName?.message}>
                      <Input id={`attendee-${index}-firstName`} {...register(`attendees.${index}.firstName`)} />
                    </FormField>
                    <FormField label="Last name" htmlFor={`attendee-${index}-lastName`} error={errors.attendees?.[index]?.lastName?.message}>
                      <Input id={`attendee-${index}-lastName`} {...register(`attendees.${index}.lastName`)} />
                    </FormField>
                    <FormField label="Class year (optional)" htmlFor={`attendee-${index}-classYear`}>
                      <Input id={`attendee-${index}-classYear`} type="number" {...register(`attendees.${index}.classYear`)} />
                    </FormField>
                    <FormField label="Dietary needs (optional)" htmlFor={`attendee-${index}-dietary`}>
                      <Input id={`attendee-${index}-dietary`} {...register(`attendees.${index}.dietary`)} />
                    </FormField>
                  </div>
                </li>
              );
            })}
          </ul>
          <FieldError>{errors.attendees?.message as string | undefined}</FieldError>
        </section>
      )}

      <FormField label="Notes (optional)" htmlFor="notes">
        <Textarea id="notes" rows={3} placeholder="Accessibility needs, reunion class year, or other requests" {...register("notes")} />
      </FormField>

      {formError && (
        <p role="alert" className="text-sm text-danger">
          {formError}
        </p>
      )}

      <Button type="submit" variant="gold" size="lg" disabled={pending || seatCount === 0} className="w-full">
        {pending ? (
          <>
            <Loader2 className="animate-spin" />
            Submitting RSVP…
          </>
        ) : (
          "Complete registration"
        )}
      </Button>
    </form>
  );
}

function FormField({
  label,
  htmlFor,
  children,
  error,
  className,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  error?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label htmlFor={htmlFor}>{label}</Label>
      <div className="space-y-0">
        {children}
        <FieldError>{error}</FieldError>
      </div>
    </div>
  );
}