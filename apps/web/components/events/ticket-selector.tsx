"use client";

import { cn } from "@blsa/ui";
import { Minus, Plus } from "lucide-react";

import type { TicketOption } from "@/lib/data/events";
import { formatPrice } from "@/lib/format";

export type TicketQuantity = { ticketId: string; quantity: number };

type TicketSelectorProps = {
  tickets: TicketOption[];
  value: TicketQuantity[];
  onChange: (next: TicketQuantity[]) => void;
};

export function TicketSelector({ tickets, value, onChange }: TicketSelectorProps) {
  function quantityFor(ticketId: string) {
    return value.find((v) => v.ticketId === ticketId)?.quantity ?? 0;
  }

  function update(ticketId: string, quantity: number) {
    const clamped = Math.max(0, quantity);
    const next = tickets.map((t) => ({
      ticketId: t.id,
      quantity: t.id === ticketId ? clamped : quantityFor(t.id),
    }));
    onChange(next);
  }

  const total = tickets.reduce((sum, ticket) => sum + ticket.priceCents * quantityFor(ticket.id), 0);
  const seats = value.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <div className="space-y-4">
      {tickets.map((ticket) => {
        const qty = quantityFor(ticket.id);
        const max = Math.min(ticket.maxPerOrder, ticket.remaining ?? ticket.maxPerOrder);
        const soldOut = ticket.remaining === 0;

        return (
          <article key={ticket.id} className={cn("rounded-sm border border-line bg-white p-5", soldOut && "opacity-60")}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-lg">
                <h3 className="font-display text-lg text-purple-deep">{ticket.name}</h3>
                {ticket.description && <p className="mt-2 text-sm leading-relaxed text-stone-strong">{ticket.description}</p>}
                {ticket.remaining != null && (
                  <p className="mt-2 text-xs text-stone">{soldOut ? "Sold out" : `${ticket.remaining} remaining`}</p>
                )}
              </div>
              <p className="font-caps text-sm tracking-[0.12em] text-gold-deep uppercase">{formatPrice(ticket.priceCents)}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <span className="text-sm text-stone-strong">Quantity</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="flex size-10 items-center justify-center rounded-sm border border-line-strong bg-parchment text-purple-deep disabled:opacity-40"
                  aria-label={`Decrease ${ticket.name}`}
                  disabled={soldOut || qty <= 0}
                  onClick={() => update(ticket.id, qty - 1)}
                >
                  <Minus className="size-4" />
                </button>
                <span className="min-w-8 text-center font-medium tabular-nums">{qty}</span>
                <button
                  type="button"
                  className="flex size-10 items-center justify-center rounded-sm border border-line-strong bg-parchment text-purple-deep disabled:opacity-40"
                  aria-label={`Increase ${ticket.name}`}
                  disabled={soldOut || qty >= max}
                  onClick={() => update(ticket.id, qty + 1)}
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>
          </article>
        );
      })}

      <div className="flex items-center justify-between rounded-sm bg-lavender px-5 py-4">
        <div>
          <p className="font-caps text-[0.6875rem] tracking-[0.14em] text-purple uppercase">Order summary</p>
          <p className="mt-1 text-sm text-stone-strong">
            {seats === 0 ? "Select at least one ticket" : `${seats} attendee${seats === 1 ? "" : "s"}`}
          </p>
        </div>
        <p className="font-display text-2xl text-purple-deep">{formatPrice(total)}</p>
      </div>
    </div>
  );
}