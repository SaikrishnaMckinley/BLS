"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

export function HeroReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ scale: 1.06 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
