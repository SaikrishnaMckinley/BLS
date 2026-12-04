"use client";

import { giveCta, primaryNav, type NavItem } from "@blsa/config";
import { Button, cn, Logo } from "@blsa/ui";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { Accordion, Dialog, NavigationMenu, VisuallyHidden } from "radix-ui";
import { useEffect, useState } from "react";

import { NavLink } from "./nav-link";

const sectionIntros: Record<string, string> = {
  BLS: "America’s first public school, founded April 23, 1635 — and still asking what comes next.",
  BLSA: "Alumni, families, faculty, and friends, united in support of Latin School since 1844.",
  Giving: "Philanthropy that reaches every student, every day.",
  "Upcoming Events": "Reunions, receptions, and gatherings across classes and cities.",
};

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export function SiteHeader() {
  const scrolled = useScrolled();

  return (
    <header
      data-site-header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500 ease-editorial",
        scrolled ? "border-line bg-ivory/92 shadow-[0_10px_30px_-24px_rgb(33_22_75/0.45)] backdrop-blur-md" : "border-transparent bg-ivory",
      )}
    >
      <div className={cn("container-page flex items-center justify-between gap-6 transition-[height] duration-500 ease-editorial", scrolled ? "h-[4.25rem]" : "h-20 lg:h-24")}>
        <Link href="/" className="shrink-0 rounded-sm" aria-label="Boston Latin School — home">
          <Logo size={scrolled ? "default" : "large"} />
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-2">
          <Button asChild variant="primary" size="md" className="hidden sm:inline-flex">
            <Link href={giveCta.href}>{giveCta.label}</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function DesktopNav() {
  return (
    <NavigationMenu.Root aria-label="Primary" className="relative hidden lg:block" delayDuration={80}>
      <NavigationMenu.List className="flex items-center gap-1">
        {primaryNav.map((item) =>
          item.children?.length ? (
            <NavigationMenu.Item key={item.label}>
              <NavigationMenu.Trigger className="group flex h-11 items-center gap-1.5 rounded-sm px-4 font-caps text-[0.8125rem] font-medium tracking-[0.14em] text-ink uppercase transition-colors hover:text-purple data-[state=open]:text-purple">
                {item.label}
                <svg aria-hidden viewBox="0 0 10 6" className="size-2.5 transition-transform duration-300 group-data-[state=open]:rotate-180">
                  <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="w-[min(92vw,52rem)]">
                <MegaPanel item={item} />
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ) : (
            <NavigationMenu.Item key={item.label}>
              <NavigationMenu.Link asChild>
                <NavLink
                  href={item.href}
                  className="flex h-11 items-center rounded-sm px-4 font-caps text-[0.8125rem] font-medium tracking-[0.14em] text-ink uppercase transition-colors hover:text-purple data-active:text-purple"
                >
                  {item.label}
                </NavLink>
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          ),
        )}
      </NavigationMenu.List>

      <div className="absolute top-full right-0 flex justify-center pt-3">
        <NavigationMenu.Viewport className="relative h-(--radix-navigation-menu-viewport-height) w-(--radix-navigation-menu-viewport-width) origin-top overflow-hidden rounded-md border border-line bg-white shadow-lift transition-[width,height] duration-300 ease-editorial data-[state=closed]:opacity-0 data-[state=open]:opacity-100" />
      </div>
    </NavigationMenu.Root>
  );
}

function MegaPanel({ item }: { item: NavItem }) {
  return (
    <div className="grid grid-cols-[minmax(0,15rem)_1fr]">
      <div className="flex flex-col justify-between bg-purple-deep p-7 text-ivory">
        <div>
          <p className="eyebrow text-gold">{item.label}</p>
          <p className="mt-4 font-display text-[1.375rem] leading-snug">{sectionIntros[item.label]}</p>
        </div>
        <NavigationMenu.Link asChild>
          <Link href={item.href} className="group mt-8 inline-flex items-center gap-2 font-caps text-xs tracking-[0.16em] text-gold uppercase">
            <span className="link-underline">Overview</span>
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </NavigationMenu.Link>
      </div>
      <ul className="grid grid-cols-2 gap-1 p-4">
        {item.children?.map((child) => {
          const external = child.href.startsWith("http");
          return (
            <li key={child.href}>
              <NavigationMenu.Link asChild>
                <Link
                  href={child.href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group block rounded-sm p-3.5 transition-colors hover:bg-lavender focus-visible:bg-lavender"
                >
                  <span className="flex items-center gap-1.5 font-display text-lg text-purple-deep">
                    {child.label}
                    {external && <ArrowUpRight aria-label="(opens bls.org)" className="size-3.5 text-stone" />}
                  </span>
                  {child.description && <span className="mt-1 block text-[0.8125rem] leading-snug text-stone-strong">{child.description}</span>}
                </Link>
              </NavigationMenu.Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu className="size-5!" />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="sheet-overlay fixed inset-0 z-50 bg-purple-deep/40 backdrop-blur-sm" />
        <Dialog.Content className="sheet-content fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-ivory shadow-lift outline-none">
          <VisuallyHidden.Root>
            <Dialog.Title>Site menu</Dialog.Title>
            <Dialog.Description>Navigate the Boston Latin School Association website.</Dialog.Description>
          </VisuallyHidden.Root>
          <div className="flex h-20 items-center justify-between border-b border-line px-5">
            <Link href="/" onClick={close} aria-label="Home">
              <Logo compact />
            </Link>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X className="size-5!" />
              </Button>
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
            <Accordion.Root type="single" collapsible>
              {primaryNav.map((item) =>
                item.children?.length ? (
                  <Accordion.Item key={item.label} value={item.label} className="border-b border-line">
                    <Accordion.Header>
                      <Accordion.Trigger className="group flex w-full items-center justify-between py-5 font-display text-2xl text-purple-deep">
                        {item.label}
                        <span aria-hidden className="relative size-4">
                          <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
                          <span className="absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-300 group-data-[state=open]:scale-y-0" />
                        </span>
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="accordion-content overflow-hidden">
                      <ul className="pb-5">
                        <li>
                          <Link href={item.href} onClick={close} className="block py-2.5 font-caps text-xs tracking-[0.16em] text-gold-deep uppercase">
                            {item.label} overview
                          </Link>
                        </li>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={close} className="block py-2.5 text-[0.9375rem] text-ink">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </Accordion.Content>
                  </Accordion.Item>
                ) : (
                  <Link key={item.label} href={item.href} onClick={close} className="block border-b border-line py-5 font-display text-2xl text-purple-deep">
                    {item.label}
                  </Link>
                ),
              )}
            </Accordion.Root>
          </nav>

          <div className="border-t border-line p-5">
            <Button asChild variant="primary" size="lg" className="w-full">
              <Link href={giveCta.href} onClick={close}>
                {giveCta.label}
              </Link>
            </Button>
            <p className="mt-4 text-center text-xs text-stone-strong">300 Fenway, Suite A375 · Boston, MA 02115 · (617) 424-1635</p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
