import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "./cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-xs px-2 py-1 font-caps text-[0.6875rem] font-medium uppercase leading-none tracking-[0.14em] [&_svg]:size-3",
  {
    variants: {
      tone: {
        purple: "bg-purple-deep text-ivory",
        lavender: "bg-lavender text-purple",
        gold: "bg-gold/20 text-gold-deep",
        outline: "border border-current/30 text-current",
        success: "bg-success-soft text-success",
        danger: "bg-danger-soft text-danger",
        demo: "border border-dashed border-gold-deep/60 bg-warning-soft text-gold-deep",
        stone: "bg-parchment text-stone-strong",
      },
    },
    defaultVariants: { tone: "lavender" },
  },
);

export function Badge({ className, tone, ...props }: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
