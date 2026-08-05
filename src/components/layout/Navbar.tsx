"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { navLinks, navCtas } from "@/data/navigation";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { IconGlow } from "@/components/ui/IconGlow";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The trigger and overlay are `xl:hidden`. If the viewport grows past that
  // breakpoint while the menu is open (rotation, desktop resize), the overlay
  // is hidden by CSS but `open` would stay true — stranding the body scroll
  // lock and leaving the page unscrollable.
  //
  // Both `resize` and the media query are listened to defensively. NOTE: this
  // path is unverified — the harness browser's viewport override changes
  // window metrics without dispatching either event (confirmed: width went
  // 1440→375 with resize and MQ-change counters both at 0), so it can only be
  // exercised by a real browser resize or device rotation.
  useEffect(() => {
    if (!open) return;
    const mql = window.matchMedia("(min-width: 1280px)");
    const check = () => {
      if (mql.matches) setOpen(false);
    };
    check();
    mql.addEventListener("change", check);
    window.addEventListener("resize", check);
    return () => {
      mql.removeEventListener("change", check);
      window.removeEventListener("resize", check);
    };
  }, [open]);

  /** Explicit dismissal (X or Escape) — returns focus to the trigger. */
  const closeMenu = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/10 bg-ink-950/85 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-black/60 to-transparent",
        )}
      >
        <nav className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label={`${site.name} home`}
          >
            <span className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-white/15 lg:h-10 lg:w-10">
              <Image
                src={site.logo}
                alt=""
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="display-xl text-base font-normal tracking-[0.16em] text-white lg:text-lg">
                DRACO
              </span>
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.3em] text-steel">
                Rocketry Team
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 xl:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "relative flex items-center gap-1.5 font-display text-[11px] font-medium uppercase tracking-[0.08em] transition-colors duration-200",
                    isActive(link.href)
                      ? "text-white"
                      : "text-steel hover:text-white",
                  )}
                >
                  {isActive(link.href) && (
                    <span className="h-1 w-1 bg-brand-400" aria-hidden />
                  )}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2 xl:flex">
            <Button href={navCtas.sponsor.href} variant="outline" size="sm">
              {navCtas.sponsor.label}
            </Button>
            <Button href={navCtas.join.href} variant="primary" size="sm">
              {navCtas.join.label}
            </Button>
          </div>

          {/* Mobile toggle — opens only; the overlay owns its own close button. */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-haspopup="dialog"
            className="group/icon relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.1] xl:hidden"
          >
            <IconGlow />
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </header>

      {/* Full-screen mobile takeover. Sibling of <header>, not a child — see
          the comment block in MobileMenu.tsx. */}
      <AnimatePresence>
        {open && <MobileMenu onClose={closeMenu} isActive={isActive} />}
      </AnimatePresence>
    </>
  );
}
