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

const WORDMARK = ["Boston", "Latin", "School"] as const;

type LogoProps = {
  className?: string;
  tone?: "purple" | "ivory";
  compact?: boolean;
  /** Larger shield + wordmark for the main site header at rest. */
  size?: "default" | "large";
};

/** Shield plus a typeset wordmark; the wordmark is live text for accessibility and crispness. */
export function Logo({ className, tone = "purple", compact = false, size = "default" }: LogoProps) {
  const ivory = tone === "ivory";
  const brand = ivory ? "text-ivory" : "text-purple";
  const large = size === "large" && !compact;

  return (
    <span className={cn("inline-flex items-center", compact ? "gap-2.5" : large ? "gap-3.5 sm:gap-4" : "gap-3", className)}>
      <Shield
        className={cn(
          "shrink-0",
          compact ? "h-10" : large ? "h-[3.25rem] w-auto sm:h-[3.75rem] lg:h-[4.125rem]" : "h-11 sm:h-12",
          brand,
        )}
      />
      <span
        className={cn(
          "flex flex-col font-display font-normal uppercase",
          compact
            ? "text-[0.625rem] leading-[0.92] tracking-[0.05em]"
            : large
              ? "text-[1.0625rem] leading-[0.88] tracking-[0.06em] sm:text-[1.1875rem] lg:text-[1.3125rem]"
              : "text-[0.8125rem] leading-[0.9] tracking-[0.06em] sm:text-[0.9375rem]",
          brand,
        )}
      >
        {WORDMARK.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
    </span>
  );
}