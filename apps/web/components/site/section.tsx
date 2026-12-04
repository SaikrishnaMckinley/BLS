import { cn, Eyebrow, Heading, Lede } from "@blsa/ui";
import type { ReactNode } from "react";

const tones = {
  ivory: "bg-ivory text-ink",
  white: "bg-white text-ink",
  parchment: "bg-parchment text-ink",
  lavender: "bg-lavender text-ink",
  purple: "bg-purple-deep text-ivory",
} as const;

type SectionProps = {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
  spacing?: "default" | "tight" | "none";
};

export function Section({ id, tone = "ivory", className, children, labelledBy, spacing = "default" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative",
        tones[tone],
        spacing === "default" && "py-20 sm:py-28 lg:py-36",
        spacing === "tight" && "py-14 sm:py-20",
        className,
      )}
    >
      {children}
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
  align?: "left" | "center" | "split";
  tone?: "light" | "dark";
  size?: "xl" | "lg" | "md";
  action?: ReactNode;
  className?: string;
};

/** The recurring eyebrow / headline / lede pattern. `split` puts the lede in a second column on wide screens. */
export function SectionHeader({ eyebrow, title, lede, id, align = "left", tone = "light", size = "lg", action, className }: SectionHeaderProps) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        align === "center" && "mx-auto max-w-3xl text-center",
        align === "split" && "grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12",
        className,
      )}
    >
      <div className={cn(align === "split" && "lg:col-span-7")}>
        <Eyebrow tone={dark ? "ivory" : "gold"} rule={align !== "center"} className={cn(align === "center" && "justify-center")}>
          {eyebrow}
        </Eyebrow>
        <Heading id={id} size={size} className={cn("mt-5", dark ? "text-ivory" : "text-purple-deep")}>
          {title}
        </Heading>
      </div>
      {(lede || action) && (
        <div className={cn(align === "split" ? "lg:col-span-5 lg:pb-2" : "mt-6", align === "center" && "mx-auto")}>
          {lede && <Lede className={cn(dark && "text-ivory/75", align === "center" && "mx-auto max-w-2xl")}>{lede}</Lede>}
          {action && <div className={cn(lede && "mt-8")}>{action}</div>}
        </div>
      )}
    </div>
  );
}
