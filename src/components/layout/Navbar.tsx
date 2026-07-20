"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, navCtas } from "@/data/navigation";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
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
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} home`}>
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
                  isActive(link.href) ? "text-white" : "text-steel hover:text-white",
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

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.1] xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden"
          >
            <div className="container-page border-t border-white/10 bg-ink-950/95 pb-8 pt-4 backdrop-blur-xl">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-2 border-b border-white/5 px-1 py-4 font-display text-sm font-medium uppercase tracking-[0.08em] transition-colors",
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
              <div className="mt-5 flex flex-col gap-3">
                <Button href={navCtas.sponsor.href} variant="outline" size="md">
                  {navCtas.sponsor.label}
                </Button>
                <Button href={navCtas.join.href} variant="primary" size="md">
                  {navCtas.join.label}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
