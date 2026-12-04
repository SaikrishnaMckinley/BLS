import type { ComponentProps } from "react";

import { cn } from "./cn";
import { SHIELD_PATH, SHIELD_VIEWBOX } from "./shield-path";

export function Shield({ className, title, ...props }: ComponentProps<"svg"> & { title?: string }) {
  return (
    <svg
      viewBox={SHIELD_VIEWBOX}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      className={cn("h-10 w-auto", className)}
      {...props}
    >
      {title && <title>{title}</title>}
      <path fill="currentColor" fillRule="evenodd" d={SHIELD_PATH} />
    </svg>
  );
}

type LogoProps = { className?: string; tone?: "purple" | "ivory"; compact?: boolean };

/** Shield plus a typeset wordmark; the wordmark is live text for accessibility and crispness. */
export function Logo({ className, tone = "purple", compact = false }: LogoProps) {
  const ivory = tone === "ivory";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Shield className={cn("h-11 shrink-0", ivory ? "text-ivory" : "text-purple-deep")} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-caps text-[0.625rem] font-medium tracking-[0.28em] uppercase",
            ivory ? "text-gold" : "text-gold-deep",
          )}
        >
          Boston Latin School
        </span>
        <span className={cn("mt-1 font-display text-[1.375rem] tracking-[-0.01em]", ivory ? "text-ivory" : "text-purple-deep")}>
          {compact ? "BLSA" : "Association"}
        </span>
      </span>
    </span>
  );
}
