"use client";

import { m, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section";
  className?: string;
  children?: ReactNode;
};

/** Fades content up as it enters the viewport. Reduced-motion users get the final state immediately. */
export function Reveal({ delay = 0, y = 24, as = "div", className, children }: RevealProps) {
  const motionProps = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -12% 0px" },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
    className,
  };

  if (as === "li") return <m.li {...(motionProps as HTMLMotionProps<"li">)}>{children}</m.li>;
  if (as === "section") return <m.section {...(motionProps as HTMLMotionProps<"section">)}>{children}</m.section>;
  return <m.div {...(motionProps as HTMLMotionProps<"div">)}>{children}</m.div>;
}
