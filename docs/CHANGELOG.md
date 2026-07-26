# CHANGELOG.md

Log of meaningful changes, newest first. One dated entry per work session or
deploy that changed something users or maintainers can notice.

## 2026-07-25 — Hero fixes: fade only on the photo, copy clear of the navbar

- **The seam fade no longer darkens the hero copy**, only the photo. It had
  been living on the rising content section, whose `z-10` paints it above
  everything in the hero. Moved inside the hero, layered under the copy (which
  carries its own `z-10`). Note `position: sticky` creates a stacking context,
  so an outside sibling can't be slotted between two hero layers — the
  gradient had to move in. Kept the solid-black tail so a frame of animation
  lag still can't crack the seam open.
- **Join Us's hero copy no longer rides up under the navbar** (laptop and
  mobile). Root cause was self-inflicted: adding `scrollCover` changed the
  hero from `min-h-[100svh]` to a fixed `h-[100svh]`, so its 888px block
  overflowed an 800px box *upward* instead of growing the hero. Fixes:
  - Heroes are `min-h` again and reserve scroll room via a spacer div, so the
    wrapper height derives from the hero's real height.
  - A hero taller than the viewport is pinned by a **negative `top`** equal to
    its overflow, so it scrolls until its bottom meets the viewport bottom and
    pins there — copy clear of the navbar at rest AND fully readable. (An
    attempt with `sticky bottom-0` failed: `bottom` sticky holds an element
    *before* you reach it, not after.)
  - Top padding trimmed `pt-36/sm:pt-44` → `pt-28/sm:pt-32`. It exists only
    for navbar clearance (~81px) and is invisible on short heroes, so the
    excess was pure overflow.
  - New `titleClassName` prop; Join Us steps the headline down one scale
    (632px → 524px of copy on desktop, 763px → 607px on mobile).
- **Sponsors on mobile**: same treatment, mobile breakpoint only — at 48px
  that headline wrapped to six lines on a 375px screen. Copy 705px → 550px,
  overflow 214px → 59px, now 47px of clearance under the navbar.
- Distances are now **measured** (`wrapper.offsetHeight - window.innerHeight`)
  rather than hardcoded `100vh`, so hero copy tracks the covering content
  exactly even where `svh` and `vh` disagree (mobile toolbars).
- Extracted the whole mechanism to `src/lib/useHeroScrollCover.ts`. It was
  hand-duplicated across `PageHero`, `RocketHero`, and `RecoveryHero` and had
  already drifted apart once.
- New `docs/DESIGN-RULES-AND-LESSONS.md` — design criteria plus every bug
  fixed after shipping and the rule that prevents recurrence (15 lessons).
  Linked from `AGENTS.md`'s doc map and work rules.
- Verified at 1280×800, 1280×713, 375×812, and 375×667 across About,
  Join Us, Sponsors, Koeia, and Recovery: motion ratios exact (copy/fade 1:1
  with content, photo 0.5:1), copy clears the navbar at rest on every page,
  and screenshots confirm the copy stays crisp while the photo fades.

## 2026-07-25 — Hero scroll-cover rolled out to every hero on the site

- After the About trial held up, enabled `scrollCover` (+ paired
  `heroScrollCoverContentClassName` on the immediately-following section) on
  every remaining `PageHero` page: Rockets, Divisions (index + the generic
  `/divisions/[slug]` template), Team, Sponsors, Join Us, Contact, and
  Launch Vehicle's custom page.
- Recovery's hero is fully custom (not `PageHero`) and needed real refs/GSAP,
  which a Server Component page can't hold — extracted it to a new client
  component, `src/app/divisions/recovery/RecoveryHero.tsx`, mirroring
  `PageHero`'s `scrollCover` mechanism exactly. The scroll cue now lives
  inside the rising content group instead of staying pinned, so it
  disappears with the rest of the hero text.
- Added the same treatment to `RocketHero.tsx` (all 6 individual rocket
  pages) — title/render/stats/scroll-cue rise together as one group at
  content speed, background photo drifts at half that speed. Since which
  section renders first after the hero on `/rockets/[slug]` varies by rocket
  (`isPlaceholder` branch, optional `longSummary`), the content class is
  applied to a wrapping `<div>` around the whole conditional block instead
  of a specific section — robust regardless of which child ends up first,
  including for rockets added later with incomplete data.
- Home's hero (`HeroScene.tsx`) is untouched — it has no background photo by
  design (Koeia is the visual centerpiece there) and was explicitly excluded
  per the user's decision to hold off until it has real video.
- Verified all 27 pages build clean and spot-checked every page's hero in
  the browser: wrapper height, negative-margin/pseudo-fade pairing, photo
  scale (still viewport-exact, e.g. 1271×713), and — where GSAP's listener
  cooperated with the test harness — the 1:1 (content/text) vs. 0.5:1
  (photo) transform ratio, matching About's verified numbers exactly.

## 2026-07-25 — Hero scroll-cover: fade no longer cracks on upward scroll

- Bug: scrolling back up to re-reveal the hero, the seam fade looked like it
  was "disconnecting" from the photo. Scrolling down was fine.
- Cause: a one-frame desync. The covering content rises on native scroll (can
  never lag) while the fade was moved by GSAP in JS (can). Lagging downward
  left the gradient *lower* than its mark, hidden beneath the content —
  invisible. Lagging upward left it *higher*, opening a thin band of
  un-faded photo between the gradient and the content. Hence the asymmetry.
- Fix: the gradient no longer moves via JS at all. It is now a `before:`
  pseudo-element on the rising content itself
  (`heroScrollCoverContentClassName`, `bottom-full h-[33vh]`), sitting
  directly above the content's top edge — so it is driven by the same native
  scroll as the content and is structurally incapable of desyncing. Removed
  the fade from the GSAP tween and its ref; `PageHero`'s own `bottomFade`
  div is now skipped when `scrollCover` is set so the gradient isn't doubled
  (the pseudo-element lands in exactly that spot at rest).
- Verified: gradient's bottom edge measured exactly equal to the content's
  top edge at every scroll position, in both directions. Stress-tested with
  the GSAP transforms maximally stale (photo at full travel while scroll was
  mid-range): the photo still extended 83px past the seam and the gradient
  stayed welded to it, so no gap can appear even in the worst-case desync.
  Confirmed non-`scrollCover` heroes keep their own fade (no regression).

## 2026-07-25 — Hero scroll-cover fixes: photo scale + travelling fade

- Fixed the hero photo rendering visibly larger/zoomed under `scrollCover`.
  Cause: the photo layer was sized `h-[calc(100%+50vh)]` (taller than the
  hero box) as insurance against a gap appearing while it drifted up, and
  `object-cover` scaled the image to that taller box. Reverted the layer to
  `absolute inset-0` — the photo now renders at exactly the same size as a
  non-`scrollCover` hero (verified identical: 1271.2×713.2 on both /about
  and /rockets). The extra height was never needed: at scroll progress p the
  covering content's top edge sits at (1-p)·100vh while the photo's bottom
  edge sits at (1-0.5p)·100vh, which is always lower — so no gap can appear.
- The `bottomFade` gradient now rises with the content instead of staying
  pinned to the hero's bottom edge, so the photo keeps fading into pure
  black at the seam for the whole transition rather than the gradient
  sitting still while the content slides over it. Implemented by animating
  the fade on the same `y: "-100vh"` tween as the hero text (content speed).
- Verified with Playwright at mid-transition: text -400px, fade -400px
  (exactly matching), photo -200px (exactly half); the fade's bottom edge
  lands precisely on the content's top edge (313px = 313px) and the photo
  still extends 200px past it, so the seam stays covered with no gap.

## 2026-07-25 — Hero scroll-cover parallax (About page, trial)

- New `scrollCover` opt-in prop on `PageHero.tsx`: pins the hero for one
  extra viewport height of scroll while the page's next section rises to
  cover it like a curtain. Content covers at native scroll speed; the hero
  photo drifts upward at half that speed (a slow parallax instead of
  staying fully static); the hero text moves at the same speed as the
  content (so it scrolls away normally, just from inside the pinned box).
- Mechanism: the hero renders inside a `relative h-[calc(100svh+100vh)]`
  wrapper with a `sticky top-0 h-[100svh]` inner section (CSS-only pin, same
  approach as `CentralStage`'s `.cs-stage`, not GSAP's `pin: true`). The
  photo layer is rendered taller than its box
  (`h-[calc(100%+50vh)]`) so translating it up never reveals a gap. GSAP
  ScrollTrigger (`start: "top top", end: "bottom bottom", scrub: true`)
  drives `y: "-100vh"` on the text and `y: "-50vh"` on the photo layer.
- New `heroScrollCoverContentClassName` constant
  (`src/lib/heroScrollCover.ts`) — apply to the section immediately after a
  `scrollCover` hero (`-mt-[100vh] bg-black relative z-10`, cancelling the
  hero's extra reserved scroll room exactly so the section rises from just
  below the fold to fully covering the hero). Kept in a plain non-"use
  client" module: a bug surfaced where importing a value export from a "use
  client" file into a Server Component page didn't resolve correctly across
  the RSC boundary — moving the constant to a neutral module fixed it.
  Applied on About via `cn("section-y pt-20", heroScrollCoverContentClassName)`.
- Fixed a second bug: `src/lib/**/*.{ts,tsx}` wasn't in
  `tailwind.config.ts`'s `content` globs, so the arbitrary-value class
  `-mt-[100vh]` (defined in the new lib file) was never generated — added
  the glob.
- No-op under reduced motion: both the wrapper height and the content
  margin collapse via `motion-reduce:` Tailwind variants (pure CSS, no JS
  coordination needed), and the GSAP effect itself is skipped entirely via
  `usePrefersReducedMotion()`.
- Verified with Playwright: at scrollY partway through the pin range, text
  and photo transforms measured at exactly the expected 1:1 / 0.5:1 ratios
  (e.g. text `-713px`, photo `-356.6px` at full scroll); hero correctly
  unpins exactly when the content finishes covering it. Confirmed
  non-`scrollCover` pages render byte-identical to before (no regression).
- Enabled only on About (`scrollCover` prop) as a trial per the user's
  request — bundle size grew ~45KB first-load JS on other `PageHero` pages
  since GSAP is now bundled there unconditionally; acceptable for a
  single-page trial, worth revisiting if this becomes permanent everywhere.

## 2026-07-25 — Hero bottom fade-to-black rolled out to all hero sections

- After confirming the About trial looked right, enabled `bottomFade` on the
  remaining `PageHero` pages: Rockets, Divisions (index + generic
  `/divisions/[slug]` template), Team, Sponsors, Join Us, Contact, and
  Launch Vehicle's custom page.
- Recovery's hero doesn't use the shared `PageHero` component (fully custom
  markup) — added the same gradient div by hand there.
- Added the same fade to `RocketHero.tsx`, the hero used by all 6 individual
  rocket pages (`/rockets/koeia`, etc.) — a separate component from
  `PageHero`, layered as another `-z-10` gradient alongside its existing
  vignette/scrim layers so it still sits below the centered content.
- Verified across `/rockets`, `/divisions/payload`, `/divisions/recovery`,
  and `/rockets/koeia`: fade present, full-viewport height unchanged, no
  console errors. Full production build (27 pages) compiles clean.

## 2026-07-25 — Hero bottom fade-to-black (About page, trial)

- Added an opt-in `bottomFade` prop to `PageHero.tsx`: a gradient layer
  pinned to the bottom edge of the hero (`bg-gradient-to-t from-black to-
  transparent`, bottom third of the section) so the hero photo blends into
  the page's pure-black background below — same gradient technique as
  `CinematicCTA`'s top fade, mirrored to the bottom edge since the hero has
  nothing above it to fade from.
- Lives inside the existing `min-h-[100svh]` hero — doesn't add height or
  shrink the photo, so the hero still reads full-screen above the fold; the
  fade only becomes visible near the bottom edge as the user scrolls.
- Enabled only on the About page (`bottomFade` prop) as a trial per the
  user's request — verify it reads correctly before rolling out to Rockets,
  Divisions, Team, Sponsors, Join Us, and Contact.

## 2026-07-25 — New Rockets hero photo

- Replaced the Rockets page hero with a new photo the user supplied — a
  DRACO rocket climbing on a clear-sky launch, team watching from below.
- Archived the raw master to `..\Information Draco\Website media masters\`
  as `rockets-hero-master.png`, converted PNG → `.jpg` (opaque photo) at
  quality ~80: 1.88MB → 151KB. Already 1086x1448, under the 2400px cap.
- Updated `src/data/media.ts` alt text to describe the new image.

## 2026-07-25 — New Sponsors hero photo

- Replaced the Sponsors page hero with a new photo the user supplied
  (nighttime satellite view of Puerto Rico's city lights from orbit).
- Archived the raw master to `..\Information Draco\Website media masters\`
  as `sponsors-hero-master.png`, then converted from PNG to `.jpg` (opaque
  photo, no alpha — matches the project convention of `.jpg` for opaque
  photos vs. `.webp` for transparency) at quality ~80: 2.13MB → 309KB.
  Already 1538px on the long edge, under the 2400px cap, so no downscale.
- Updated `src/data/media.ts` alt text to describe the new image.

## 2026-07-25 — Divisions and Join Us hero photos swapped for new team photos

- Replaced both hero photos again with new full-team photos the user
  supplied directly (5184x3456 camera originals, ~3-8MB each).
- Archived the raw masters to `..\Information Draco\Website media masters\`
  as `divisions-hero-master.jpg` / `join-us-hero-master.jpg`, then
  compressed in place to `public/images/heroes/divisions.jpg` and
  `join-us.jpg` (2400px long edge, quality ~80, per `docs/MEDIA-GUIDE.md`) —
  691KB and 910KB respectively, same visual quality.
- Note: the supplied files were named `.JPG`; renamed to lowercase `.jpg` to
  match convention and avoid a case-sensitivity mismatch on Vercel's Linux
  deploy (dev on Windows is case-insensitive and would have masked this).
- Updated `src/data/media.ts` alt text: Divisions is now the full team
  posing with rocket components at a launch field; Join Us is the full team
  posing beside a rocket on the launch rail.

## 2026-07-25 — New hero photos for Divisions and Join Us

- Divisions page hero (`public/images/heroes/divisions.jpg`) now uses the
  Forest Wyvern team group photo (`group-photo-after-launch.jpg`).
- Join Us page hero (`public/images/heroes/join-us.jpg`) now uses the Forest
  Wyvern "heading to the launchpad" photo (`going-to-launchpad.jpg`).
- Both source photos (1800x1200, already under the 2MB/2400px guideline)
  came from the existing Forest Wyvern gallery — copied in, not
  re-compressed. Updated `src/data/media.ts` alt text to match.

## 2026-07-25 — Gallery lightbox: fixed slow/dark first photo on click

- Bug report: on Koeia the enlarged photo didn't show on click at all; on
  other rockets it appeared dark for a moment before showing correctly.
- Root cause: the lightbox's `<img>` was never actually decoded ahead of
  time, so the browser paid the full JPEG-decode cost (photos are ~2-3MB)
  synchronously on the very first click of a session — measured at
  900ms-1.8s before the fix. Confirmed independent of `layoutId`, transition
  config (spring vs. tween), and box-sizing strategy by isolating each one.
- Fix (`src/components/ui/shared-element-gallery.tsx`): the existing
  aspect-ratio-measurement effect already fetches every photo on mount via
  `new Image()` — added `probe.decode()` alongside it so each photo is fully
  decoded into the browser's image cache during idle load time, off the
  interaction path. Removed an earlier "warm-up" attempt (an invisible 1x1
  animated element meant to pre-JIT the animation code path) since it never
  measurably helped and the real fix made it unnecessary.
- Verified: fresh page load, first click, non-zero-index thumbnail now
  resolves in ~30-200ms (down from 900ms-1.8s), on both Koeia and Forest
  Wyvern.

## 2026-07-25 — Gallery layout: justified rows instead of CSS-column masonry

- The CSS-`columns-*` masonry from the previous pass left real empty space —
  measured it directly: on Draco's 7-photo gallery, one column ended up
  148px tall against a 546px tallest column (398px of dead space), because
  `columns-*` distributes photos into independent columns without
  balancing their heights.
- Rewrote the grid in `src/components/ui/shared-element-gallery.tsx` to a
  justified-row layout (Google Photos/Flickr style) — revived the
  balanced-row DP algorithm (`balancedRows`) and aspect-ratio measurement
  from the old `RocketGalleryGrid` (recovered from git history, since it
  had just been deleted), reimplemented on the new component's premium
  visuals: rounded/bordered tiles, hover ring, caption overlay, and —
  unchanged — the Framer Motion `layoutId` shared-element transition into
  the fullscreen lightbox, drag-to-dismiss, focus management, and
  reduced-motion fallback. `layoutId` doesn't care how a tile's size was
  computed, so the shared-element animation kept working without changes.
  Every row now scales its photos (via `flexGrow`/`flexBasis`, proportional
  to each photo's own aspect ratio) to exactly fill the container width —
  zero leftover space by construction, not just "less bad" balancing.
- Verified: `npm run lint` / `npm run build` clean. In-browser, measured
  every row's tile-width sum against the container width on Draco (7 photos,
  2 rows), Koeia (15 photos, 6 rows), and Starfire (10 photos, 3 rows at
  desktop / 7 at mobile) — every row matches the container width within
  1-2px of rounding, at both 1280px and 375px viewports, no horizontal
  scroll. Re-confirmed the lightbox still works identically on the new grid:
  opens with the correct photo, focuses the close button, Escape closes and
  restores focus to the exact clicked thumbnail, body scroll locks/unlocks
  correctly, no console errors.

## 2026-07-24 — Premium shared-element gallery on rocket pages

- New `src/components/ui/shared-element-gallery.tsx` (`SharedElementGallery`,
  client component) replaces the old row-justified `RocketGalleryGrid`
  (deleted, zero remaining references) on every `/rockets/<slug>` page.
  Adapted from a 21st.dev reference the user supplied — restyled to DRACO's
  actual tokens (`brand-300` focus rings/accents, `ink-900` surfaces, pure
  black backdrop) rather than the reference's generic violet/black, kept its
  behavior: responsive CSS-columns masonry (1/2/3/4 cols), Framer Motion
  `layoutId` shared-element zoom into a fullscreen dark modal with backdrop
  blur, vertical drag-to-dismiss, Escape/backdrop-click/close-button to
  close, click-on-image does not close (stopPropagation), focus moves to
  the close button on open and returns to the triggering thumbnail on
  close, body scroll locked while open. Reduced-motion users get a plain
  fade/scale instead of the shared-layout morph (drops the `layoutId` and
  disables drag), via the project's existing `usePrefersReducedMotion` hook
  (not Framer's own, for consistency with the rest of the codebase).
- Uses plain `<img>` (not `next/image`) inside the gallery specifically —
  true masonry needs each photo's own intrinsic aspect ratio for its tile
  height, and `layoutId` shared-layout animation targets the image element
  directly; both are awkward with `next/image`'s `fill`/fixed-size model.
  Every other image on the site still goes through `next/image` as usual.
- No rocket data changed except the `RocketImage` type gaining optional
  `id`/`caption` fields (per request) — none of the ~52 existing gallery
  entries needed touching. Stable ids are derived at render time as
  `${slug}-gallery-${index}` for any photo without an explicit `id`,
  computed in `src/app/rockets/[slug]/page.tsx`, not hand-written into the
  data file. All existing photos for Koeia (15), Forest Wyvern (13),
  Starfire (10), and Draco (7) are unchanged and preserved; Rocket I/II
  (placeholder pages) don't render a gallery section at all, unaffected.
- Found and fixed one oversized source photo while touching this area:
  `draco/gallery/table-at-rocket-fair.jpg` was 3.2 MB (over
  `docs/MEDIA-GUIDE.md`'s ~2 MB limit) — archived the original to
  `..\Information Draco\Website media masters\draco-table-at-rocket-fair-master.jpg`
  and recompressed in place to 692 KB.
- Verified: `npm run lint` / `npm run build` clean (TypeScript, all 27
  pages including all 6 rocket slugs). Browser-tested with Playwright:
  masonry renders correctly at desktop/mobile widths, opening a photo
  focuses the close button, Escape and the close button both close and
  restore focus to the exact triggering thumbnail, clicking the expanded
  image does not close it, no console errors on Koeia/Draco/Forest Wyvern/
  Rocket I, no horizontal scroll at 375px.

## 2026-07-24 — Pre-commit media cleanup: compressed two oversized division photos

- Found while staging today's work for commit: `business.png` (3.2 MB) and
  `social_media.JPG` (3.1 MB) — both wired in earlier this session — were
  never checked against `docs/MEDIA-GUIDE.md`'s ~2 MB limit.
  - `business.png` → `business.jpg` (opaque photo, PNG was needless
    lossless bloat): 3.2 MB → 260 KB. Archived the original PNG to
    `..\Information Draco\Website media masters\business-division.png`.
    Updated the `src` extension in `src/data/divisions.ts`.
  - `social_media.JPG` → resized to 2400px long edge (was 4608×3456) and
    recompressed in place: 3.1 MB → 483 KB. Updated the recorded
    `width`/`height` in `src/data/divisions.ts` (2400×1800, same 4:3
    ratio, so nothing shifted). Note: the original full-resolution file was
    overwritten in place rather than archived first — the user sourced this
    photo directly, so a copy likely exists outside the repo, but flagging
    since it deviates from the usual archive-then-compress order.
- Verified: `npm run lint` / `npm run build` clean; confirmed both files
  serve 200 and render at their correct (unchanged) aspect ratio on
  `/divisions`, no console errors.

## 2026-07-24 — Vertically centered the "Why DRACO Exists" text block

- Clarified via a quick question first: "centralizada" meant the text block
  should be centered vertically in the section, not a photo-crop issue —
  the section is now wide enough vs. the photo's aspect ratio that 100% of
  the image width already shows (no horizontal cropping exists to adjust).
- Added `contentAlign?: "end" | "center"` to `FullBleedMediaSection`
  (`src/components/media/FullBleedMediaSection.tsx`, default `"end"` so
  every other/future usage keeps matching `PageHero`'s bottom-anchored
  style). `src/app/about/page.tsx` passes `contentAlign="center"` for this
  section only.
- Verified: `npm run lint` / `npm run build` clean; measured the text
  block's gap above vs. below in-browser — 127px both sides, exactly
  centered. No console errors, no horizontal scroll at 375px mobile.

## 2026-07-24 — Shifted the crop on the "Why DRACO Exists" photo down

- Added an `objectPosition` prop to `VideoBackground` (default `"center"`,
  applied via inline `style` since Tailwind's `object-*` utilities are
  fixed keywords, not arbitrary percentages) and threaded it through
  `FullBleedMediaSection` as `mediaPosition`
  (`src/components/media/VideoBackground.tsx`,
  `src/components/media/FullBleedMediaSection.tsx`) — fully backward
  compatible, every other caller keeps the old centered crop.
- `src/app/about/page.tsx`: set `mediaPosition="center 70%"` on the "Why
  DRACO Exists" section — shifts the `object-cover` crop window down, so
  less is trimmed off the bottom and more off the top, keeping the rocket
  (lower in the frame) clearly in view instead of centered crop cutting
  closer to it.
- Verified: `npm run lint` / `npm run build` clean; confirmed the image's
  computed `object-position` is `"50% 70%"`, screenshotted to visually
  confirm the rocket is now clearly framed, no console errors, no
  horizontal scroll at 375px mobile.

## 2026-07-24 — Taller "Why DRACO Exists" photo, removed trailing divider

- `src/app/about/page.tsx`: the "Building engineers, not just rockets."
  section now uses `height="screen"` (`FullBleedMediaSection` already
  supported this — `min-h-screen` instead of the default `min-h-[75vh]`).
  Since the photo is `object-cover` centered, a taller box means less of it
  needs to be cropped away to fill the width, revealing more of the image
  equally from the top and bottom (box aspect ratio went from ~1.95:1 to
  ~1.77:1 at a 1280×720 viewport, closer to the source photo's native
  1.5:1 — less crop either way).
  - Removed the `border-t border-white/10` hairline from the following
  "Org diagram" section, so nothing separates it from the photo anymore.
- Verified: `npm run lint` / `npm run build` clean; confirmed in-browser
  that the section is exactly `min-h-screen` (720px at a 720px-tall
  viewport), the next section's divider class is gone, no console errors,
  no horizontal scroll at 375px mobile.

## 2026-07-24 — Top/bottom fade on the "Why DRACO Exists" photo

- `src/components/media/FullBleedMediaSection.tsx`: added the same
  `bg-gradient-to-b/t from-black to-transparent` edge fades used on
  `CinematicCTA`, at both the top and bottom of the section (the CTA band
  only needed one, since a footer/next section follows with its own
  treatment; this section sits between two plain black areas, so it needed
  both edges). Blends the photo seamlessly into the page's pure-black
  background instead of cutting hard at either edge.
- Verified: `npm run lint` / `npm run build` clean; confirmed via computed
  styles that both fade layers render `rgb(0,0,0)`-based gradients (matching
  the page's pure-black background exactly) and screenshotted the top edge
  showing the smooth transition. The section's height is close to one
  viewport tall, which made isolating the bottom edge alone in a single
  screenshot impractical — relied on the same code pattern (verified
  correct at the top) mirrored for the bottom, plus the computed-style check
  confirming both gradients are present and correctly oriented.

## 2026-07-24 — "Why DRACO Exists" photo goes full-bleed, hero-style

- `src/app/about/page.tsx`: the "Building engineers, not just rockets."
  section no longer shows its photo in a bordered side panel — it's now the
  section's full background, same treatment as `PageHero` (dark gradient
  scrim on the left where the text sits, fading to the visible photo on the
  right), per request. Text content, position (left-aligned), and copy are
  unchanged.
- Swapped the photo to
  `/images/rockets/starfire/gallery/rocket-to-launchpad.jpg` (team with
  Starfire before rollout).
- Switched the section from `MediaSection` (split-column component) to
  `FullBleedMediaSection` — an existing, already-built component matching
  the hero pattern exactly, previously unused anywhere on the site. Added a
  `bullets` prop to it (`src/components/media/FullBleedMediaSection.tsx`,
  same list styling as `MediaSection`) so the 3 existing bullet points
  didn't have to be dropped.
- Used a new inline `media` object rather than reusing `pageMedia.about`
  (which the page's own `PageHero` also uses) — swapping that shared entry
  would have accidentally changed the top hero photo too.
- Verified with Playwright: confirmed the correct image loads
  (`rocket-to-launchpad.jpg`) with no bounding box, text stays left-aligned
  over a dark scrim exactly like the hero sections, no console errors, no
  horizontal scroll at 375px mobile. `npm run lint` / `npm run build` clean.

## 2026-07-24 — Actually fixed sponsor logo sizing (root cause: width, not height)

- The previous two "make them bigger" passes only grew the box *height*,
  which never mattered — Playwright measurement proved every logo was
  rendering at exactly its column's *width* (245.3px), way under the box
  height, because these are wide/short wordmarks (`object-contain` was
  always width-bound). That's why the user saw zero visible change.
- Real fix: widened the sponsor wall's wrapper in
  `src/app/sponsors/page.tsx` from `max-w-4xl` (896px) to `max-w-6xl`
  (1152px), directly growing each of the 3 grid columns from 245px →
  331px (+35%). Dialed the box height back down from the now-pointless
  `h-24/sm:h-28/lg:h-36` to a proportionate `h-20/sm:h-24/lg:h-32`
  (`src/components/cards/SponsorLogoCard.tsx`) — comfortably fits the
  tallest logo (Puerto Rico Science Trust, ~111px) without the dead
  vertical space the oversized box left behind.
- Verified with Playwright (per request): measured each `<img>`'s actual
  rendered `getBoundingClientRect()` width post-load — all 6 confirmed at
  330.7px (up from 245.3px), row 2's column x-positions exactly match row
  1's, grid stays centered, no horizontal scroll at 375px mobile (unaffected
  there, as expected — the cap only engages above 896px viewport content
  width), screenshotted for visual confirmation. `npm run lint` / `npm run
  build` clean.

## 2026-07-24 — Sponsor logos bigger again (per screenshot feedback)

- Still too small after the first pass. `src/components/cards/SponsorLogoCard.tsx`:
  box `h-20/sm:h-24/lg:h-28` → `h-24/sm:h-28/lg:h-36` (80/96/112px →
  96/112/144px — 144px is 50% bigger than the original 96px), intrinsic
  image size 320×136 → 400×170 to match.
- Verified: `npm run lint` / `npm run build` clean; in-browser check
  confirmed 144px boxes on desktop / 96px on mobile, row 2 still exactly
  matches row 1's column positions, container still centered, no
  horizontal scroll at 375px, no console errors.

## 2026-07-24 — Bigger sponsor logos, more horizontal spacing

- `src/components/cards/SponsorLogoCard.tsx`: logo bounding box
  `h-16/sm:h-20/lg:h-24` → `h-20/sm:h-24/lg:h-28` (64/80/96px →
  80/96/112px), intrinsic `next/image` size bumped 260×110 → 320×136 to
  match (avoids upscaling past source resolution).
- `src/components/SponsorWall.tsx`: horizontal gap `gap-x-10 sm:gap-x-14`
  (40/56px) → `gap-x-14 sm:gap-x-20` (56/80px). Vertical gap untouched
  (only horizontal spacing was requested).
- Verified: `npm run lint` / `npm run build` clean; in-browser check
  confirmed all 6 logos render at the new height (112px desktop / 80px
  mobile), row 2's column positions exactly match row 1's (perfect grid
  alignment), the wall's container centers on the page (same ~4px
  scrollbar-gutter artifact seen elsewhere on the site, not a real offset),
  no horizontal scroll at 375px, no console errors.

## 2026-07-24 — Contact CTA email: single line, no wrap

- Changed course from the previous two-line `<wbr/>` fix — kept the same
  sizes (`text-2xl sm:text-4xl lg:text-5xl`) but forced a single line via
  `whitespace-nowrap` + `max-w-none` on `titleClassName`
  (`src/app/contact/page.tsx`), removing the now-unused email-split/`<wbr/>`
  code.
- Verified with the Claude Browser tool (not Playwright, per request) by
  measuring the title's rendered width against available container width at
  every breakpoint: 1280px (1175px text, fits), 1024px (919px), 768px
  (695px), 640px (576px — tightest, but still fits exactly within the
  `sm` padding), 639px→24px font (599px, comfortable), 375px (335px,
  exact fit), and 320px (280px, fits — page-level overflow found at that
  width traced to the Footer's pre-existing decorative glow blob, unrelated
  to this element, left alone). No horizontal scroll caused by the email at
  any realistic width. `npm run lint` / `npm run build` clean, no console
  errors.

## 2026-07-24 — Fixed the Contact CTA email overflowing off-screen

- Bug (found via Playwright, not visible in the tools used earlier this
  session): the team email as the closing-CTA `title` on `/contact` was
  rendered at `display-hero`'s `sm:text-6xl` uppercase scale — too wide for
  its `max-w-4xl` box, so it ran off the right edge of the viewport
  uncentered instead of wrapping, since an email has no spaces for the
  browser to find a natural line-break at.
- `src/components/media/CinematicCTA.tsx`: added `break-words` to the title
  (safe no-op for every other page's short, space-containing titles) and a
  new optional `titleClassName` prop so a caller can override the default
  size for a long, unbreakable string without affecting other pages.
- `src/app/contact/page.tsx`: passes `titleClassName="max-w-2xl text-2xl
  sm:text-4xl lg:text-5xl"` for a proportionate size once wrapped, and
  splits the email around a `<wbr/>` after the `@` so it breaks there
  instead of mid-word (was "OUTLO" / "OK.COM", now "DRACO.UPRM2023@" /
  "OUTLOOK.COM").
- Verified with Playwright MCP (per request): screenshotted before/after,
  then measured true centering by merging same-line `Range.getClientRects()`
  results — both wrapped lines, the eyebrow label, and the button all share
  the exact same horizontal center (636px at 1280px viewport, 183px at
  375px mobile). `npm run lint` / `npm run build` clean, no console errors
  beyond the pre-existing harmless favicon 404.

## 2026-07-24 — Contact page: same card treatment as About

- `src/app/contact/page.tsx`: For Sponsors / For Students / General
  Inquiries now use the identical card styling from About's
  Mission/Vision/Philosophy — `border-white/10` + `bg-ink-800` distinct
  cards with gaps (`gap-5 sm:gap-6`) instead of the previous hairline-only
  `gap-px` adjacent panels, `label-violet` `/ 01` `/ 02` `/ 03` index
  labels instead of plain `text-brand-300/80` numerals. Title/body colors
  (white / steel) were already the same tokens, so those didn't change.
  Kept each card's `flex flex-col` + `flex-1` on the paragraph so the
  action buttons still align at the bottom regardless of copy length.
- Verified: `npm run lint` / `npm run build` clean; in-browser computed
  styles matched About's cards exactly (`rgb(15,16,24)` bg,
  `rgba(255,255,255,0.1)` border, violet index, steel body), equal card
  widths, no horizontal scroll at 375px, no console errors.

## 2026-07-24 — Mission/Vision/Philosophy cards: dark elevated surface, not white

- Reverted the white card fill from the Stoke redesign — it blew out too
  hard against the page's pure-black background. Used the `ui-ux-pro-max`
  skill's color/style search (dark-mode/OLED palette pattern: deep-black
  page + `#121212`-range elevated surface, not white) to confirm the fix.
- `src/app/about/page.tsx`: cards now use `bg-ink-800` (`#0f1018`) with the
  existing `border-white/10` hairline (site's standard panel-definition
  pattern) instead of `bg-white` — a subtle step up from the black canvas,
  not a jump to full white. Text reverted to the site's normal dark-mode
  tokens: white heading, `label-violet` (`brand-300`) for the `/ 01` index,
  `text-steel` body — same tokens the section used before the Stoke pass,
  just now on distinct bordered cards with gaps instead of hairline-adjacent
  panels.
- Verified computed styles in-browser: card `rgb(15,16,24)` against page
  `rgb(0,0,0)`, border `rgba(255,255,255,0.1)`, white/violet/steel text —
  no console errors, no horizontal scroll at 375px.

## 2026-07-24 — Mission/Vision/Philosophy: Stoke Space–style white cards

- Redesigned the Mission/Vision/Philosophy section on `/about`
  (`src/app/about/page.tsx`) from dark hairline-divided columns to flat white
  cards on the black page background, per a reference screenshot of Stoke
  Space's "Our values" cards (careers page) — adapted, not copied: DRACO's
  Mokoto display font for headings (scaled up for impact, not fake-bolded —
  Mokoto is single-weight), brand violet (`brand-600`) for the small `/ 01`
  index instead of Stoke's orange, sharp corners (matches the site's
  "avoid overly rounded" direction), black/65%-opacity body copy.
- Verified: `npm run lint` / `npm run build` clean; in-browser check
  confirmed the 3 cards render `rgb(255,255,255)` backgrounds, black
  headings, violet index labels, equal width/height in a 3-column desktop
  row and single-column mobile stack, no horizontal scroll, no console
  errors.

## 2026-07-24 — Softened the rocket hover glow

- `src/components/rockets/RocketTimeline.tsx`: reduced the white glow's
  intensity — tight layer 0.75→0.32 opacity (28px→20px blur), wide layer
  0.35→0.14 opacity (50px→40px blur). Verified the compiled `.group:hover`
  rule directly; no console errors.

## 2026-07-24 — White glow on rocket hover (/rockets)

- Added Daniel Valentin's email (`daniel.valentin5@upr.edu`) to
  `src/data/team.ts`, completing the roster.
- Attempted to look up each member's LinkedIn via web search — stopped and
  reported back instead of publishing: common names returned multiple
  different people with no reliable way to confirm identity (LinkedIn blocks
  unauthenticated fetches, and the search tool's summary fabricated an
  unverified bio for one match). Decision: wait for members to share their
  own LinkedIn URLs, same as email.
- `src/components/rockets/RocketTimeline.tsx`: the rocket render on
  `/rockets` now gets a layered white `drop-shadow` glow on hover (in
  addition to the existing dark grounding shadow and 1.03x scale), so the
  rocket itself appears to light up when a visitor is about to click into
  its mission page. Used `drop-shadow` (not `box-shadow`) so the glow hugs
  the transparent PNG render's actual silhouette instead of a rectangle.
  Verified the compiled `.group:hover` CSS rule directly in the browser
  (three stacked `drop-shadow()` layers: dark base + tight white + soft wide
  white) since this session's screenshot tool wasn't available to visually
  confirm hover.
- Verified: `npm run lint` / `npm run build` clean; no console errors.

## 2026-07-24 — Wired individual member emails

- Added `email` to 35 of 36 roster entries in `src/data/team.ts`, matched by
  name from the list the user supplied. Two data issues found while matching
  (flagged to the user, not silently resolved):
  - `dianaliz@soto@upr.edu` was malformed (two `@`) — used
    `dianaliz.soto@upr.edu`, following the `firstname.lastname[n]@upr.edu`
    pattern every other address in the list follows.
  - `derek.pizarro@upr.edu` doesn't match any name in the roster, and
    **Daniel Valentin** (Payload) was the one roster member with no matching
    email in the supplied list — left without an `email` field, so his icon
    still falls back to the general DRACO inbox until this is resolved.
- Verified: `npm run lint` / `npm run build` clean; browser check confirmed
  individual mailto links on the leadership tab and the Payload tab
  (including Daniel Valentin correctly still falling back), no console
  errors.

## 2026-07-24 — Team page: bigger borderless photos, LinkedIn + email icons

- `src/components/cards/MemberCard.tsx`: removed the card frame entirely
  (border, background tint, boxed name-plate, boxed actions bar) — photo,
  name/position/major, and contact icons are now plain, unboxed elements
  stacked vertically, matching the site's editorial (not card-grid) direction.
- Photos are bigger: grid item cap raised from 230px → 270px
  (`src/components/TeamTabs.tsx`), same `aspect-[4/5]` as before (not
  cropped differently, just larger). Re-derived the responsive width
  `calc()` for 2/3/4-column breakpoints against a single `gap-x-6` (1.5rem)
  so every card is pixel-identical at each breakpoint — verified in-browser
  at 270px (desktop) and 156px (mobile), zero variance across sampled cards.
- **Removed the Resume button** (per request, "for now") — the `resume`
  field stays in the `Member` type/data for a possible future return, just
  unused in the UI.
- **Replaced the LinkedIn/Resume action bar with two small icons** (LinkedIn,
  Mail) under the name plate:
  - LinkedIn: real link when `member.linkedin` is set; otherwise a muted,
    non-interactive icon (`text-steel/25`) — no member currently has a
    LinkedIn URL in the data, so today every LinkedIn icon is in this muted
    state, matching the old "Resume soon" pattern rather than hiding outright
    (the user asked for the icon slot to always be present).
  - Email: added `email?: string` to the `Member` interface
    (`src/data/team.ts`). No per-member emails exist yet — per the user's
    direction, the icon is live now and falls back to the general DRACO
    inbox (`site.email`) until real addresses are supplied, at which point
    setting `member.email` per person will override it automatically. No
    individual student email was invented.
- Verified: `npm run lint` / `npm run build` clean; browser check confirmed
  uniform card/photo sizing, no border/background on cards, both icons
  render for every member (leadership tab + a division tab with an odd
  member count), no horizontal scroll at 375px, no console errors.

## 2026-07-23 — Removed trailing divider after Social Media on /divisions

- `src/app/divisions/page.tsx`: the Communications group's last row (Social
  Media) no longer gets a bottom `border-white/10` divider — it now runs
  straight into the closing `CinematicCTA` band. The equivalent divider after
  the Technical group's last row (Payload), which caps that group before the
  "Operations, Outreach & Support" header, is untouched.
- Verified: `npm run lint` / `npm run build` clean; browser check confirmed
  only Payload's row still carries the bottom border, no console errors.

## 2026-07-23 — Pure black page background (fixes visible CTA seam)

- Root cause of the seam still visible after the top-fade change: the page
  canvas wasn't actually pure black. `<body>` (`src/app/layout.tsx`) and
  `Footer` (`src/components/layout/Footer.tsx`) used `bg-ink-950` (`#06070b`)
  while the new CTA fade gradient starts at Tailwind's literal `black`
  (`#000000`) — two near-identical but distinct darks, producing a hairline
  seam right where the fade begins.
- Changed `bg-ink-950` → `bg-black` on `<body>`, `Footer`, and
  `VideoBackground`'s own fill (`src/components/media/VideoBackground.tsx`,
  both cover and natural modes) so the page canvas, the CTA fade, and the
  media wrapper all resolve to the exact same `rgb(0, 0, 0)`. Also corrected
  the (previously dead/overridden) `--background` CSS variable in
  `globals.css` to `#000000` for consistency.
- Scope: only the page-level canvas (body/footer/media wrapper). Left the
  `ink` scale's other uses alone — card/tooltip surfaces, placeholder-art
  gradients, and the translucent navbar (`bg-ink-950/85`) intentionally stay
  a shade lighter than pure black for visual hierarchy; that wasn't the
  reported issue.
- Verified: `npm run lint` / `npm run build` clean; in-browser computed-style
  check on Sponsors confirmed `body`, `Footer`, the CTA top-fade gradient,
  and the media wrapper all compute to `rgb(0, 0, 0)` — no more seam. No
  console errors.

## 2026-07-23 — Top fade on every CinematicCTA (matches Home's transition)

- `src/components/media/CinematicCTA.tsx`: added the same top-edge gradient
  used on the Home page's closing scene (`FinalCTAScene.tsx`) — a
  `h-1/3 bg-gradient-to-b from-black to-transparent` layer over the top third
  of the section, so the CTA photo eases in from the page's black background
  above it instead of cutting hard from black straight to the image.
- `CinematicCTA` is shared by all 7 main-page CTAs updated earlier today
  *and* the division/rocket detail-page CTAs, so this fade now applies
  everywhere it's used — one component-level fix instead of a per-page one.
- Verified: `npm run lint` / `npm run build` clean; browser check confirmed
  the fade layer renders on About and Sponsors, no console errors.

## 2026-07-23 — Space photography wired into every closing CTA (except Home)

- Wired one of 7 supplied space photos (`public/images/CTA_sections/`) into
  the closing `CinematicCTA` of every main page except Home (untouched, per
  request — it uses its own `FinalCTAScene`, unrelated to `CinematicCTA`):
  - About → `universe.webp` (Cosmic Cliffs / star-forming region) — pairs
    with "From ambition to flight" as an origin/creation image.
  - Rockets → `artemis_2_photo.jpg` (Earthrise over the Moon) — pairs with
    "Help build the next vehicle"; replaced the previous ad-hoc Koeia hero
    image (removed the now-unused `koeiaHero`/`getRocketBySlug` code in
    `src/app/rockets/page.tsx`).
  - Divisions → `draco_constellation.jpg` (the actual Draco constellation) —
    literal team-name match for "Find where you fit."
  - Team → `ISS_earth.en.jpg` (Earth from orbit, warm tones) — grounded,
    human match for "There's a seat for you."
  - Sponsors → `webb.avif` (Pillars of Creation, JWST) — the most iconic
    image of the set for the sponsor-facing, credibility-building page.
  - Join Us → `galaxy_photo.jpg` (spiral galaxy) — scale/opportunity match
    for "Ready to build rockets with us?"
  - Contact → `best-space-photos-nasa-2014-027.jpg` (nebula pillars).
  - No photo reused across pages.
- All 7 source files were already under the ~2 MB `docs/MEDIA-GUIDE.md`
  threshold, so no compression was needed. Confirmed Next.js's image
  optimizer serves the `.avif` source correctly (fetched
  `/_next/image?...url=webb.avif...` → 200, `image/avif`).
- Verified: `npm run lint` / `npm run build` clean; browser check confirmed
  each of the 7 pages requests its assigned photo (fetched each page's HTML
  and matched the `CTA_sections` image reference — no repeats), the home
  page has zero `CTA_sections` references, and no console errors on any of
  the 8 pages checked.

## 2026-07-23 — Payload division photo swap + master compression

- Replaced the Payload `indexPhoto` on `/divisions` with a new remodeled
  render supplied as `NEW_Payload_REMODELED.PNG` (14891×11913, 59 MB, RGBA).
  Per `docs/MEDIA-GUIDE.md` ("anything over ~2 MB... should be compressed
  first"), compressed it to WebP with alpha preserved: `ffmpeg -i ... -vf
  "scale=2400:-2" -c:v libwebp -quality 90` → 2400×1920, 344 KB. Archived the
  59 MB raw master outside the repo at `..\Information Draco\Website media
  masters\NEW_Payload_REMODELED.PNG` (not committed/deployed).
- `src/data/divisions.ts`: Payload's `indexPhoto` now points to
  `/images/divisions/payload/payload-remodeled.webp` (2400×1920, same 1.25
  aspect ratio as the source — still rendered uncropped via the natural-fit
  mode added earlier today). The old `payload-with-retention.png` is left in
  place, unused, in case it's needed again.
- Verified: `npm run lint` / `npm run build` clean; browser check confirmed
  the new photo renders at its exact 1.25 aspect ratio with rounded corners,
  no console errors.

## 2026-07-23 — Divisions index: real uncropped photos, rounded corners

- Wired a dedicated, real photo for all 9 divisions on the `/divisions` index
  (`src/data/divisions.ts`, new `indexPhoto` field — separate from `image`,
  which stays untouched for the detail pages). Every division now shows a
  real DRACO photo; Social Media no longer needs the placeholder.
- **New "natural" media-fit mode**, added to `VideoBackground` (`fit` prop)
  and `MediaSection` (`mediaFit` prop) — renders the photo at its own
  intrinsic aspect ratio with `next/image` `width`/`height` (no `fill` +
  `object-cover` crop), rounded corners (`rounded-2xl`), and drops the
  technical corner-tick decoration (visually clashed with rounded corners).
  Fully opt-in and additive — `/about` and the division detail pages keep
  their original fixed-aspect cropped-panel behavior untouched (verified in
  browser: corner ticks and `aspect-[4/3]` class still present there).
- `MediaSource` (`src/data/media.ts`) gained optional `width`/`height` used
  only by the new natural-fit path.
- Corrected a labeling mix-up in the request (two photos were both labeled
  "Outreach") — the second one (`safety/checklist-assembly.jpg`) is wired to
  **Safety**, matching its file path.
- Verified: `npm run lint` / `npm run build` clean; in-browser check confirmed
  each of the 9 photos renders at its exact source aspect ratio (measured
  DOM rendered ratio matched the file's intrinsic ratio for all 9, e.g.
  Launch Vehicle 0.800, Outreach 1.333, Business 1.016), rounded corners with
  no corner ticks on the index page only, and no horizontal scroll at 375px
  mobile width.

## 2026-07-23 — Divisions page redesign: editorial zigzag layout

- Replaced the compact numbered-row list on `/divisions`
  (`src/app/divisions/page.tsx`) with a large, photo-driven alternating
  layout — one full editorial section per division, image and text swapping
  sides down the page (design reference: gtspaceprogram.com/teams, adapted to
  DRACO's violet accent and squared `Button` component instead of copying
  the reference's rounded gold buttons).
- Reused the existing `MediaSection` component (already used on `/about` and
  each division's detail page) instead of building a new one — each row
  shows index (`/ 01`…`/ 09`), division name, the full `whatWeDo` copy, and a
  "Learn More" CTA to `/divisions/<slug>`. Continuous numbering and left/right
  alternation carry across both the Technical and Communications groups.
- Deleted `src/components/cards/DivisionCard.tsx` (`DivisionRow`) — fully
  superseded, no remaining references.
- Wired real photos into the shared division data (`src/data/divisions.ts`)
  for **Launch Vehicle** (`hero.png`) and **Recovery** (`hero-poster.jpg`),
  which had images on disk but no `image` field (their detail pages are
  custom routes that reference the files directly). Social Media still has
  no source photo — shows the polished DRACO placeholder by design.
- Verified: `npm run lint` and `npm run build` clean (27/27 pages); browser
  dev-server check confirmed correct row order, continuous left/right
  alternation, all 9 "Learn More" links, image vs. placeholder resolution
  per division, no console errors, and no horizontal scroll at mobile width
  (375px). `/divisions/launch-vehicle` and `/divisions/recovery` (custom
  routes) load unaffected.

## 2026-07-22 — Design audit + honesty & clarity copy fixes

- Ran a full Dieter Rams design audit of the site (verdict **REFINE, 20/30**);
  artifacts saved under `DESIGN-IS-2026-07-22/`. Began executing the
  highest-priority fixes: honesty (label→behavior mismatches, unsourced
  superlatives) and clarity (technical jargon).
- **Sponsorship Proposal buttons now genuinely download.** Both the Sponsors
  hero and closing-CTA buttons (`src/app/sponsors/page.tsx`) gained a
  `download` attribute (the PDF is same-origin), and the hero label now reads
  "Download Proposal" to match. Added an optional `download` field to
  `CinematicCTA`'s button type (`src/components/media/CinematicCTA.tsx`).
- **"Join This Division" → "Join the Team"** on the generic division template
  (`src/app/divisions/[slug]/page.tsx`) — the button routes to the general
  `/join-us` form, so the label now matches the behavior.
- **Softened unsourced superlatives:** About page SEO description now says
  Puerto Rico's "first" (not "first and only") high-power rocketry team
  (`src/app/about/page.tsx`); the equivalent dead-code label in
  `src/data/metrics.ts` was aligned to "First". Dropped the bare adjective
  "innovative" from Draco's rover copy (`src/data/rockets.ts`). Koeia's "most
  advanced vehicle" claim was kept (team-confirmed, backed by the airbrakes
  first).
- **Plain-language glosses for jargon** on the division pages
  (`src/data/divisions.ts`): CFD ("simulating the airflow around the rocket"),
  Monte Carlo ("running many randomized launch conditions…"), and FMEA
  ("Failure Mode and Effects Analysis…"). Also glossed "kinetic-energy limit"
  in `src/data/rockets.ts` — note this lives in the per-rocket `achievements`
  array, which is currently **not rendered** by any rocket page (latent data).
- Verified: `npm run lint` and `npm run build` both clean (27/27 pages);
  browser-checked that the `download` attribute, relabeled CTA, and all three
  division glosses render on the live dev server.

### Motion layer — page transitions & button micro-interaction

- **Route transitions**: added `src/app/template.tsx` — every page now fades in
  on navigation (short cross-fade) instead of a hard cut. **Opacity-only by
  design**: the Home GSAP pin (`CentralStage`), the Launch Vehicle sticky
  image, and the fixed Navbar all rely on `position: sticky/fixed`, and a
  `transform` on an ancestor would break them — a fade never does. Reduced-motion
  users get zero-duration (no motion, no hydration mismatch). Uses the same
  easing curve as the existing `Reveal` components for a consistent feel.
- **Button micro-interaction**: the shared `Button` (`src/components/ui/Button.tsx`)
  now lifts subtly on hover (`-translate-y-0.5`) and presses back on `:active`,
  giving every CTA a consistent tactile response. Disabled buttons and
  reduced-motion users are unaffected.
- Verified in-browser: template wrapper renders with `transform: none`
  (confirmed the Home `sticky top-0` pin and its 1100vh scroll host survive
  intact), Button lift classes applied, no console/hydration errors on Home or
  About. Note: the animation itself couldn't be eyeballed this session — the
  preview browser tab ran hidden (rAF throttled), which also stalls the
  pre-existing `Reveal` fades identically, so this is consistent behavior, not a
  regression.

### Cleanup — orphaned components & reduced-motion gate

- **Deleted 5 orphaned component files** (zero imports anywhere, independently
  re-verified by grep before removal; `npm run build` still clean, proving they
  were unused): `src/components/rockets/RocketCard.tsx`,
  `src/components/RocketGallery.tsx`,
  `src/components/rockets/InteractiveRocketExplorer.tsx`,
  `src/components/rockets/VehicleOverview.tsx`,
  `src/components/cards/LeadershipCard.tsx`. Each duplicated logic that ships
  through a different, actually-used component (`RocketTimelineItem`,
  `RocketGalleryGrid`, the inline `InternalExplorer` in `VehicleOverviewMasa`,
  `VehicleOverviewMasa`, `MemberCard`).
- **Reduced-motion gate on `VideoBackground.tsx`**: previously the only autoplay
  background-video component with no `prefers-reduced-motion` check (live on
  `/divisions/recovery`). Now reduced-motion users get the still image/poster
  instead of the autoplaying video — no motion, and the video is never
  downloaded. Uses the project's SSR-safe `usePrefersReducedMotion` hook, same
  swap pattern as `CentralStage`. Verified the normal case still autoplays the
  recovery hero (no regression) and no console errors; the reduced-motion swap
  itself couldn't be triggered in the preview browser (needs CDP media
  emulation) but mirrors the established, working pattern.
- Still pending from the #9 item: re-compressing oversized `public/` assets
  (`koeia.mp4` 41 MB, `join-us.jpg` 7.8 MB, `launch-pad.jpg` 6.6 MB).
- Housekeeping: temporarily disabled the `claude-mem` plugin in
  `~/.claude/settings.json` — its hooks were failing on every tool call with a
  Windows-specific "printf: write error: Permission denied" (a Claude Code
  hook-launcher issue, not the plugin's script). Follow-up task filed.

## 2026-07-19 — Team roster audit & division photos

- **Audited the team roster** (`src/data/team.ts` vs. `public/images/team/`
  vs. source material): confirmed all 35 current members already have a
  real, unique photo wired and deployed — no photos were actually missing.
  Corrected the previous (inaccurate) backlog entry.
- **Found and fixed a real gap**: 6 of 9 division pages had no image at all
  (Flight Performance, Airbrakes & Apogee Control, Payload, Business,
  Outreach, Safety) and showed the generic placeholder. Wired in their real
  2025–2026 group photos, compressed to ~350–580 KB each (from 2–4 MB
  masters). Also set a real full-team photo as the `/divisions` overview
  hero (previously blank).
- Identified two genuine data gaps that need team input, not more searching:
  **Outreach and Social Media have zero rostered members** (no names, no
  photos exist anywhere in the source material), and **no member has a
  LinkedIn or resume link** (0/35). Documented in `docs/CONTENT-BACKLOG.md`
  — needs a data-collection pass from the team, not invented values.
- Fixed `.claude/launch.json` to allow the dev preview server to auto-select
  a port when 3000 is occupied.

## 2026-07-19 — Project reorganization, documentation system & launch videos

- Initialized Git repository; prepared for GitHub + Vercel Git-connected
  deploys (see `docs/DEPLOYMENT.md`).
- Moved `Information Draco/` (2 GB source material) out of the project to
  `..\Information Draco\`; raw `.mov` launch masters and full-res CONOPS
  archived under `..\Information Draco\Website media masters\`.
- Removed root clutter: stray files, extracted skill folders, stale
  Playwright console logs, and a graphify manifest that was being deployed
  publicly from `public/images/rockets/graphify-out/`.
- Removed the dead Home v1 implementation (13 unused scene components, the
  public `/scene-2` and `/scene-3` preview routes, `MetricStrip`,
  `CinematicHero`) and pruned `src/data/home.ts` to the exports the live
  Home v2 actually uses.
- **Launch videos live for the first time**: transcoded 4 raw `.mov` files
  (~1 GB) to compressed H.264 `.mp4` (~119 MB total) and wired them into
  `rockets.ts` for koeia, forest-wyvern, starfire, and draco. Re-connected
  the orphaned `LaunchVideo` player into the rocket-page gallery (it had
  been disconnected when the `.mov` files were disabled).
- Removed unused `homeSceneMedia` block (v1-era) from `src/data/media.ts`.
- Optimized rocket-ii CONOPS diagram: 26 MB PNG → 627 KB WebP (alpha kept).
- New documentation system: `docs/` (ARCHITECTURE, CONTENT-GUIDE,
  MEDIA-GUIDE, DEPLOYMENT, WORKFLOW/loop engineering, SEASON-HANDOFF,
  ROADMAP, CONTENT-BACKLOG, CHANGELOG); README rewritten as a quickstart +
  index; AGENTS.md is now the single source of agent rules and CLAUDE.md
  imports it.
- Join Us correctly shows "Applications Closed" (June 13, 2026 deadline
  passed; computed at build time).
