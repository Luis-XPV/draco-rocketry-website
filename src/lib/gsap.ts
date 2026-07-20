"use client";

/**
 * Central GSAP entry point for the scroll-driven home page.
 * Registers ScrollTrigger exactly once, on the client only.
 *
 * Scenes import `{ gsap, ScrollTrigger }` from here and drive scrubbed
 * timelines via `gsap.matchMedia()` so that mobile + reduced-motion users
 * always get a graceful, non-pinned fallback.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// registerPlugin is idempotent, so a simple client-only guard is enough.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
