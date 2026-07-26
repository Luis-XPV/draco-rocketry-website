/**
 * Shared with PageHero's `scrollCover` prop. Kept in a plain (non "use
 * client") module so Server Component pages can safely import the constant
 * — a plain value import from a "use client" file isn't reliably resolved
 * across that boundary.
 *
 * Apply to the section immediately after a `scrollCover` hero. The negative
 * top margin exactly cancels the hero's extra reserved scroll room, so the
 * section rises from just below the fold to fully covering the pinned hero
 * over that same one-viewport-height scroll range — and collapses to a
 * normal (non-overlapping) section under reduced motion.
 *
 * This carries NO gradient. The seam's fade lives inside the hero instead
 * (see PageHero's `bottomFade` + `scrollCover`), layered under the hero text
 * so it only ever darkens the photo. Putting it here darkened the hero text
 * too, because this section's `z-10` paints it above everything in the hero.
 */
export const heroScrollCoverContentClassName =
  "relative z-10 -mt-[100vh] bg-black motion-reduce:mt-0";
