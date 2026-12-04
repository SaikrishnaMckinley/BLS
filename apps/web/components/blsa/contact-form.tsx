"use client";

import { Button, FieldError, Input, Label, Select, Textarea } from "@blsa/ui";
import { Check } from "lucide-react";
import { useActionState, useId } from "react";

import { submitContact } from "@/lib/actions/forms";

export function BlsaContactForm() {
  const [state, action, pending] = useActionState(submitContact, null);
  const id = useId();

  if (state?.ok) {
    return (
      <p role="status" className="flex items-start gap-3 rounded-sm border border-line bg-white p-6 text-sm text-stone-strong">
        <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
        Thank you, {state.data.name}. Your message has been received and the BLSA team will follow up shortly.
      </p>
    );
  }

  return (
    <form action={action} noValidate className="rounded-sm border border-line bg-white p-6 sm:p-8">
      <span className="field-group grid gap-5">
        <span>
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input id={`${id}-name`} name="name" required autoComplete="name" aria-invalid={fieldError(state, "name") ? true : undefined} />
          <FieldError id={`${id}-name-error`}>{fieldError(state, "name")}</FieldError>
        </span>
        <span className="grid gap-5 sm:grid-cols-2">
          <span>
            <Label htmlFor={`${id}-email`}>Email</Label>
            <Input id={`${id}-email`} name="email" type="email" required autoComplete="email" aria-invalid={fieldError(state, "email") ? true : undefined} />
            <FieldError id={`${id}-email-error`}>{fieldError(state, "email")}</FieldError>
          </span>
          <span>
            <Label htmlFor={`${id}-class-year`}>Class year (optional)</Label>
            <Input id={`${id}-class-year`} name="classYear" placeholder="e.g. 1991" />
          </span>
        </span>
        <span>
          <Label htmlFor={`${id}-topic`}>Topic</Label>
          <Select id={`${id}-topic`} name="topic" defaultValue="general" aria-invalid={fieldError(state, "topic") ? true : undefined}>
            <option value="general">General inquiry</option>
            <option value="giving">Giving</option>
            <option value="events">Events & reunions</option>
            <option value="alumni_update">Update my information</option>
            <option value="bulletin">The Bulletin</option>
            <option value="store">School Store</option>
          </Select>
          <FieldError id={`${id}-topic-error`}>{fieldError(state, "topic")}</FieldError>
        </span>
        <span>
          <Label htmlFor={`${id}-message`}>Message</Label>
          <Textarea id={`${id}-message`} name="message" required rows={5} aria-invalid={fieldError(state, "message") ? true : undefined} />
          <FieldError id={`${id}-message-error`}>{fieldError(state, "message")}</FieldError>
        </span>
      </span>
      {state && !state.ok && state.error && (
        <p role="alert" className="mt-4 text-sm text-danger">
          {state.error}
        </p>
      )}
      <Button type="submit" variant="primary" size="lg" className="mt-6 w-full sm:w-auto" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function fieldError(state: Awaited<ReturnType<typeof submitContact>> | null, field: string) {
  if (!state || state.ok) return undefined;
  return state.fieldErrors?.[field]?.[0];
}