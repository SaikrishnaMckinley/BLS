"use client";

import { donation } from "@blsa/config";
import type { DonationReceipt } from "@blsa/types";
import { Button } from "@blsa/ui";
import { Check } from "lucide-react";

import { formatCurrency, formatDate } from "@/lib/format";

const frequencyLabel = Object.fromEntries(donation.frequencies.map((f) => [f.value, f.label])) as Record<string, string>;

type DonationConfirmationProps = {
  receipt: DonationReceipt;
  onReset?: () => void;
};

export function DonationConfirmation({ receipt, onReset }: DonationConfirmationProps) {
  return (
    <div className="border border-line bg-white p-6 sm:p-8 lg:p-10">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-success-soft text-success" aria-hidden>
          <Check className="size-5" />
        </span>
        <div>
          <p className="font-caps text-xs tracking-[0.16em] text-gold-deep uppercase">Gift received</p>
          <h2 className="mt-2 font-display text-display-sm text-purple-deep">Thank you for your generosity.</h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-strong">
            Your gift has been recorded. A confirmation has been sent to {receipt.email}.
          </p>
        </div>
      </div>

      <dl className="mt-8 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        <ReceiptRow label="Confirmation" value={receipt.reference} mono />
        <ReceiptRow label="Amount" value={formatCurrency(receipt.amountCents)} />
        <ReceiptRow label="Frequency" value={frequencyLabel[receipt.frequency] ?? receipt.frequency} />
        <ReceiptRow label="Designation" value={receipt.designation} />
        <ReceiptRow label="Donor" value={receipt.donorName} />
        <ReceiptRow label="Receipt email" value={receipt.email} />
        <ReceiptRow label="Recorded" value={formatDate(receipt.createdAt, "long")} className="sm:col-span-2" />
      </dl>

      {onReset ? (
        <Button type="button" variant="outline" className="mt-8" onClick={onReset}>
          Make another gift
        </Button>
      ) : null}
    </div>
  );
}

function ReceiptRow({
  label,
  value,
  mono,
  className,
}: {
  label: string;
  value: string;
  mono?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase">{label}</dt>
      <dd className={mono ? "mt-1 font-mono text-sm text-purple-deep" : "mt-1 text-sm text-ink"}>{value}</dd>
    </div>
  );
}