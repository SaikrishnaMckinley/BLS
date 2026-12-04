import type { ComponentProps, ElementType, ReactNode } from "react";

import { cn } from "./cn";

type EyebrowProps = ComponentProps<"p"> & { tone?: "gold" | "purple" | "stone" | "ivory"; rule?: boolean };

const eyebrowTones = {
  gold: "text-gold-deep",
  purple: "text-purple",
  stone: "text-stone-strong",
  ivory: "text-gold",
} as const;

export function Eyebrow({ className, tone = "purple", rule = false, children, ...props }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", eyebrowTones[tone], className)} {...props}>
      {rule && <span aria-hidden className="h-px w-8 bg-current opacity-60" />}
      {children}
    </p>
  );
}

type HeadingProps = {
  as?: ElementType;
  size?: "2xl" | "xl" | "lg" | "md" | "sm";
  className?: string;
  children: ReactNode;
  id?: string;
};

const headingSizes = {
  "2xl": "text-display-2xl",
  xl: "text-display-xl",
  lg: "text-display-lg",
  md: "text-display-md",
  sm: "text-display-sm",
} as const;

export function Heading({ as: Comp = "h2", size = "lg", className, children, id }: HeadingProps) {
  return (
    <Comp id={id} className={cn("font-display font-normal text-balance", headingSizes[size], className)}>
      {children}
    </Comp>
  );
}

export function Lede({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-lede text-pretty text-stone-strong", className)} {...props} />;
}
