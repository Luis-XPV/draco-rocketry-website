"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { X } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { site, mailto } from "@/data/site";
import { socialLinks, tiktokUrl } from "@/data/social-links";
import { TikTokIcon } from "@/components/SocialLinks";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Full-screen mobile navigation takeover.
 *
 * Rendered as a SIBLING of <header>, never a child: the header carries
 * `backdrop-blur-xl` once scrolled, and `backdrop-filter` creates both a
 * stacking context and a containing block — an overlay nested inside it would
 * be trapped at the header's z-50 and rendered through its blur. See Lesson 7
 * in docs/DESIGN-RULES-AND-LESSONS.md.
 *
 * z-[70] sits above the navbar (z-50) and the rocket gallery lightbox
 * (z-[60]), but below the skip link (z-[100]).
 *
 * Motion contract (see the variants below):
 *   open  — surface wipes down via clip-path (560ms), content cascades in on a
 *           stagger that STARTS at 60% of the wipe so the two phases overlap.
 *   close — content fades as ONE block (140ms), then the surface wipes back
 *           up. Deliberately not the reverse of the open: a reverse-staggered
 *           exit makes the user wait on an interface they already dismissed.
 *
 * Reduced motion is handled in JS, not CSS. The global
 * `prefers-reduced-motion` block in globals.css only neuters CSS
 * animations/transitions — Framer Motion writes inline styles frame by frame
 * and ignores it entirely.
 */

const EASE_SURFACE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_CONTENT: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];

function buildVariants(reduce: boolean) {
  if (reduce) {
    const instant: Variants = {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.1 } },
      exit: { opacity: 0, transition: { duration: 0.08 } },
    };
    return {
      surface: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.12 } },
        exit: { opacity: 0, transition: { duration: 0.1 } },
      } satisfies Variants,
      item: instant,
      fade: instant,
      closeBtn: instant,
    };
  }

  return {
    // Animating clip-path (not height/scale/translate) keeps this on the
    // compositor: the content is already laid out at its final position and is
    // merely revealed, so there is no per-frame reflow and no text distortion.
    surface: {
      hidden: { clipPath: "inset(0 0 100% 0)" },
      visible: {
        clipPath: "inset(0 0 0% 0)",
        transition: {
          clipPath: { duration: 0.56, ease: EASE_SURFACE },
          staggerChildren: 0.055,
          delayChildren: 0.18,
        },
      },
      exit: {
        clipPath: "inset(0 0 100% 0)",
        transition: {
          clipPath: { duration: 0.38, ease: EASE_SURFACE, delay: 0.14 },
        },
      },
    } satisfies Variants,
    item: {
      hidden: { opacity: 0, y: 24 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_CONTENT } },
      exit: { opacity: 0, transition: { duration: 0.14, ease: "linear" } },
    } satisfies Variants,
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.4, ease: EASE_CONTENT } },
      exit: { opacity: 0, transition: { duration: 0.14, ease: "linear" } },
    } satisfies Variants,
    closeBtn: {
      hidden: { opacity: 0, rotate: -90 },
      visible: { opacity: 1, rotate: 0, transition: { duration: 0.3, ease: EASE_CONTENT } },
      exit: { opacity: 0, transition: { duration: 0.12 } },
    } satisfies Variants,
  };
}

/** Full-bleed hairline — spans edge to edge while content stays inset. */
function Rule() {
  return <div aria-hidden className="h-px w-full shrink-0 bg-white/10" />;
}

export function MobileMenu({
  onClose,
  isActive,
}: {
  /** Closes the menu AND returns focus to the trigger. */
  onClose: () => void;
  isActive: (href: string) => boolean;
}) {
  const reduce = usePrefersReducedMotion();
  const { surface, item, fade, closeBtn } = buildVariants(reduce);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape closes. Focus starts on the close button so keyboard users land
  // inside the dialog rather than behind it.
  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      variants={surface}
      initial="hidden"
      animate="visible"
      exit="exit"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[70] flex h-[100svh] flex-col overflow-y-auto overscroll-contain bg-ink-950 xl:hidden"
    >
      {/* Top bar — same height and gutters as the real navbar, so the X lands
          on the exact pixel the hamburger occupied and reads as a morph. */}
      <div className="container-page flex h-16 shrink-0 items-center justify-between">
        <motion.span variants={fade} className="label">
          Menu
        </motion.span>
        <motion.button
          ref={closeRef}
          variants={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="-mr-3 flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-platinum"
        >
          <X className="h-6 w-6" strokeWidth={1.5} />
        </motion.button>
      </div>

      {/* Primary navigation — flex-1 so the lower zones sit at the bottom on
          tall screens, matching the reference's deliberate dead space. */}
      <nav aria-label="Primary" className="container-page flex-1 py-2">
        <ul className="flex flex-col">
          {navLinks.map((link) => (
            <motion.li key={link.href} variants={item}>
              <Link
                href={link.href}
                onClick={onClose}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 py-2 display-xl text-[28px] transition-colors sm:text-[34px]",
                  isActive(link.href)
                    ? "text-white"
                    : "text-platinum/70 hover:text-white",
                )}
              >
                {isActive(link.href) && (
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-brand-400" />
                )}
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>

      <Rule />

      {/* Contact + social share one zone, as in the reference. */}
      <div className="container-page shrink-0 py-9">
        <motion.div variants={item}>
          <span className="label">/ Contact</span>
          <a
            href={mailto}
            className="mt-3.5 block w-fit text-lg text-white underline decoration-white/25 underline-offset-8 transition-colors hover:decoration-white/60 sm:text-xl"
          >
            {site.email}
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-9">
          <span className="label">/ Follow</span>
          {/* Bare glyphs — the footer's bordered circles would read as chips
              here and fight the editorial layout. SocialLinks is untouched. */}
          <div className="-mx-3 mt-2 flex items-center gap-1">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-11 w-11 items-center justify-center text-steel transition-colors hover:text-white"
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </a>
            ))}
            <a
              href={tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-11 w-11 items-center justify-center text-steel transition-colors hover:text-white"
            >
              <TikTokIcon className="h-[19px] w-[19px]" />
            </a>
          </div>
        </motion.div>
      </div>

      <Rule />

      <motion.div variants={fade} className="container-page shrink-0 py-7">
        <p className="text-xs text-steel">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p className="mt-2 font-mono text-[10px] tracking-[0.24em] text-brand-300/80">
          {site.tagline.toUpperCase()}
        </p>
      </motion.div>
    </motion.div>
  );
}
