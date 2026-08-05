# DESIGN-RULES-AND-LESSONS.md

Design criteria for this site **plus** a record of every bug that had to be
fixed after it shipped, and the rule that prevents it recurring.

`AGENTS.md` is still the source of truth for project rules, content accuracy,
and division ownership. This file is the **craft** layer: layout invariants,
scroll/animation contracts, media rules, and the mistakes already paid for.

**Read the "Lessons" section before touching heroes, scroll animation, or
media.** Every entry there is a real defect the user had to catch and report.

---

## Part 1 — Design criteria

### 1.1 Visual identity

- Cinematic, premium, aerospace-grade, minimal but powerful, media-driven.
- Must never look AI-generated or like generic SaaS.
- Backgrounds: pure black `bg-black` / near-black `ink-*`. White primary text.
- Violet (`brand-*`) is a **restrained accent** — labels, thin rules, one
  primary button. Never large violet fills or glows.
- Secondary accents: cool gray / platinum / lavender.
- Typography: bold display type (`display-hero`, `display-xl`), mono for
  eyebrows/labels (`label`, `label-violet`) in uppercase with wide tracking.
- Avoid: excessive purple glow, gradient blobs, many identical cards, heavy
  glassmorphism, decorative filler, over-rounded SaaS shapes, childish choices.

### 1.2 Pure black is literal

The page canvas is `#000`, not `ink-950` (`#06070b`). Fade gradients ramp to
`black`, so any surface behind them must also be pure black or a seam appears.
`<body>`, `Footer`, and `VideoBackground`'s wrapper are all `bg-black` for
exactly this reason. **If you add a full-bleed section, use `bg-black`.**

### 1.3 The navbar is untouchable space

The navbar is fixed, ~65px tall on mobile and ~81px on desktop. **No hero copy
may sit under it at rest.** Every hero reserves clearance via the text block's
top padding (`pt-28 sm:pt-32` = 112/128px, comfortably past 81px).

That padding exists *only* for navbar clearance. It is invisible on short
heroes (the block is bottom-aligned), so do not inflate it for composition —
oversized top padding is what pushed Join Us's copy off-screen (Lesson 8).

During the scroll-cover animation the copy *does* travel up past the navbar —
that is the intended effect. The rule is about the **at-rest** state.

### 1.4 Hero layout invariants

- Full-viewport: `min-h-[100svh]` (`svh`, not `vh` — mobile browser chrome).
- **`min-h`, never a fixed `h`.** A hero must be able to grow for its copy.
- Copy bottom-aligned (`items-end`), constrained to `max-w-3xl`.
- Background media via `VideoBackground` (`overlay="left"` scrim for
  readability), sized to exactly the hero box so `object-cover` frames it the
  same everywhere.
- A hero whose copy needs more than one screen (Join Us) keeps its natural
  height and is pinned by a **negative `top`** equal to its overflow — it
  scrolls until its bottom meets the viewport bottom, then pins. Handled
  centrally by `useHeroScrollCover`; do not reimplement.
- Heroes carrying a lot of copy step the title scale down via `titleClassName`
  rather than overflowing. A 48px headline wraps to six lines at 375px.

### 1.5 The scroll-cover motion contract

`src/lib/useHeroScrollCover.ts` owns this. Three speeds, and they are the spec:

| Layer | Speed | Why |
| --- | --- | --- |
| Covering content | native scroll (CSS only) | the reference everything matches |
| Hero copy + seam fade | **same** as content | copy scrolls away as if never pinned; fade stays welded to the seam |
| Hero photo | **half** the content | slow parallax — never fully static, never 1:1 |

Rules:

- Distances are **measured** (`wrapper.offsetHeight - window.innerHeight`),
  never hardcoded `100vh`. `svh` and `vh` disagree on mobile (Lesson 6).
- The fade is layered **under** the copy so it only ever darkens the photo
  (Lesson 7).
- The fade carries a solid-black tail past the hero's bottom edge so a frame
  of animation lag can never expose un-faded photo (Lesson 5).
- Pair `scrollCover` with `heroScrollCoverContentClassName` on the section
  immediately after. Unpaired, the effect silently does nothing.
- Reduced motion: everything collapses to the plain stacked layout via
  `motion-reduce:` variants **and** the JS bails out. Both, not one.

### 1.6 Media

Full detail in `docs/MEDIA-GUIDE.md`. Non-negotiables:

- Photos: ship at supplied quality — never downscale or lossy-recompress a
  photo to shrink it. See `docs/MEDIA-GUIDE.md`.
- Transparency: `.webp` with alpha, encoded visually lossless.
- Videos: compressed local `.mp4` (H.264), muted/autoplay/loop/`playsInline`,
  dark overlay, fallback image. Never commit `.mov` masters.
- **Lowercase file extensions.** Windows is case-insensitive, Vercel's Linux
  build is not (Lesson 2).
- Archive raw masters outside the repo in
  `..\Information Draco\Website media masters\`.
- Resolution order is automatic: video → image → DRACO placeholder.
- Alt text describes what is actually in the frame — update it when the file
  changes (Lesson 3).

### 1.7 Content architecture

- All editable content lives in `src/data/`. Never scatter it into components.
- Never invent technical data. Missing values stay missing — the UI has
  "Data pending" placeholders by design.
- Optional data must degrade gracefully. `/rockets/[slug]` renders different
  first sections depending on `isPlaceholder` and optional fields, so
  layout wiring must not assume which child comes first (Lesson 4).

---

## Part 2 — Lessons (bugs that shipped, and the rules from them)

### Lesson 1 — Verify the mechanism, not just the property

**Bug.** Sponsor logos "weren't getting bigger" after a pass that only grew
their container's height.

**Cause.** They are wide, short wordmarks — already width-constrained. Height
was never the limiting dimension; the grid's `max-w-4xl` was.

**Rule.** Before changing a value, measure which constraint is actually
binding. Pixel-measure the result (245px → 330.7px), don't eyeball it.

### Lesson 2 — Case-sensitivity: dev lies, production doesn't

**Bug.** Hero images supplied as `.JPG` would have 404'd in production.

**Cause.** Windows/macOS are case-insensitive; Vercel's Linux build is not.

**Rule.** Normalize to lowercase extensions on ingest. Anything that only
works locally because of filesystem case-folding is a production bug in
waiting. Curl the deployed asset, don't trust the local render.

### Lesson 3 — Swapping a file is not finishing the job

**Bug.** Hero photos replaced while alt text still described the old image.

**Rule.** An image swap is: compress → archive master → wire path → **update
alt text** → verify. Alt text is content, and stale alt text is wrong content.

### Lesson 4 — Don't anchor layout to a conditional sibling

**Bug.** On `/rockets/[slug]`, which section renders first varies by rocket
(`isPlaceholder`, optional `longSummary`), so attaching the scroll-cover
content class to "the first section" would break for some rockets — including
future ones added with incomplete data.

**Rule.** Attach layout contracts to a stable wrapper, not to whichever
conditional child happens to be first today. Ask "does this hold for a rocket
with no data yet?"

### Lesson 5 — A scrubbed animation will be a frame behind; design for it

**Bug.** Scrolling back **up**, the hero's fade visibly detached, opening a
band of un-faded photo at the seam. Downward scroll hid the same desync
underneath the rising content, which is why only one direction showed it.

**Cause.** A JS-animated gradient cannot stay pixel-locked to a
natively-scrolled element every frame.

**Rule.** Never require frame-exact agreement between a JS-animated element
and a natively-scrolled one. Make the failure invisible instead — here, a
solid-black tail behind the ramp, so worst case is black meeting black.
And **test both scroll directions**; asymmetric bugs are common.

### Lesson 6 — Measure viewport distances, never hardcode `100vh`

**Bug.** Latent drift between hero copy and covering content on mobile.

**Cause.** The hero measures `100svh` but the tween moved `100vh`. On mobile
browsers with a collapsing toolbar those differ, so "same speed" quietly
wasn't.

**Rule.** Derive distances from measured geometry
(`wrapper.offsetHeight - window.innerHeight`) with GSAP function-based values
and `invalidateOnRefresh: true`. If a design says "same speed", make it
provably identical, not approximately.

### Lesson 7 — Know which stacking context you are painting into

**Bug.** The seam fade darkened the hero **text**, not just the photo.

**Cause.** The gradient lived on the rising content section, whose `z-10`
paints it above everything in the hero. Worse: `position: sticky` creates a
stacking context, so no z-index on a hero child can straddle an outside
sibling — the fix had to move the gradient *inside* the hero, under the copy.

**Rule.** Before placing an overlay, know its stacking context and what it
will cover. `position: sticky`, `transform`, and `opacity < 1` all create one.
An overlay meant for one layer must live between that layer and the next.

### Lesson 8 — A fixed height silently clips; `min-h` grows

**Bug.** Join Us's hero copy rode up under the navbar on laptop and mobile.

**Cause.** Introducing `scrollCover` changed the hero from `min-h-[100svh]` to
a fixed `h-[100svh]` because sticky pinning wants viewport height. Tall copy
(888px in an 800px box) then overflowed *upward* under the navbar instead of
growing the hero.

**Rule.** Swapping `min-h` for `h` is never cosmetic — it converts "grows to
fit" into "clips". When a mechanism needs a fixed size, handle the overflow
case explicitly (here: natural height + negative-`top` pinning). Always test
the page with the **most** content, not a representative one.

### Lesson 9 — `sticky bottom-0` does not pin a hero

**Bug.** An attempted fix using `sticky bottom-0` never pinned at all.

**Cause.** `bottom` sticky holds an element visible *before* you reach it;
`top` sticky holds it *after* you pass it. A hero at the top of the page needs
`top`. For a hero taller than the viewport, that means a **negative** `top`
equal to the overflow.

**Rule.** Reason about which side of its natural position an element is being
held on. Verify pinning by measuring `getBoundingClientRect().top` across
several scroll positions — a value that keeps changing means it never pinned.

### Lesson 10 — Tailwind only sees configured paths

**Bug.** `-mt-[100vh]` on a shared class silently produced no CSS.

**Cause.** The constant lived in `src/lib/`, which wasn't in
`tailwind.config.ts`'s `content` globs, so the class was never generated.

**Rule.** Any file that contains class strings must be in `content`. When a
utility class has no effect, check that Tailwind scans the file before
debugging the layout.

### Lesson 11 — Server/Client boundary: import values from neutral modules

**Bug.** A shared class constant exported from a `"use client"` component and
imported by a Server Component page didn't resolve correctly.

**Rule.** Put shared plain values (constants, types, pure helpers) in a
neutral module with no `"use client"` directive, so either side can import
them safely.

### Lesson 12 — Fix the real bottleneck, not the plausible one

**Bug.** The gallery lightbox took 900ms–1.8s to show a photo on first click.

**Cause.** The full-size JPEG was being decoded synchronously on click. The
fix was one line: `probe.decode()` during the existing preload pass.

**What went wrong first.** Six fixes were attempted against the *wrong*
hypothesis (`layoutId`, spring config, box sizing, scrollbar compensation, a
JIT "warm-up") before isolation showed the delay survived removing the
animation entirely.

**Rule.** Isolate before fixing: remove the suspect and see if the symptom
survives. Note what the evidence *rules out* (the close button animated in
20ms — so it was not a main-thread block, it was that element's content).
Stacking speculative fixes hides the cause.

### Lesson 13 — Don't design against measured emptiness

**Bug.** CSS multi-column masonry left ~398px of dead space in a gallery
column.

**Cause.** `columns-*` fills independent columns without balancing heights.

**Rule.** For a gallery that must fill its container, use justified rows
(measure aspect ratios, partition into balanced rows, scale each row to the
container width). Verify by asserting each row's widths sum to the container.

### Lesson 14 — Never invent personal data

**Bug (avoided).** Asked to auto-fill team LinkedIn URLs, search produced
name-collision candidates that couldn't be verified.

**Rule.** Personal data (emails, profile links, roles) is only ever entered
from a source the team supplied. Flag the gap; never guess. A plausible-looking
wrong link attached to a real student is worse than a missing one. This also
applies to technical specs — see Content Accuracy Rules in `AGENTS.md`.

### Lesson 15 — Verify with the real thing, and say what you actually checked

**Observed.** During this work the in-app browser's screenshot tool was
unreliable, and programmatic `window.scrollTo` did not always drive GSAP's
scroll listener — producing stale transform readings that looked like bugs.
Separately, a screenshot taken before an image finished decoding looked like a
"photo not loading" bug that did not exist.

**Rules.**
- Confirm rendered output with a screenshot, not only computed styles.
- Wait for images to decode before screenshotting.
- If a measurement looks impossible, suspect the harness — cross-check another
  way (dispatch a real `scroll` event, force `ScrollTrigger.update()`) before
  "fixing" imaginary breakage.
- Report exactly what was verified and what wasn't. "Lint and build pass, and
  I measured X" is honest; implying a visual check that didn't happen is not.

### Lesson 16 — A `position: sticky` element still occupies space, and still paints above static content, after it unpins

**Bug.** On Flight Performance and Outreach, a whole section's title/body was
invisible. Not faded, not `display:none` — `document.elementFromPoint()` on
the exact text pixel returned the HERO's `<section>`, not the text.

**Cause.** `scrollCover`'s covering section rises via a negative top margin
that visually "erases" the hero's reserved scroll-spacer — but that trick
only cancels the *spacer*. The hero's own `<section>` still occupies its full
natural height in the document (sticky elements don't leave flow once
unpinned; they just stop tracking scroll and rest at their last position).
If the covering section's content is shorter than one viewport, whatever
comes after it starts inside the hero's leftover footprint — and because
`position: sticky` always creates a stacking context, that positioned hero
paints **above** the next, merely-static section regardless of DOM order,
wherever the two happen to overlap. The result: the hero's opaque photo
silently covers the next section's text. Confirmed by pixel math on Flight
Performance: hero footprint spanned document y 800–1600; "Overview"
(494px tall) only reached y 1294 — a 306px band where the pipeline section's
title sat, entirely hidden under the unpinned hero.

**Why it wasn't caught earlier:** About's and Join Us's covering sections
happened to have enough copy to exceed one viewport, so they never exposed
the gap. The bug was latent on every `scrollCover` page from the start; two
new pages with a short "Overview" section were what finally exposed it.

**Rule.** The section immediately after a `scrollCover` hero MUST be at
least one viewport tall — not a preference, a hard geometric requirement of
the pattern. Fixed centrally in `heroScrollCoverContentClassName`
(`min-h-[100svh]` + `flex flex-col justify-center`, both skipped under
`motion-reduce`) rather than per-page, since every current and future user of
`scrollCover` has the same latent exposure. Verify a fix like this with
`document.elementFromPoint()` on the exact text pixel, not just
`getComputedStyle().opacity` — an ancestor's own opacity/transform can read
"visible" while a sibling stacking context still paints over it.

### Lesson 17 — A reference layout's overlap can rely on a contrast the target palette doesn't have

**Bug (avoided).** Adapting UMich Solar Car's "Our Races" zig-zag (About page
competition record), reproducing its ~60px copy-above-photo overlap put every
entry's year label on top of the *previous* entry's photograph — 56px of
vertical overlap across the full column width, measured with
`getBoundingClientRect()`.

**Cause.** The reference runs two effects at once: photos packed into a nearly
continuous ribbon (8px gaps), and copy pulled up to overlap the photo band.
With a continuous ribbon, entry N+1's copy sits on the side *opposite* its own
photo — which is the *same* side as entry N's photo — so the overlap always
lands on a photograph, not empty space. On the reference's white canvas with
comparatively dark images that reads as a near-miss; white copy over a bright
photo on `bg-black` is the unreadable-text-over-media failure this file
already forbids (§1.1).

**Rule.** A reference design's overlaps and z-order tricks can depend on a
color relationship (contrast, palette) that doesn't transfer with the layout.
When adapting one, measure whether text ever lands on image pixels at the
target site's actual colors — don't assume a working reference means a safe
overlap. Here the fix was to keep the mechanic that mattered (the continuous
ribbon) and drop the one that didn't survive (the overlap).

### Lesson 18 — `calc()` on `100vw` is wrong by the scrollbar width; align by construction instead

**Bug (avoided).** A full-bleed photo paired with gutter-aligned copy
(`RaceRecord.tsx`) used `calc((100vw - 1320px) / 2 + 3rem)` to reproduce
`container-page`'s gutter. Measured at 1920px: copy left edge at 348px, the
page's own section heading at 344px — 4px off.

**Cause.** `100vw` includes the scrollbar; a centered `max-w-*` container's
rendered width does not. Any `calc()` mixing the two is off by exactly the
scrollbar width, and it's invisible unless you measure two elements that are
supposed to align, not just eyeball one.

**Rule.** Don't reproduce a container's gutter with a viewport-based formula.
Reproduce it by construction: give the cell the container's own padding
utility, cap the inner block at half the container's *content* width, and
push it to the cell's inner edge with `ml-auto`/`mr-auto`. That lands on the
container's true edge at every width because it uses the same box model the
container uses, not a parallel calculation of it.

### Lesson 19 — `requestAnimationFrame` doesn't run while the browser pane is hidden; verify rAF-driven motion with pure-function tests instead

**Observed.** Adding a count-up animation to the rocket hero stats
(`AnimatedStatValue` in `RocketHero.tsx`, using Framer Motion's `animate()`),
the counted value was stuck at its zero starting state indefinitely in the
verification browser — no amount of waiting moved it.

**Cause.** `document.hidden` was `true` in that browser tab. Every browser
pauses `requestAnimationFrame` callbacks while a document is hidden — this is
standard Page Visibility API behavior, not a bug — and confirmed here with a
bare `requestAnimationFrame` loop that never ticked for 30 seconds straight.
Framer Motion's `animate()` (and any other rAF-driven imperative animation —
this generalizes beyond Framer Motion) is built on rAF, so it cannot progress
in that state. A real visitor's foreground tab has `document.hidden === false`
and is unaffected; this only bites verification inside a harness whose render
pane isn't actively composited (same root condition as the screenshot
failures in Lesson 15, seen here from a different angle).

**Rule.** Before concluding an rAF-driven animation is broken, check
`document.hidden` — if it's `true`, the harness can't observe real-time
motion at all, and no amount of waiting will help. Verify correctness through
channels that don't need rAF to fire: extract the animation's pure math (the
interpolation/formatting function) and unit-test it directly via
`javascript_exec` for every real input the site will use; confirm the
component mounts without console errors; confirm the SSR/initial-paint markup
matches the animation's documented starting state. State plainly that the
on-screen motion itself went unverified and why, rather than letting a
"looks stuck" observation stand in as if it proved a bug.

---

## Part 3 — Checklist before calling hero/scroll work done

1. `npm run lint` and `npm run build` clean.
2. Every hero checked at **1280×800**, **1280×713** (short laptop), **375×812**,
   and **375×667** (iPhone SE — the tightest case).
3. At rest, hero copy clears the navbar on every page. Test the page with the
   most copy (Join Us), not a typical one.
4. Scroll **down and back up** — check the seam in both directions.
5. Photo scale matches a non-animated hero (measure it).
6. Motion ratios verified: copy/fade 1:1 with content, photo 0.5:1.
7. The section right after the hero is at least one viewport tall (Lesson
   16) — check with `elementFromPoint()` on its title text, not just
   `getComputedStyle().opacity`.
8. Reduced motion collapses to the static layout.
9. `docs/CHANGELOG.md` updated; deploy and confirm 200 on the live URL.
10. State plainly what was verified — and what wasn't.
