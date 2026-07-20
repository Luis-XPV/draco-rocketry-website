"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export interface SceneConditions {
  /** prefers-reduced-motion: reduce → render resolved states, no scrubbing. */
  reduce: boolean;
  /** ≥ 768px. */
  desktop: boolean;
  /** < 768px. */
  mobile: boolean;
}

export interface SceneCtx {
  root: HTMLElement;
  c: SceneConditions;
  /** Scoped querySelectorAll → array of elements. */
  q: (selector: string) => HTMLElement[];
  /** Scoped first match. */
  one: (selector: string) => HTMLElement | null;
}

/**
 * Wires a scroll scene's GSAP timeline with built-in responsive +
 * reduced-motion handling. The `build` callback runs inside a
 * `gsap.matchMedia()` so every animation/ScrollTrigger it creates is
 * automatically reverted on unmount or when the matched breakpoint changes.
 *
 * Attach the returned ref to the scene's outermost element.
 */
export function useScene(build: (ctx: SceneCtx) => void) {
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const mm = gsap.matchMedia(root);
    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
      },
      (self) => {
        const cond = ((self as gsap.Context).conditions ?? {}) as Record<string, boolean>;
        const c: SceneConditions = {
          reduce: !!cond.reduce,
          desktop: !!cond.desktop,
          mobile: !!cond.mobile,
        };
        const q = (s: string) =>
          gsap.utils.toArray<HTMLElement>(root.querySelectorAll(s));
        const one = (s: string) => root.querySelector<HTMLElement>(s);
        build({ root, c, q, one });
      },
    );

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
