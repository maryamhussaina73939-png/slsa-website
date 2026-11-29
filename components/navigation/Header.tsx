"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { eventCategories } from "@/data/events";
import { navItems, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Child = { label: string; href: string };
type Item = { label: string; href: string; children?: readonly Child[] };

const items: Item[] = navItems.map((n) =>
  n.label === "Events & Projects"
    ? {
        ...n,
        children: eventCategories.map((c) => ({ label: c.short, href: `/events?category=${c.slug}` })),
      }
    : ({ ...n } as Item),
);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // State is keyed to the current path so menus close automatically on navigation.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const [dropFor, setDropFor] = useState<{ path: string; label: string } | null>(null);
  const open = openFor === pathname;
  const dropdown = dropFor?.path === pathname ? dropFor.label : null;
  const setOpen = (v: boolean | ((p: boolean) => boolean)) => setOpenFor((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null));
  const setDropdown = (label: string | null) => setDropFor(label ? { path: pathname, label } : null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll + Esc + focus management while drawer is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFor(null);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && drawerRef.current) {
        const f = drawerRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    drawerRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => {
    const base = href.split("#")[0].split("?")[0];
    return base === "/" ? pathname === "/" : pathname.startsWith(base);
  };

  const openDrop = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdown(label);
  };
  const closeDrop = () => {
    closeTimer.current = setTimeout(() => setDropdown(null), 140);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only-focusable fixed left-4 top-4 z-[90] rounded-full bg-gold px-5 py-3 text-sm font-bold text-burgundy"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-gold/20 bg-burgundy/92 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.6)] backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div
          className={cn(
            "container-x flex items-center justify-between gap-6 transition-all duration-500",
            scrolled ? "h-[4.25rem]" : "h-[5.25rem]",
          )}
        >
          <Link href="/" className="group flex items-center gap-3.5" aria-label={`${siteConfig.shortName} — home`}>
            <Logo size={scrolled ? 46 : 54} priority className="transition-all duration-500 group-hover:rotate-[4deg]" />
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-lg font-semibold tracking-wide text-ivory">{siteConfig.shortName}</span>
              <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold">
                {siteConfig.universityShort} · Sri Lankan Students Asssociation 
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {items.map((it) => {
              const active = isActive(it.href);
              const hasKids = !!it.children;
              return (
                <div
                  key={it.label}
                  className="relative"
                  onMouseEnter={() => hasKids && openDrop(it.label)}
                  onMouseLeave={() => hasKids && closeDrop()}
                  onFocus={() => hasKids && openDrop(it.label)}
                  onBlur={(e) => {
                    if (hasKids && !e.currentTarget.contains(e.relatedTarget)) closeDrop();
                  }}
                >
                  <Link
                    href={it.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.1em] transition-colors xl:px-3.5 xl:text-[0.78rem] xl:tracking-[0.14em]",
                      active ? "text-gold" : "text-ivory/90 hover:text-gold-soft",
                    )}
                  >
                    {it.label}
                    {hasKids && <ChevronDown className={cn("size-3.5 transition-transform", dropdown === it.label && "rotate-180")} />}
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-2.5 -bottom-0.5 xl:inset-x-3.5 h-0.5 rounded-full bg-gold"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </Link>
                  <AnimatePresence>
                    {hasKids && dropdown === it.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full w-64 pt-3"
                      >
                        <ul className="overflow-hidden rounded-2xl border border-gold/25 bg-burgundy/98 p-2 shadow-lift backdrop-blur-xl">
                          {it.children!.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-ivory/90 transition hover:bg-maroon hover:text-gold-soft"
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact?subject=membership" className="btn btn-gold hidden !min-h-11 !px-5 whitespace-nowrap md:inline-flex">
              Join SLSA
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="grid size-12 place-items-center rounded-full border border-gold/40 text-ivory transition hover:bg-gold hover:text-burgundy lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              data-lenis-prevent
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="drawer"
              id="mobile-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              data-lenis-prevent
              aria-label="Site navigation"
              className="bg-brand-deep fixed inset-y-0 right-0 z-[56] flex w-[min(24rem,92vw)] flex-col overflow-y-auto px-7 pb-8 pt-6 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo size={48} />
                <button
                  type="button"
                  className="grid size-11 place-items-center rounded-full border border-gold/40 text-ivory"
                  aria-label="Close menu"
                  onClick={() => {
                    setOpen(false);
                    toggleRef.current?.focus();
                  }}
                >
                  <X className="size-5" />
                </button>
              </div>
              <nav aria-label="Mobile">
                <ul className="space-y-1">
                  {items.map((it, i) => (
                    <motion.li
                      key={it.label}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.05, duration: 0.45 }}
                    >
                      <Link
                        href={it.href}
                        aria-current={isActive(it.href) ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-gold/15 py-4 font-display text-2xl font-semibold",
                          isActive(it.href) ? "text-gold" : "text-ivory",
                        )}
                      >
                        {it.label}
                        {isActive(it.href) && <span className="size-2 rounded-full bg-gold" />}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <Link href="/contact?subject=membership" className="btn btn-gold mt-8">
                Join SLSA
              </Link>
              <p className="mt-auto pt-10 text-center text-[0.65rem] font-bold uppercase tracking-[0.24em] text-gold/80">
                {siteConfig.slogan}
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
