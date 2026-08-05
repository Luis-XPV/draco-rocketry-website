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
 *
 * `min-h-[100svh]` is not cosmetic — it's required for correctness. The hero
 * still occupies real document space equal to its own height even after it
 * unpins (`position: sticky` doesn't remove an element from flow). If this
 * section's own content is shorter than one viewport, whatever comes AFTER
 * it starts before the hero's reserved space actually ends, so the two
 * overlap — and because the (sticky, therefore positioned) hero always
 * paints above later non-positioned siblings regardless of DOM order, the
 * hero's photo visually covers that next section's content. `flex
 * items-center` centers short content in the guaranteed space instead of
 * leaving it pinned to the top with dead air below. See Lesson 16 in
 * docs/DESIGN-RULES-AND-LESSONS.md.
 */
export const heroScrollCoverContentClassName =
  "relative z-10 -mt-[100vh] min-h-[100svh] motion-reduce:min-h-0 flex flex-col justify-center bg-black motion-reduce:mt-0";
