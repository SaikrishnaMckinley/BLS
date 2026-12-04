import { site } from "@blsa/config";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { default: "Admin", template: `%s · ${site.shortName} Admin` },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-svh bg-parchment text-ink">{children}</div>;
}