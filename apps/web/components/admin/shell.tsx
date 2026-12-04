import { Logo } from "@blsa/ui";
import Link from "next/link";
import type { ReactNode } from "react";

import { logoutAdmin } from "@/lib/actions/admin-auth";
import type { AdminSession } from "@/lib/admin/session";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/registrations", label: "Registrations" },
  { href: "/admin/stories", label: "Stories" },
  { href: "/admin/bulletin", label: "Bulletin" },
  { href: "/admin/giving", label: "Giving" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/settings", label: "Settings" },
] as const;

export function AdminShell({ session, children }: { session: AdminSession; children: ReactNode }) {
  return (
    <div className="mx-auto grid min-h-[calc(100svh-3rem)] max-w-7xl gap-0 lg:grid-cols-[15rem_1fr]">
      <aside className="border-b border-line bg-purple-deep text-ivory lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between px-5 py-5 lg:block">
          <Link href="/admin" className="inline-flex items-center gap-3">
            <Logo tone="ivory" compact />
          </Link>
          <form action={logoutAdmin} className="lg:mt-8">
            <button type="submit" className="font-caps text-[0.6875rem] tracking-[0.14em] text-ivory/70 uppercase hover:text-gold">
              Sign out
            </button>
          </form>
        </div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-4 lg:flex-col lg:px-3 lg:pb-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-sm px-3 py-2.5 font-caps text-[0.75rem] tracking-[0.12em] text-ivory/80 uppercase transition-colors hover:bg-white/10 hover:text-ivory"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="hidden px-5 pb-6 text-xs text-ivory/50 lg:block">
          Signed in as <span className="text-ivory/80">{session.name}</span>
        </p>
      </aside>
      <div className="px-5 py-8 sm:px-8 lg:px-10">{children}</div>
    </div>
  );
}

export function AdminPageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
      <div>
        <p className="eyebrow text-gold-deep">BLSA Admin</p>
        <h1 className="mt-2 font-display text-display-sm text-purple-deep">{title}</h1>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {children}
        <Link href="/" className="font-caps text-xs tracking-[0.14em] text-purple uppercase hover:text-gold-deep">
          View public site →
        </Link>
      </div>
    </header>
  );
}
