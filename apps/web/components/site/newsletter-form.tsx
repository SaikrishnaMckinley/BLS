"use client";

import { Button } from "@blsa/ui";
import { ArrowRight, Check } from "lucide-react";
import { useActionState, useId } from "react";

import { subscribeNewsletter } from "@/lib/actions/forms";

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribeNewsletter, null);
  const id = useId();

  if (state?.ok) {
    return (
      <p role="status" className="flex items-start gap-3 text-sm text-ivory/85">
        <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
        Thank you. {state.data.email} has been added to the @blsa eNewsletter list.
      </p>
    );
  }

  return (
    <form action={action} noValidate>
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div className="flex border-b border-ivory/30 focus-within:border-gold">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={state && !state.ok ? true : undefined}
          aria-describedby={state && !state.ok ? `${id}-error` : undefined}
          className="h-12 min-w-0 flex-1 bg-transparent text-[0.9375rem] text-ivory placeholder:text-ivory/50 focus:outline-none"
        />
        <Button type="submit" variant="ghost" size="icon" disabled={pending} aria-label="Subscribe" className="text-gold">
          <ArrowRight />
        </Button>
      </div>
      {state && !state.ok && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-gold-light">
          {state.error}
        </p>
      )}
    </form>
  );
}
