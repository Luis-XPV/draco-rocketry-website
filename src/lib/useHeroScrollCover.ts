"use client";

import * as React from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

/**
 * Wires the "content rises and covers the pinned hero" scroll effect shared by
 * `PageHero`, `RocketHero`, and Recovery's custom hero. Lives in one place
 * because three hand-maintained copies had already drifted apart.
 *
 * Expected DOM shape (see PageHero for the canonical markup):
 *
 *   <div ref={wrapper} className="relative">
 *     <section ref={section} className="sticky flex min-h-[100svh] items-end overflow-hidden">
 *       <div ref={photoLayer} className="absolute inset-0">…media…</div>
 *       <div ref={fade} className="absolute inset-0">…ramp + black tail…</div>
 *       <div ref={content} className="relative z-10">…copy…</div>
 *     </section>
 *     <div aria-hidden className="h-[100vh] motion-reduce:hidden" />
 *   </div>
 *
 * …and the section immediately after the wrapper carries
 * `heroScrollCoverContentClassName`.
 *
 * Motion contract:
 *  - The covering content rises at native scroll speed (pure CSS: the negative
 *    top margin against the spacer).
 *  - `content` (the hero copy) and `fade` travel the same distance, so the copy
 *    scrolls away exactly as if the hero were never pinned and the gradient
 *    stays on the seam.
 *  - `photoLayer` travels half that, a slow parallax drift.
 *
 * Tall heroes: a hero whose copy needs more than one screen (Join Us) keeps its
 * natural height and is pinned by a NEGATIVE `top` equal to its overflow, so it
 * scrolls normally until its bottom meets the viewport bottom and pins there.
 * That keeps the copy clear of the navbar at rest AND fully readable once
 * pinned. `top` is measured, not hardcoded, and recomputed on every refresh.
 */
export function useHeroScrollCover(enabled = true) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const sectionRef = React.useRef<HTMLElement>(null);
  const photoLayerRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const fadeRef = React.useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  React.useLayoutEffect(() => {
    if (!enabled || reduceMotion) return;
    const wrapper = wrapperRef.current;
    const section = sectionRef.current;
    if (!wrapper || !section) return;

    // How far the hero scrolls before pinning: 0 for a normal one-screen hero,
    // the overflow amount for a hero taller than the viewport.
    const pinOffset = () => Math.max(0, section.offsetHeight - window.innerHeight);
    // Scroll position where the wrapper's reserved room runs out.
    const coverEnd = () => wrapper.offsetHeight - window.innerHeight;
    // Distance the covering content travels while the hero is pinned.
    const travel = () => Math.max(0, coverEnd() - pinOffset());

    const applyPin = () => {
      section.style.top = `${-pinOffset()}px`;
    };
    applyPin();
    ScrollTrigger.addEventListener("refreshInit", applyPin);

    const ctx = gsap.context(() => {
      const scrollTrigger = {
        trigger: wrapper,
        start: () => pinOffset(),
        end: () => coverEnd(),
        scrub: true,
        invalidateOnRefresh: true,
      };

      const riseWithContent = [contentRef.current, fadeRef.current].filter(Boolean);
      if (riseWithContent.length) {
        gsap.to(riseWithContent, { y: () => -travel(), ease: "none", scrollTrigger });
      }
      if (photoLayerRef.current) {
        gsap.to(photoLayerRef.current, {
          y: () => -travel() / 2,
          ease: "none",
          scrollTrigger,
        });
      }
    }, wrapper);

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", applyPin);
      ctx.revert();
      section.style.top = "";
    };
  }, [enabled, reduceMotion]);

  return { wrapperRef, sectionRef, photoLayerRef, contentRef, fadeRef, reduceMotion };
}
