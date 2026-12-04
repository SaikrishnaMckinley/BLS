"use client";

import { donation as donationConfig } from "@blsa/config";
import type { DonationReceipt } from "@blsa/types";
import { Button, Checkbox, FieldError, FieldHint, Input, Label, Select, Textarea, cn } from "@blsa/ui";
import { donationSchema, type DonationInput } from "@blsa/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";

import { DonationConfirmation } from "@/components/giving/donation-confirmation";
import { submitDonation } from "@/lib/actions/donations";
import { formatCurrency } from "@/lib/format";
import type { Campaign } from "@/lib/data/community";

type Props = {
  campaigns: Campaign[];
  presets: { amountCents: number; label: string; isDefault: boolean }[];
};

export function DonationForm({ campaigns, presets }: Props) {
  const defaultCampaign = campaigns.find((c) => c.isDefault) ?? campaigns[0];
  const defaultPreset = presets.find((p) => p.isDefault) ?? presets[0];
  const [receipt, setReceipt] = useState<DonationReceipt | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [customMode, setCustomMode] = useState(false);

  const form = useForm<DonationInput>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      amount: (defaultPreset?.amountCents ?? donationConfig.defaultAmount * 100) / 100,
      frequency: "one_time",
      designation: defaultCampaign?.shortName ?? "Annual Fund",
      firstName: "",
      lastName: "",
      email: "",
      classYear: undefined,
      affiliation: "alumni",
      isTribute: false,
      anonymous: false,
    },
  });

  const amount = form.watch("amount");
  const isTribute = form.watch("isTribute");
  const frequency = form.watch("frequency");

  if (receipt) {
    return <DonationConfirmation receipt={receipt} onReset={() => setReceipt(null)} />;
  }

  const onSubmit = form.handleSubmit((values) => {
    setServerError(null);
    startTransition(async () => {
      const result = await submitDonation(values);
      if (!result.ok) {
        setServerError(result.error);
        if (result.fieldErrors) {
          for (const [key, messages] of Object.entries(result.fieldErrors)) {
            if (messages?.[0]) form.setError(key as keyof DonationInput, { message: messages[0] });
          }
        }
        return;
      }
      setReceipt(result.data);
      form.reset();
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate>
      <fieldset>
        <legend className="font-caps text-xs tracking-[0.16em] text-stone-strong uppercase">Gift amount</legend>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {presets.map((preset) => {
            const dollars = preset.amountCents / 100;
            const active = !customMode && amount === dollars;
            return (
              <button
                key={preset.amountCents}
                type="button"
                onClick={() => {
                  setCustomMode(false);
                  form.setValue("amount", dollars, { shouldValidate: true });
                }}
                className={cn(
                  "h-14 rounded-sm border font-caps text-sm tracking-[0.12em] uppercase transition-colors",
                  active ? "border-purple-deep bg-purple-deep text-ivory" : "border-line-strong bg-white text-purple-deep hover:border-purple",
                )}
              >
                {formatCurrency(preset.amountCents)}
              </button>
            );
          })}
        </div>
        <div className="mt-3">
          <button
            type="button"
            className="font-caps text-[0.6875rem] tracking-[0.14em] text-gold-deep uppercase link-underline"
            onClick={() => setCustomMode(true)}
          >
            Enter a custom amount
          </button>
          {customMode ? (
            <div className="mt-3 max-w-xs">
              <Label htmlFor="amount">Custom amount (USD)</Label>
              <Input
                id="amount"
                type="number"
                min={donationConfig.minimum}
                max={donationConfig.maximum}
                step="1"
                {...form.register("amount", { valueAsNumber: true })}
                aria-invalid={!!form.formState.errors.amount}
              />
              <FieldError>{form.formState.errors.amount?.message}</FieldError>
            </div>
          ) : null}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-caps text-xs tracking-[0.16em] text-stone-strong uppercase">Frequency</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {donationConfig.frequencies.map((freq) => (
            <button
              key={freq.value}
              type="button"
              onClick={() => form.setValue("frequency", freq.value, { shouldValidate: true })}
              className={cn(
                "h-11 rounded-sm border px-5 font-caps text-xs tracking-[0.14em] uppercase transition-colors",
                frequency === freq.value
                  ? "border-purple-deep bg-lavender text-purple-deep"
                  : "border-line-strong bg-white text-stone-strong hover:border-purple",
              )}
            >
              {freq.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <Label htmlFor="designation">Designation</Label>
        <Select id="designation" {...form.register("designation")} aria-invalid={!!form.formState.errors.designation}>
          {campaigns.map((campaign) => (
            <option key={campaign.id} value={campaign.shortName}>
              {campaign.name}
            </option>
          ))}
        </Select>
        <FieldHint>Your gift supports the selected area through the BLSA Annual Fund designations.</FieldHint>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="firstName">First name</Label>
          <Input id="firstName" autoComplete="given-name" {...form.register("firstName")} aria-invalid={!!form.formState.errors.firstName} />
          <FieldError>{form.formState.errors.firstName?.message}</FieldError>
        </div>
        <div>
          <Label htmlFor="lastName">Last name</Label>
          <Input id="lastName" autoComplete="family-name" {...form.register("lastName")} aria-invalid={!!form.formState.errors.lastName} />
          <FieldError>{form.formState.errors.lastName?.message}</FieldError>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" autoComplete="email" {...form.register("email")} aria-invalid={!!form.formState.errors.email} />
          <FieldError>{form.formState.errors.email?.message}</FieldError>
        </div>
        <div>
          <Label htmlFor="classYear">Class year (optional)</Label>
          <Input id="classYear" inputMode="numeric" placeholder="1983" {...form.register("classYear")} />
        </div>
        <div>
          <Label htmlFor="affiliation">I am a…</Label>
          <Select id="affiliation" {...form.register("affiliation")}>
            <option value="alumni">Alumnus / Alumna</option>
            <option value="parent">Parent / Family</option>
            <option value="faculty">Faculty / Staff</option>
            <option value="friend">Friend</option>
            <option value="student">Student</option>
          </Select>
        </div>
      </div>

      <div className="space-y-4 rounded-md border border-line bg-parchment/50 p-5">
        <label className="flex items-start gap-3 text-sm">
          <Controller
            control={form.control}
            name="isTribute"
            render={({ field }) => (
              <Checkbox checked={!!field.value} onChange={(e) => field.onChange(e.target.checked)} />
            )}
          />
          <span>This gift is in honor or memory of someone</span>
        </label>
        {isTribute ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="tributeType">Tribute type</Label>
              <Select id="tributeType" {...form.register("tributeType")}>
                <option value="honor">In honor of</option>
                <option value="memory">In memory of</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="tributeName">Name</Label>
              <Input id="tributeName" {...form.register("tributeName")} aria-invalid={!!form.formState.errors.tributeName} />
              <FieldError>{form.formState.errors.tributeName?.message}</FieldError>
            </div>
          </div>
        ) : null}
        <div>
          <Label htmlFor="message">Optional message</Label>
          <Textarea id="message" rows={3} {...form.register("message")} />
        </div>
        <label className="flex items-start gap-3 text-sm">
          <Controller
            control={form.control}
            name="anonymous"
            render={({ field }) => (
              <Checkbox checked={!!field.value} onChange={(e) => field.onChange(e.target.checked)} />
            )}
          />
          <span>List this gift as anonymous</span>
        </label>
      </div>

      <div className="rounded-md border border-line bg-white p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase">Summary</p>
            <p className="mt-2 font-display text-3xl text-purple-deep">{formatCurrency(Math.round((Number(amount) || 0) * 100))}</p>
            <p className="mt-1 text-sm text-stone-strong">
              {donationConfig.frequencies.find((f) => f.value === frequency)?.label ?? "One time"}
            </p>
          </div>
        </div>
        {serverError ? (
          <div className="mt-5">
            <FieldError>{serverError}</FieldError>
          </div>
        ) : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button type="submit" size="lg" disabled={pending}>
            {pending ? "Processing your gift…" : "Complete gift"}
          </Button>
        </div>
      </div>
    </form>
  );
}
