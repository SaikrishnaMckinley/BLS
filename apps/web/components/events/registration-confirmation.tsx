"use client";

import type { RegistrationReceipt } from "@blsa/types";
import { Button } from "@blsa/ui";
import { Check } from "lucide-react";

import { formatPrice } from "@/lib/format";

type RegistrationConfirmationProps = {
  receipt: RegistrationReceipt;
  onReset?: () => void;
};

export function RegistrationConfirmation({ receipt, onReset }: RegistrationConfirmationProps) {
  return (
    <div className="border border-line bg-white p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-success-soft text-success" aria-hidden>
          <Check className="size-5" />
        </span>
        <div>
          <p className="font-caps text-xs tracking-[0.16em] text-gold-deep uppercase">Registration confirmed</p>
          <h2 className="mt-2 font-display text-display-sm text-purple-deep">You&apos;re on the list.</h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-strong">
            Your registration for <strong className="font-medium text-ink">{receipt.eventTitle}</strong> is confirmed. Save your confirmation number for
            your records.
          </p>
        </div>
      </div>

      <dl className="mt-8 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        <div>
          <dt className="font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase">Confirmation</dt>
          <dd className="mt-1 font-mono text-sm text-purple-deep">{receipt.reference}</dd>
        </div>
        <div>
          <dt className="font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase">Attendees</dt>
          <dd className="mt-1 text-sm text-ink">{receipt.attendeeCount}</dd>
        </div>
        <div>
          <dt className="font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase">Total</dt>
          <dd className="mt-1 text-sm text-ink">{formatPrice(receipt.totalCents)}</dd>
        </div>
        <div>
          <dt className="font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase">Status</dt>
          <dd className="mt-1 text-sm text-ink capitalize">{receipt.status}</dd>
        </div>
      </dl>

      {onReset ? (
        <Button type="button" variant="outline" className="mt-8" onClick={onReset}>
          Register another group
        </Button>
      ) : null}
    </div>
  );
}