"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

/**
 * Per-navigation enter transition. Unlike `layout.tsx`, `template.tsx`
 * re-mounts on every route change, so this fades each page in on arrival —
 * replacing the hard cut between pages with a short cinematic cross-fade.
 *
 * Opacity-only by design: several routes rely on `position: sticky`
 * (the Home GSAP pin in `CentralStage`, the Launch Vehicle sticky image) and
 * `position: fixed` (the Navbar). A `transform` on an ancestor establishes a
 * containing block that breaks those pins — a fade never does.
 *
 * Reduced-motion users get the same markup with a zero-duration transition,
 * so there is no motion and no hydration mismatch (initial opacity is 0 on
 * both server and client; only the transition duration differs).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = usePrefersReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
