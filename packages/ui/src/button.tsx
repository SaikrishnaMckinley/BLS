import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "./cn";

export const buttonVariants = cva(
  [
    "group/button relative inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap",
    "font-caps text-[0.8125rem] font-medium uppercase tracking-[0.14em]",
    "transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-editorial",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-purple-deep text-ivory hover:bg-purple",
        gold: "bg-gold text-purple-deep hover:bg-gold-light",
        outline: "border border-current/30 text-current hover:border-current hover:bg-current/5",
        "outline-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10",
        ghost: "text-current hover:bg-current/5",
        link: "px-0! text-current underline-offset-[6px] hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-[0.75rem]",
        md: "h-11 px-6",
        lg: "h-13 px-8",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
