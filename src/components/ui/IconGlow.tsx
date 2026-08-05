/**
 * Soft halo glow for circular icon buttons (social links, nav toggle) — the
 * same neon-edge concept as Button.tsx's `NeonEdges`, adapted to a round
 * shape since a straight hairline doesn't read the same way on a circle.
 * Same restrained white → violet (`brand-400`) accent, same fade-in-on-hover
 * mechanic, same free ride on the site-wide `prefers-reduced-motion` rule in
 * globals.css. Purely decorative: aria-hidden, pointer-events-none, never
 * affects the hit target or layout (it sits outside the circle via
 * `-inset-1`, blurred, so it never covers the icon itself).
 *
 * Expects an ancestor with a *named* `group/icon` class (not the bare
 * Tailwind `group`) so it never reacts to an unrelated ancestor `.group`
 * elsewhere on the page.
 */
export function IconGlow() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-br from-white/40 via-brand-400/50 to-transparent opacity-0 blur-[6px] transition-opacity duration-500 ease-in-out group-hover/icon:opacity-70"
    />
  );
}
