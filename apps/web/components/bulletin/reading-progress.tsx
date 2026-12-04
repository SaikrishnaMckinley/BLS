"use client";

import { cn } from "@blsa/ui";
import { useEffect, useState } from "react";

type ReadingProgressProps = {
  targetId?: string;
  className?: string;
};

/** Thin reading progress bar, fixed beneath the site header. */
export function ReadingProgress({ targetId = "article-reader", className }: ReadingProgressProps) {
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const start = window.scrollY + rect.top;
      const end = start + el.offsetHeight - window.innerHeight;
      const denom = Math.max(end - start, 1);
      const pct = Math.min(100, Math.max(0, ((window.scrollY - start) / denom) * 100));
      setProgress(pct);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading progress"
      data-no-print
      className={cn(
        "pointer-events-none sticky top-[4.25rem] z-40 h-0.5 w-full bg-line/60 lg:top-20",
        className,
      )}
    >
      <span
        className="block h-full origin-left bg-gradient-to-r from-gold via-gold-light to-gold"
        style={{
          transform: `scaleX(${progress / 100})`,
          transition: reducedMotion ? "none" : "transform 0.12s ease-out",
        }}
      />
    </div>
  );
}