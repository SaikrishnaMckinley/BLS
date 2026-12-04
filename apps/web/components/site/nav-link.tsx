"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ComponentProps } from "react";

type NavLinkProps = ComponentProps<typeof Link> & { href: string; match?: "exact" | "prefix" };

function ActiveLink({ href, match = "prefix", ...props }: NavLinkProps) {
  const pathname = usePathname();
  const base = href.split("#")[0]!;
  const active = match === "exact" ? pathname === base : pathname === base || pathname.startsWith(`${base}/`);
  return <Link href={href} aria-current={active ? "page" : undefined} data-active={active || undefined} {...props} />;
}

/** Link that reflects the current route; the static shell renders it without active state. */
export function NavLink(props: NavLinkProps) {
  const { match: _match, ...linkProps } = props;
  return (
    <Suspense fallback={<Link {...linkProps} />}>
      <ActiveLink {...props} />
    </Suspense>
  );
}
