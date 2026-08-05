# CHANGELOG.md

Log of meaningful changes, newest first. One dated entry per work session or
deploy that changed something users or maintainers can notice.

## 2026-08-05 — Launch videos updated for Forest Wyvern, Starfire, Draco — audio kept

New raw `.mov` masters were supplied for all three (390 MB, 246 MB, 251 MB —
portrait 1206px sensor frames with a `rotation:-90` display matrix, i.e.
actually landscape once rotation is applied; verified this by extracting
and visually comparing a frame from source vs. compressed output before
trusting the dimensions, since ffprobe reports the raw vs. rotated size
differently across contexts). Each carried a real AAC audio track — per the
user's explicit instruction, the audio was kept, not stripped.

- **Compression:** `-c:v libx264 -crf 26 -preset medium -c:a aac -b:a 192k
  -movflags +faststart`, no `-an`, no resolution downscale (source was
  already a modest 1206px‑short‑edge). Results: draco 390 MB → 59.5 MB,
  forest-wyvern 246 MB → 33.6 MB, starfire 251 MB → 26.4 MB — all comfortably
  in the "tens of MB" range `docs/MEDIA-GUIDE.md` targets, with the audio
  track intact in all three (confirmed via `ffprobe`, not assumed).
- **`LaunchVideo.tsx` — removed the hardcoded `muted` attribute.** This
  component (the controls-based launch-footage player embedded in each
  rocket's gallery, separate from the sitewide muted-autoplay-loop
  background-video convention in `VideoBackground`/`LoopVideo`) never had
  `autoPlay` or `loop` to begin with — playback only ever starts from a
  visitor pressing the native play button. Browsers only block *unmuted
  autoplay*; user-initiated playback is exempt, so removing `muted` here
  carries none of the risk the sitewide convention exists to avoid.
  Confirmed `koeia.mp4` has no audio stream at all, so this shared-component
  change is a no-op for Koeia's page — it only changes anything for the
  three rockets that now actually have audio.
- Raw `.mov` masters archived to `..\Information Draco\Website media
  masters\launch-videos-2026-08-05\` and removed from `public/videos/rockets/`
  (never deployed, per the existing `.mov` rule — and this is exactly the
  file-size category that broke a deploy two entries above).

**Verified.** Lint, typecheck, and a clean production build (27 pages)
pass. Confirmed in-browser for all three rockets: the video element has
`muted: false`, `controls: true`, `autoplay: false`, `loop: false`, and the
correct `.mp4` source; a ranged fetch of the source returns `206
video/mp4`. Visually compared a source vs. compressed frame to rule out a
rotation bug before shipping.

## 2026-08-05 — Starfire Key Subsystems: narrowed to C.H.I.L.D. payload only, two new photos

`src/data/rockets.ts` — Starfire's `subsystemHighlights` previously listed
three entries (All-Composite Airframe, C.H.I.L.D. Payload, Drag Reduction
Through Paint), none with a photo. Per the user's request, narrowed the
section to cover only the C.H.I.L.D. payload — the other two facts weren't
lost, they were already documented in this rocket's `summary`,
`materials`, `designFeatures`, and `achievements` fields, just not
duplicated here too.

Split into two entries so each of the two supplied photos gets its own
figure rather than competing for one image slot (the shared
`SubsystemHighlights` component only renders one image per entry):

- **C.H.I.L.D. Coaxial-Helicopter Payload** — the exploded parts view
  (`child-payload-exploded-view.jpg`): counter-rotating rotor blades and
  gearing, an ultrasonic sensor, battery packs, and the 3D-printed orange
  housing.
- **Assembled & Ground-Tested** — the same payload standing assembled
  outdoors (`child-payload-ground-test.jpg`), the ground check before it
  flew inside Starfire.

**Media.** `C.H.I.L.D. Payload Exploded View.png` (1.18 MB, no alpha
channel — confirmed opaque via `pix_fmt=rgb24`, not assumed) converted to
`.jpg` at full resolution (992×1586), same rationale as recent conversions:
ordinary opaque render, not a case needing the "ask before resizing" rule.
`Payload.jpg` (already a normal-sized real photo, 1128×1296) simply
renamed — it's the same underlying ground-test photo already used on the
Payload division's mission archive (a legitimate reuse across two pages,
not a mixup). Both renamed to lowercase-kebab, descriptive names. Raw PNG
archived to `..\Information Draco\Website media masters\
starfire-subsystems-2026-08-05\`.

**Verified.** Lint, typecheck, and a clean production build (27 pages)
pass. Confirmed in-browser: the page now shows exactly two Key Subsystems
headings ("C.H.I.L.D. Coaxial-Helicopter Payload", "Assembled &
Ground-Tested" — no more All-Composite Airframe / Drag Reduction Through
Paint cards), both images return 200, alt text matches what's pictured.

## 2026-08-05 — Deploy blocker cleared: stray oversized folder, broken sponsor PDF link, missing STEMnaut photo

Three issues found while trying to deploy the Forest Wyvern subsystem work
below — none caused by that work, all pre-existing in the working tree, all
flagged to the user before touching anything, per the safety rule about
unexpected file state:

- **`public/documents/DRACO_old_reports/`** — a new, untracked folder of old
  competition report PDFs (several 100–200 MB, one at 205 MB) sitting inside
  `public/`, the served directory. This is why `vercel --prod` failed
  outright with "File size limit exceeded (100 MB)." User confirmed: delete
  it (it was reference material that landed in the wrong place — source
  reports belong outside the repo per `docs/MEDIA-GUIDE.md`, not in the
  deployed `public/` tree).
- **Sponsorship proposal download was broken.** The file `site.ts` pointed
  to (`draco-sponsorship-proposal.pdf`) had been deleted from disk; an
  untracked replacement existed under a different, space-and-en-dash name
  (`DRACO Sponsorship Proposal 2026–2027 .pdf`). Renamed it to
  `draco-sponsorship-proposal-2026-2027.pdf` (lowercase, no spaces — the
  usual case/whitespace safety net) and updated `site.ts`'s
  `sponsorshipProposal` field to match. Fixes the download button on
  `/sponsors`, `/divisions/business`, and the Sponsors CinematicCTA in one
  place, since all three already read from `site.ts` rather than
  hardcoding the path.
- **Forest Wyvern's STEMnaut Payload photo was also missing** —
  `payload-isometric.png` was gone from disk with nothing in `rockets.ts`
  updated to match, so that subsystem card was silently broken. User
  pointed at the real replacement, misnamed `mission-24-25.jpg` inside
  `forest-wyvern/subsystems/` (not the unrelated Payload-division file of
  the same name) — renamed it to `stemnaut-payload-section.jpg` and
  rewrote the description/alt text to match what it actually shows (a
  transparent CAD section of the nose with the electronics board and
  battery visible, not an isolated isometric payload assembly like the
  file it replaced).

**Verified.** Lint, typecheck, and a clean production build (27 pages)
pass. Confirmed in-browser: all three Forest Wyvern subsystem images
(STEMnaut, three-stage separation, motor mount) return 200, and the
sponsorship proposal PDF now resolves at its new path (200, 29 MB,
`application/pdf`).

## 2026-08-05 — Forest Wyvern: two Key Subsystems photos wired, one subsystem replaced

`src/data/rockets.ts` — Forest Wyvern's `subsystemHighlights`:

- **Three-Stage Recovery** — was text-only ("Photo coming soon"); now shows
  `three-stage-separation.jpg`, a real in-flight photo of the three recovery
  sections descending separately under the drogue, main, and payload
  parachutes.
- **Prediction Accuracy → 3D-Printed Motor Mount** — replaced entirely, not
  just given a photo. The prediction-accuracy fact (measured 4,717 ft vs.
  4,725 ft predicted) already lives in the rocket's summary text further up
  the same page, so nothing was lost by retiring the card. New copy, from
  what the user described directly (not invented, per Content Accuracy
  Rules): Forest Wyvern's motor mount was DRACO's first with 3D-printed
  center rings, printed entirely in ABS — and its success is what pushed the
  team to start considering 3D-printed plastic more seriously for
  structural components generally. Photo shows the tube with its white
  printed rings, bare and with fins installed.

**Media handling.** Both source files (`3D-printed_motor-mount.png` 2.85 MB,
`3-stage-separation.png` 1.36 MB) were confirmed as ordinary opaque photos
first — sampled a raw corner pixel to check the alpha channel (0xff = fully
opaque) rather than assuming from the RGBA pixel format — so they were
converted PNG→JPEG at full resolution (1940×1335, 1122×1122) and near-lossless
quality, the same format every other rocket photo on the site already uses,
not shrunk: 2.85 MB → 294 KB, 1.36 MB → 43 KB, purely from dropping an unused
alpha channel and the lossless-PNG→JPEG step, not from a resolution cut —
these were reasonably sized to begin with, unlike Koeia's 12,538px CAD
screenshots two entries above, so there was nothing to ask the user about
this time. Filenames normalized to lowercase-kebab (`3D-printed_motor-mount`
→ `motor-mount-3d-printed`); raw PNG masters archived to
`..\Information Draco\Website media masters\forest-wyvern-subsystems-2026-08-05\`.

**Verified.** Lint, typecheck, and a clean production build (27 pages) pass.
Confirmed in-browser: both images return 200 as `image/jpeg`, the page shows
"3D-Printed Motor Mount" (not "Prediction Accuracy") as the third subsystem
heading, and both images' alt text matches what's actually pictured.

## 2026-08-05 — Koeia: airbrakes fin count corrected, two subsystem photos enlarged

- **Fin count fixed:** Koeia's airbrakes have 4 deployable fins, not 3 —
  corrected in `src/data/rockets.ts` everywhere it was stated: the
  componentHotspots entry (description + `details`), and the
  "Active-Drag Airbrakes" subsystem highlight (description, alt text, and
  bullet). Checked the Airbrakes & Apogee Control division page too — it
  never stated a specific count there, so nothing to fix.
- **Airbrakes and Monty Mole Payload photos ~20% bigger on desktop**
  (Avionics Bay unchanged). `SubsystemHighlights.tsx` (shared by every
  rocket page) gave each subsystem a fixed 50/50 image/text grid split with
  no per-entry sizing — added an optional `imageSize?: "large"` field to
  `SubsystemHighlight` that switches that row's desktop grid to 60/40
  instead. Since the image box keeps its fixed `aspect-[4/3]`, widening the
  column 20% (50%→60%) grows both dimensions 20% uniformly, not just width.
  Defaults to the original 50/50 for every subsystem that doesn't set it —
  verified Starfire's (unrelated) subsystem photos are untouched, still
  exactly 556×417 at 1280px.

**Verified.** Lint, typecheck, and a clean production build (27 pages)
pass. Measured in-browser at 1280px: Airbrakes and Payload boxes are
667×500, Avionics Bay is 556×417 — a precise 1.20× ratio on both
dimensions. At 375px all three collapse to the same single-column 335px
width (mobile was never split 50/50 to begin with, so nothing to enlarge
there), no horizontal overflow, zero console errors.

## 2026-08-05 — Koeia Key Subsystems: new Airbrakes and Avionics Bay photos

Replaced two `subsystemHighlights` images on `/rockets/koeia`
(`src/data/rockets.ts`): **Active-Drag Airbrakes** now uses the new
`airbrakes-assembly-cad.webp` (an isometric CAD assembly of the airbrakes
module — fins, actuation linkage, control board, top eyebolt), and
**Avionics Bay (Recovery)** now uses `preliminary-full-scale-assembly.webp`
(a section view of the airframe showing the avionics electronics board and
surrounding bulkheads/tubes) — replacing a stand-in bulkhead-FEA image and
clearing the `TODO: replace with a dedicated avionics-bay photo` comment
that had been there since the page was first wired.

**Size — asked before deciding, per the 2026-08-04 "never reduce image
quality" rule.** The two source files the user dropped in
(`Airbrakes Assembly.PNG`, `Preliminary assembly full scale.PNG`) were
CAD-software screenshots at **12,538px square, 15.3 MB and 17.2 MB** — far
beyond anything a screen can render, and explicitly the kind of case that
rule says to ask about rather than silently resize or silently ship. Asked;
user chose "reduce resolution, no visible quality loss." Both had a real
(non-opaque) alpha channel — confirmed by sampling a raw corner pixel
(0,0,0,0), not assumed from the RGBA pixel format alone — so they were
re-encoded as `.webp` with alpha at quality 92 and capped to 2400px long
edge (the existing transparency-conversion recipe in
`docs/MEDIA-GUIDE.md`), not flattened to a solid background. Result:
15.3 MB → 250 KB and 17.2 MB → 154 KB. Full-resolution originals archived to
`..\Information Draco\Website media masters\koeia-subsystems-2026-08-05\`;
the oversized raw drops (space-and-caps filenames, which also would have
been a Lesson 2 case-sensitivity problem on Vercel's Linux build) were
removed from the repo after confirming nothing else referenced them.

**Verified.** Lint, typecheck, and a clean production build (27 pages)
pass. Confirmed in-browser: both new assets return 200 as `image/webp`,
and the page's alt text matches what's actually pictured in each render.

## 2026-08-04 — Payload page: newest-first order, smaller desktop photos

- **Mission archive reversed to newest-first** (`src/app/divisions/payload/
  page.tsx`) — 2025–26 now leads, 2019–20 closes it out. Added an explicit
  `cycleNumber` field per mission (1–7, true chronological position) so the
  "Cycle NN" label stays historically accurate regardless of display
  order — without it, reversing the array would have relabeled the current
  rover "Cycle 01" as if it were the team's first-ever payload. Updated the
  section description ("newest first" instead of "in order") and a stale
  doc comment to match.
- **Mission photos ~25% smaller on desktop only** — `max-w-3xl` (768px) →
  `lg:max-w-xl` (576px), an exact 25% reduction landing precisely on an
  existing Tailwind scale step. Mobile/tablet untouched: below `lg` the
  photo was already constrained by its column width, not this cap, so
  nothing changes there.

**Verified.** Lint, typecheck, and a clean production build (27 pages) pass.
Confirmed in-browser at 1280px: display order is 2025–26 → 2019–20, cycle
labels read 07 → 01 (matching true history, not display position), and
every mission photo measures exactly 576px wide. At 375px: every photo
measures 335px (identical to before the change — column-constrained, not
affected by the new cap), no horizontal overflow. Zero console errors.

## 2026-08-04 — Team photos: scroll-reveal animation (Michigan Solar Car reference)

Added a fade + slide-up-on-scroll entrance to every member photo on `/team`
(all tabs — Leadership and all nine divisions), reusing the site's existing
`Reveal` component rather than building a new animation primitive.

- **Reference analysis first, no site changes**, per the user's request:
  inspected the University of Michigan Solar Car "Our Leadership" page by
  reading its actual CSS source (Squarespace exposes its stylesheets
  publicly), not just eyeballing it. Confirmed the mechanism precisely:
  `.preSlide{opacity:0;transform:translate(0,30%)}` → `.slideIn` forces
  `translate(0,0)` + `opacity:1 !important`, triggered by scroll-into-view
  (IntersectionObserver), not hover — verified there's no hover effect by
  checking the site-wide animation-type class (`...-type-slide`, not
  `...-type-flex`, which is what gates Squarespace's actual hover-zoom rule).
  Also found their "circle" photos are a `data-shape-mask="circle"` crop
  applied to ordinary rectangular source photos, not pre-cropped files — and
  that only the 5 Executive Committee members have photos at all (Division
  Leads are text-only). User only wanted the reveal animation; photos stay
  the rectangular `aspect-[4/5]` crop already in use, applied to the whole
  roster (not just Leadership).
- **Implementation:** widened `Reveal`'s `y` prop from `number` to
  `number | string` (`src/components/Reveal.tsx`) so it accepts a
  percentage — matching Michigan's actual mechanism (30% of the element's
  *own* height, not a fixed px amount that would look disproportionate
  across different card/breakpoint sizes). `TeamTabs.tsx`'s `MemberGrid` now
  wraps each card in `<Reveal y="30%" delay={Math.min(i * 0.05, 0.3)}>` —
  the delay-cap pattern already used throughout the division pages, so a
  long roster's last row doesn't wait a full second to appear. Kept the
  site's own existing reveal duration/easing (0.6s, the established custom
  cubic-bezier) rather than importing Michigan's plainer `ease` — the goal
  was the same fade-up mechanic, not a foreign motion feel grafted onto an
  otherwise consistent site.
- **Found and fixed a real bug during verification, unrelated to the
  animation logic itself:** the new `<Reveal>` wrapper (rendered with no
  `className`) collapsed its flex-item ancestor's width from ~270px to the
  full ~1249px container width, and the photo's `aspect-[4/5]` box
  collapsed to 0 height. Traced it, added a defensive `className="block
  w-full"` to the wrapper — then discovered the *actual* root cause was a
  stale `.next` dev-server cache built up over many hours of HMR earlier in
  this session: a full `rm -rf .next` + restart fixed it outright, with or
  without the added className. Kept the className anyway as cheap insurance
  against the same failure mode. Confirmed the exact same code, pre-fix, was
  NOT broken in production — isolating this to a local dev artifact, not a
  logic bug, before spending more time on it.

**Verified.** Lint, typecheck, and a clean production build (27 pages) all
pass. Confirmed (after the cache fix) correct geometry at 1280px (cards
270×338, matching pre-existing `aspect-[4/5]`) and 375px (156×195, same
ratio, no horizontal overflow). Confirmed the pre-reveal state is wired
correctly — `opacity:0; transform:translateY(30%)` — on cards both above and
below the fold, and that it's unchanged after switching to a division tab
(no console errors on tab switch). **Could not observe the actual reveal
trigger firing** — `document.hidden` was `true` in the verification browser,
which the project has already documented (Lesson 19,
`docs/DESIGN-RULES-AND-LESSONS.md`) as blocking real-time motion
observation in this harness; `whileInView`'s IntersectionObserver didn't
fire even after scrolling a card fully into the (hidden) viewport. The
underlying `Reveal` mechanism is unchanged and already used successfully
elsewhere across this exact site, so this is a known, previously-documented
verification gap, not a new one — worth a look in an actual browser tab.

## 2026-08-04 — Rocket heroes: final competition placement + count-up stats

- **Competition placement added to the hero for Forest Wyvern, Starfire, and
  Draco.** `competitionResult` in `src/data/rockets.ts` — "#26" (2025),
  "#17" (2024), "#15" (2023) — sourced from the same `raceRecord` numbers
  already on the About page. `RocketHero.tsx` already read this field (Koeia
  had "#11" set); the other three simply had it missing. All four flown
  rockets now show a "Result" stat alongside Apogee/Weight/Length.
- **Every hero stat now counts up from 0 on mount** — the same effect as the
  Home page's team-metrics scene (70+ Members, 9 Divisions, etc.), applied to
  each rocket page's Apogee/Weight/Length/Result. Implemented with Framer
  Motion's `animate()` (`AnimatedStatValue` in `RocketHero.tsx`), not GSAP:
  Home's counter is one tween driven by that page's giant scroll-scrubbed
  master timeline, which a standalone rocket hero has no equivalent of, and
  Framer Motion is this codebase's established choice for entrance motion on
  interior pages (GSAP stays reserved for the Home scroll experience, per
  AGENTS.md). A small parser/formatter preserves each stat's exact original
  formatting through the count (decimal places, thousands separators, and the
  "#" prefix on placements), so the counted-up display and the resting value
  are pixel-identical. Respects `prefers-reduced-motion` — the final value
  renders immediately, no count, matching every other motion primitive on
  this site.

**Verified.** Lint, typecheck, and a clean production build (27 pages) all
pass. Confirmed server-rendered HTML for all four flown rocket pages shows
the correct 4-stat layout with the right zero-state formatting per stat
("0", "0.0", "0.00", "#0"), and that the placeholder rockets (Rocket I,
Rocket II) are unaffected. Unit-tested the count's parse/format functions
directly against all ten real stat strings the site uses (4,717 / 5,102 /
47.8 / 50.7 / 11.25 / 10.5 / #26 / #17 / #15 / #11) — every one round-trips
to itself exactly at the animation's end value. **Could not visually confirm
the on-screen count-up** — the verification browser's `document.hidden` was
`true`, which pauses `requestAnimationFrame` in every browser (Framer
Motion's `animate()` is rAF-driven), so no motion could run in that pane
regardless of correctness; documented as Lesson 19 in
`docs/DESIGN-RULES-AND-LESSONS.md`. Worth a look in an actual browser tab.

**2026-08-04, same day — count-up curve tuned per feedback.** User confirmed
the effect looked right and asked for a more pronounced "slows down more and
more until it lands" deceleration, and a tighter 1s duration (was 1.8s).
Swapped the ease from Framer's standard `"easeOut"` to a steep
"easeOutExpo"-style cubic-bezier (`[0.16, 1, 0.3, 1]`). Verified the curve
itself with a pure-math cubic-bezier solver (the same rAF-avoidance
technique from Lesson 19) rather than watching it animate: sampled at every
10% of the duration and confirmed the per-step gain shrinks monotonically
the whole way — 49.4% of the distance covered in the first 10% of the
duration, then 25.8%, 12.5%, 6.3%, 3.2%, 1.6%, 0.8%, 0.3%, 0.1%, 0% — a
textbook decelerating-to-a-stop profile.

**2026-08-04, same day — duration revised to 2s.** User tried the 1s version
and asked for 2s instead, for a smoother, more visible glide into the
decelerating tail. Same easeOutExpo curve; only `duration` changed (1 → 2).

**2026-08-04, same day — stronger, decoupled deceleration.** User asked for
an even faster start with an even slower finish. The single-rate
easeOutExpo bezier couldn't do both: verified numerically that speeding up
its start by adjusting the curve always pulled its tail in by the same
move, and vice versa (a single-parameter power/exponential ease-out is
fundamentally coupled that way). Replaced it with a custom two-rate blended
exponential (`easeOutSettle` in `RocketHero.tsx`) — a fast component (rate
16) for the initial rise, a slow component (rate 8) that keeps contributing
into the back half — which decouples the two. Verified against the previous
curve for the largest stat on the site (Apogee, target 4,717): new curve is
35.2%/57.2% of the way there at 5%/10% of the duration vs. the old curve's
28.1%/49.4% (confirms the faster start); the old curve reached its final
displayed integer by 90% of the duration and sat idle for the last ~190ms,
while the new one keeps changing by single units all the way to 99% of the
duration (confirms the longer, still-visibly-slowing tail) — with a final
snap-to-target of only 8 out of 4,717 units (0.17%), small enough to read as
a continuous landing rather than a jump.

## 2026-08-04 — About hero photo updated; new project-wide rule: never reduce image quality

- **New rule, project-wide:** photos are shipped at the quality they're
  supplied at — no downscaling, no lossy recompression to shrink file size.
  Documented in `docs/MEDIA-GUIDE.md` (new non-negotiable at the top,
  replacing the old "quality ~80, max ~2400px" convention, which is kept
  struck through for context) and pointed to from
  `docs/DESIGN-RULES-AND-LESSONS.md` §1.6. Doesn't apply to video (still
  compressed for playback) or intentional PNG→WebP transparency conversion.
- **About hero photo replaced** (`public/images/heroes/about.jpg`): old file
  was 2048×1366 / 806 KB (the previous compressed convention); new one is
  4096×2732 / 2.7 MB, shipped as supplied — the first photo added under the
  new rule. Alt text updated to describe the actual frame (Lesson 3): the
  team with Forest Wyvern, a UPRM sign, and a Puerto Rico flag at the 2025
  competition venue.
- **Flagged, not changed:** this new hero photo is the same shoot as the 2025
  entry's team photo in the `RaceRecord` section further down the same page
  (different file, same scene — `forest-wyvern/gallery/team-photo-with-
  rocket.jpg`). Both now appear on `/about`. Left as-is since the user chose
  this specific photo for the hero; worth a look if it reads as repetitive.

## 2026-08-04 — About: competition record rebuilt as an interlaced zig-zag

Replaced the flat "Recognized on a national stage" list with
`src/components/sections/RaceRecord.tsx` — one entry per NASA Student Launch
cycle, each pairing that year's team photo with its result. Layout adapted
from UMich Solar Car's "Our Races" (measured in-browser, not eyeballed).

- **Data restructured.** `achievements` (flat year/title/description rows) →
  `raceRecord` in `src/data/metrics.ts`, which separates the two shapes that
  were previously flattened together: `placement` (the overall finish, the
  large numeral) and `awards` (named honors, rendered as chips). An entry with
  no recorded finish leads with its award instead, so it never reads as empty.
- **2025 and 2026 added** — #26 with the Social Media Presence 1st Place award,
  and #11, flagged as the best finish on record.
- **Three layout mechanics**, all measured against the reference: photos bleed
  to the viewport edge while copy stays on `container-page`'s gutter; photos
  sit 7–8px apart so they read as one continuous ribbon weaving side to side;
  copy is centered against its photo. Photos keep intrinsic aspect ratios.
- Renamed `Team Alabama 2023.jpg` → `team-alabama-2023.jpg` (spaces + capitals
  would have 404'd on Vercel's Linux build — Lesson 2). It was an orphan, not
  referenced anywhere, so nothing else changed.

**Two findings worth recording** (both added to DESIGN-RULES as Lessons 17–18):

1. The reference pulls each entry's copy ~60px above its own photo. Reproduced
   here, it put every year label on top of the preceding photograph — 56px of
   vertical overlap across the full 636px column, because with a continuous
   photo ribbon the copy sits on the same side as the *previous* photo. The
   overlap and the ribbon are mutually exclusive. Kept the ribbon.
2. Aligning the copy with `calc()` on `100vw` is wrong by exactly the scrollbar
   width (copy at 348px vs the section heading at 344px on a 1920px window).
   Fixed by construction — gutter on the cell's outer edge only, inner block
   capped at half the container and pushed to the column centre.

**Verified.** Clean `.next` rebuild, lint and typecheck pass, 27 pages. At
1280×800 and 1920×1000: alternation `R L R L R L`, photo gaps 7–8px, both
edges bleed, copy left edge 48px/344px exactly matching the section heading,
zero same-side collisions, zero headings covered (`elementFromPoint`). At
375×667 it collapses to a single full-bleed column, no horizontal overflow.
All ten `/about` images return 200. Zero console errors on a clean server —
an earlier `GUTTER is not defined` was a stale HMR artifact from mid-edit,
confirmed gone after restarting. Screenshots were not possible (the browser
pane wasn't compositing), so this is geometric and network verification, not
visual.

## 2026-07-29 — Custom pages for the last five divisions

Payload, Airbrakes & Apogee Control, Business, Safety, and Social Media each
got a hand-built page under `src/app/divisions/<slug>/`, wired to the new
photos and video the team supplied. All nine divisions now have custom pages;
the generic `[slug]` template is kept as the automatic fallback for any
division added to `src/data/divisions.ts` in the future.

- **Payload** — a year-rail *mission archive*: seven competition cycles
  (2019–20 → 2025–26) in order, each with its own hardware. Photographs run
  uncropped at their intrinsic ratio; white-background CAD gets a labelled
  plate so it reads as a deliberate figure. Plus a retention/release section
  pairing the stowed-rover CAD with the drive-test clip.
- **Airbrakes & Apogee Control** — structured as the *control loop* the
  division actually builds (sense → decide → actuate), each stage backed by a
  real artifact: the ACS board, the control software, the bench rig. Hero is
  the bench-test footage (new `AirbrakesHero` client component mirroring
  `RecoveryHero`). Includes an explicit ownership split — this division owns
  the mechanism, actuation, electronics, logic, and testing; **Flight
  Performance** owns CFD / RocketPy / Monte Carlo (AGENTS.md).
- **Safety** — organized around the three places safety is real: on paper
  (procedures/FMEA), on the pad (controlled operations), and in front of an
  independent inspector at competition.
- **Business** — written for two readers at once, member and sponsor. Adds a
  three-funding-channels model and a sponsor band linking `/sponsors`, the
  proposal PDF, and the team inbox. No tier prices, per AGENTS.md.
- **Social Media** — a capture → publish → reach pipeline, with the real
  published Instagram grid as the centrepiece rather than a description of it.

**Media.** `airbrakes_testing.mov` (25.4 MB) → `airbrakes-testing.mp4`
(3.4 MB, H.264, muted, `+faststart`) with an extracted poster; `.mov` master
archived outside the repo. All new stills normalized to lowercase `.jpg` at
≤2400 px (`payload_24-25.png` 18156×10212/16 MB → 2400×1350/180 KB;
`instagram.png` 12 MB → 688 KB; `NAR_inspection.JPG` 6.9 MB → 484 KB). Raw
masters moved to `..\Information Draco\Website media masters\
divisions-2026-07-29\`. Fixed two paths in `divisions.ts` that pointed at
deleted files (`payload/hero.jpg`, `airbrakes-apogee-control/hero.jpg`).

**Verified.** Lint and build clean (27 pages). Every image and video on the
five pages returns 200; zero broken paths repo-wide; zero console errors. At
both 1280×800 and 375×667: hero copy clears the navbar on all five, no
horizontal overflow, and `elementFromPoint()` on every `h2`/`h3` returns the
heading itself — the Lesson 16 exposure is clear on all five. Screenshots
were not possible in this session (the browser pane wasn't compositing), so
the checks above are geometric and network-level, not visual.

## 2026-07-29 — Rocket I & II gallery updates

- **Rocket I:** `fullscale_manufacturing.jpg` and `test_launch.jpg` were
  removed from the gallery folder (the latter turned out to be the same
  photo, relocated to Rocket II as `rocket_to_launchpad.jpg` — see below).
  Their stale references in `rockets.ts` would have 404'd, so removed both.
  Added 6 new photos: `poster_presentation.jpg`, `subscale_boattail_fins.jpg`,
  `subscale_launch_2.jpg`, `team_with_rocket.jpg`, `team_with_rockets.jpg`,
  `draco_in_tv_1.jpg`. All within the `docs/MEDIA-GUIDE.md` size guideline
  already, no resizing needed. Gallery is now 15 photos.
- **Rocket II:** added the one new photo the user pointed at directly —
  `rocket_to_launchpad.jpg` (team securing the vehicle to the rail) — into
  `galleryImages`, between `payload_preparation` and the `subscale_launch`
  sequence. Gallery is now 16 photos.
- Opened and visually reviewed every new photo before writing alt text
  (no guessing off filenames). Verified all new/changed image paths return
  `200` on both pages, gallery item counts match the data file exactly (15
  / 16), zero console errors, typecheck/lint/build clean.

## 2026-07-28 — Rocket I & Rocket II: wired real photo galleries, hero
  photos, and a page section to display them

- **New photos wired in.** 12 recovered photos for Rocket I and 16 for
  Rocket II (design reviews, manufacturing, subscale test launches, team/
  outreach, TV appearances) were already dropped into `public/images/
  rockets/rocket-{i,ii}/gallery/` but had no code path to display them —
  the `isPlaceholder` archive template these two rockets use (`src/app/
  rockets/[slug]/page.tsx`) had no Gallery section at all; only the full
  (non-archive) rocket template did. Added one, reusing the same
  `SharedElementGallery` component and copy pattern as the full template,
  gated on `galleryItems.length > 0` so it stays silent for any future
  archive rocket that still has zero photos.
- **Picked a hero photo for each**, per request, from what's already
  there — actually opened and visually reviewed all 28 candidates rather
  than guessing off filenames (team/presentation photos are gallery
  material, not hero-appropriate against RocketHero's dark-scrim
  full-bleed treatment). Rocket I: `gallery/subscale_launch.jpg` (the
  standing rocket against open Puerto Rico landscape — the cleanest, least
  cluttered composition). Rocket II: `gallery/subscale_launch_1.jpg` (an
  actual ignition/liftoff moment with smoke and blue sky — the most
  cinematic real photo in either set). Copied each to a dedicated
  `hero.jpg` (matching Koeia's convention of a hero file separate from the
  gallery array) and wired `heroImage`.
- **Updated pre-existing assets.** Rocket I's `hero-render.png`,
  `alt-render.png`, and `side.png` were 2788–3111px PNGs (RGBA, alpha
  preserved) — resized to the 2400px long-edge guideline in `docs/
  MEDIA-GUIDE.md`. All 28 new gallery photos were already within guideline
  (≤2048px, ≤600KB) — no resize needed there. Deleted a stray `graphify-
  out/` manifest that had been written inside `rocket-ii`'s image folder
  (already gitignored/vercelignored, so harmless, but doesn't belong
  there).
- **Prepared for what's still missing.** Neither rocket has confirmed
  motor, apogee, weight, or dimension data — added an explicit `// TODO`
  in `rockets.ts` next to each entry stating that rather than estimating,
  and refreshed the `summary`/`longSummary` copy (previously "photos... are
  being recovered", now inaccurate) to say photos are up and specs are
  what's still pending. The closing "Archive Mission" note on both pages
  was updated the same way ("full flight data" instead of "full mission
  documentation, photos, and flight data").
- Verified every new image path returns `200` on both pages (renders,
  hero, and all gallery photos), zero horizontal overflow at 375px and
  1280px, zero console errors, typecheck/lint/build clean.

## 2026-07-27 — Team page tabs: back to the grid selector, no icons, more
  breathing room below it

- Went back to the plain grid selector (`grid-cols-2` mobile →
  `sm:grid-cols-3` → `md:grid-cols-5` desktop, applied at every width — no
  scroll bar, no `lg`-only hybrid) instead of the mono/display-font tab
  strip from the last two entries. Dropped the icons this time: each chip
  is just a bordered button with the label, filled/lit
  (`border-brand-400/50 bg-brand-500/10 text-white`) when active.
- Increased the gap between the selector and whatever follows it — the
  "Executive Leadership" subheading under the Leadership tab, or a
  division's `<h2>` title under any other tab — from `mb-10` to `mb-16`.
  Verified ~64px of real gap in both cases (measured 76px including ~12px
  from the content panel's own entrance-animation offset, which resolves
  to 0 once that animation completes in a real browser).
- Verified: no icons in any tab, 5×2 grid at 1280px / 2×5 at 375px, zero
  horizontal overflow, active-chip styling and tab switching still work,
  typecheck/lint/build clean.

## 2026-07-27 — Team page tabs, desktop-only restyle + fixed the active
  underline animation

- Restyled the `lg:` (laptop+) grid from the previous entry per a reference
  screenshot: display-face type (`font-display`, matching page titles)
  instead of mono, tighter tracking (`0.14em` → `0.04em`) and padding
  (`px-4` → `px-1`) so names sit closer together, and small 6×6px violet
  squares between names (via `before:content-['']` pseudo-elements, skipped
  on the first tab of each row) replacing the reference's circular bullets.
  Mobile/tablet (below `lg`) are untouched — confirmed still `flex`, mono,
  11px, no separators.
- Fixed a real animation bug: the active-tab underline was a
  `motion.span` with a shared `layoutId`, so Framer Motion slid/morphed it
  from the old tab's position to the new one on every click. Swapped it for
  a plain `<span>` — confirmed via `hasAttribute('style')` that it carries
  no Framer Motion inline styles at all, so it now just appears under
  whichever tab was clicked, instantly. Same `brand-400` violet, unchanged.
- Verified: 5-column grid still exactly aligned (225px equal columns) with
  the new spacing, separator squares present/absent on the correct tabs,
  underline color and position correct after a click, zero horizontal
  overflow, typecheck/lint/build clean.

## 2026-07-27 — Team page tabs: aligned 5×2 grid on desktop, kept the
  scroll bar on mobile/tablet

- Refined the previous entry's flex-wrap: below `lg` (1024px) the tab strip
  is back to the original horizontally-scrolling single row (mobile and
  tablet both keep the swipe/scroll bar, per request). At `lg` and up it
  switches to `grid grid-cols-5` — 10 tabs land in an exact, fully aligned
  5-over-5 block (verified: both rows' 5 columns render at the identical
  229px width; row heights match within each row even though "Airbrakes &
  Apogee Control" wraps to 2 lines and its neighbors don't, since grid rows
  auto-stretch to their tallest cell).
- Verified at 375/768/1280px: mobile and tablet both keep `display:flex`
  with real horizontal scroll (content 1385px in a 375–768px container);
  desktop is `display:grid`, 2 rows × 5 columns, zero horizontal page
  overflow at any width. Tab click still switches the active pill and
  panel content correctly. Typecheck, lint, and build clean.

## 2026-07-27 — Team page tab selector: tried the icon grid, went with a
  wrapped pill strip instead

- User didn't like the icon-grid version from the previous entry. Reverted
  to the original pill-tab visual (plain text, mono uppercase, sliding
  underline indicator) — the only change from the pre-existing design is
  swapping the horizontally-scrolling single row (`overflow-x-auto`,
  `w-max`) for `flex flex-wrap`, so all 10 groups wrap onto 2 rows on
  desktop / 5 on mobile with no scrolling and no visual redesign otherwise.
- Verified zero horizontal overflow at 375px and 1280px, tab click still
  correctly switches the active pill and panel content, typecheck/lint/
  build clean.

## 2026-07-27 — Replaced Team page's scrolling tab strip with an icon grid

- `TeamTabs.tsx`'s division selector was a single-row, horizontally
  scrolling tab strip — all 10 groups (Leadership + 9 divisions) required a
  swipe/scroll to discover on mobile and narrower desktop widths.
- Replaced it with a wrapping grid (`grid-cols-2` mobile → `sm:grid-cols-3`
  → `md:grid-cols-5` desktop, an exact 2×5 fit with no orphan row) of
  icon + label chips — every group visible and one tap away, no
  scrolling. Reused each division's existing `icon` field from
  `src/data/divisions.ts` (already defined, previously unused anywhere in
  the app) plus a new `Users` icon for Leadership. Active state matches the
  site's existing brand-violet accent (`border-brand-400/50 bg-brand-500/10
  text-white`).
- All 10 category labels required by `AGENTS.md`'s Team Page Rules are
  unchanged — only the selection UI changed, not the taxonomy.
- Verified: exact 2-row/5-row grids at 1280px and 375px with zero
  horizontal overflow, tab-click correctly switches the active chip and
  panel content, and the `/team?division=<slug>` deep link used by every
  division page's CTA still opens directly on the right tab. Typecheck,
  lint, and build clean.

## 2026-07-27 — Updated home Scene 7 (final CTA) team photo

- New photo dropped in at the correct path
  (`public/images/home/scene7/team-cta.jpg`, referenced by
  `homeV2Assets.teamPhoto` in `src/data/home.ts`), but at 4096×2730 —
  well over the ~2400px long-edge guideline in `docs/MEDIA-GUIDE.md`.
  Downscaled to 3600×2400 with `ffmpeg` at near-lossless quality (`-q:v 2`,
  1.5 MB → 1.0 MB) to preserve visual fidelity while matching the size
  convention every other full-bleed image on the site already follows.
  Verified `200` locally and in production.

## 2026-07-26 — Extended the neon glow to icon-only social/nav buttons

- New `src/components/ui/IconGlow.tsx`: the same white → violet neon-edge
  concept from `Button.tsx`, adapted to a circle instead of a straight
  hairline — a soft blurred halo (`-inset-1`, `blur-[6px]`) that fades in on
  a named `group/icon:hover`. Same free ride on the site-wide
  `prefers-reduced-motion` rule; `aria-hidden`/`pointer-events-none` so it
  never affects the hit target.
- Wired into `SocialLinks.tsx` (Instagram/LinkedIn/TikTok — used in the
  Footer) and the Navbar's mobile hamburger toggle, the two places with a
  defined circular bordered surface (`rounded-full border ... bg-white/
  [0.04]`) matching what `Button.tsx` already requires for the glow to read
  against.
- Deliberately left untouched: `MobileMenu.tsx`'s own social icons (styled
  bare, no border/fill — same reasoning as why `Button`'s `ghost` variant
  skips the glow) and `MemberCard.tsx`'s per-member LinkedIn/email icons
  (dense, repeated per team card, not part of the site's global nav/social
  chrome).
- Verification note: this pane's hit-testing is unreliable for real hover
  simulation this session (confirmed — `elementFromPoint` on the toggle
  button's own coordinates returned an unrelated SVG line, likely the same
  non-compositing issue that's affected transitions/rAF all session).
  Verified instead by (1) confirming the compiled Tailwind rule
  `.group\/icon:hover .group-hover\/icon\:opacity-70 { opacity: 0.7 }`
  exists in the stylesheet, (2) confirming the DOM structure and rest-state
  opacity (0) are correct, and (3) the identical `group-hover/NAME` pattern
  already verified with a real hover event on `Button.tsx` earlier this
  session. Zero horizontal overflow, typecheck/lint/build clean.

## 2026-07-26 — Switched buttons to the full-pill shape

- User explicitly asked for the 21st.dev reference's rounded pill shape
  (overriding the previous entry's call to keep `rounded-sm` for
  AGENTS.md's "avoid overly rounded" rule). Changed `Button.tsx`'s base
  class from `rounded-sm` to `rounded-full`.
- Verified computed `border-radius: 9999px` on every rendered button
  (primary/secondary/outline, all sizes) across the Sponsors page. No other
  logic touched — the hover lift, ring, and neon-edge glow are
  radius-agnostic and already verified in the previous entry.

## 2026-07-26 — Upgraded button micro-interactions (neon-edge glow, adapted
  from 21st.dev)

- Extended the single reusable `src/components/ui/Button.tsx` in place —
  every button on the site goes through it, so no new component and no
  page-by-page migration was needed.
- Added a `neon` prop (default `true`) that renders two `aria-hidden`,
  `pointer-events-none` hairline spans — a brighter white top edge, a
  dimmer `brand-400` (violet) bottom edge — that fade in on hover via
  `group-hover/btn:opacity-*`. Off automatically for `variant="ghost"`
  (the two ghost usages on Contact are styled as plain text links with no
  border/fill for a glow to read against).
- `primary` also gained `ring-1 ring-inset ring-transparent
  hover:ring-white/25` — a refined edge on hover. Used `ring` (box-shadow)
  rather than `border` specifically so it adds zero layout size; verified
  `h-9`/`h-11` stay pixel-identical with the ring active.
- Fixed a real, pre-existing accessibility gap along the way: the base
  class had `focus-visible:outline-none` with nothing replacing it, so
  keyboard focus was invisible on every button site-wide despite a global
  `:focus-visible` rule in `globals.css` — Tailwind's utilities layer wins
  over `@layer base` regardless of selector specificity, so that global
  rule was always losing. Added `focus-visible:ring-2
  focus-visible:ring-brand-300` directly on the button; confirmed via
  computed style that the ring now renders on keyboard focus.
- Preserved everything explicitly requested: DRACO's existing colors, the
  hover-lift (`hover:-translate-y-0.5`), typography, variant hierarchy,
  and Next.js `Link`/`<a>`/`<button>` behavior. Declined the reference's
  full-pill shape — kept `rounded-sm` since `AGENTS.md`'s Design Direction
  explicitly lists "avoid overly rounded SaaS-style design" and the rest
  of the site (cards, badges, dividers) uses sharp corners throughout.
- Verification note: the harness browser pane isn't compositing frames
  this session (confirmed earlier: `document.hidden`, 0 rAF frames), so
  CSS transitions never visibly progress through `getComputedStyle`. Used
  real (CDP) hover + focus events combined with a temporary
  `transition:none` override to read the true end-state instead of the
  mid-animation snapshot — confirmed lift, ring, and glow opacities (0.9
  top / 0.4 bottom) all land correctly on hover, and separately confirmed
  a real `:hover` + `:disabled` button shows neither the lift nor the glow
  (`group-disabled/btn:opacity-0`, `disabled:hover:translate-y-0`).
  Verified zero horizontal overflow across all buttons at 375px, and zero
  console errors. Did not get a true rendered screenshot this session.

## 2026-07-26 — Reverted the column-narrowing fix; it traded one empty-space
  problem for another

- The previous entry's fix (narrowing the header/paragraph column with
  `max-w-md`/`sm`/`xs` on Flight Performance, Launch Vehicle, Outreach, and
  Divisions) closed the vertical gap but left a large *horizontal* void
  beside the now-narrow text block — confirmed from user screenshots, e.g.
  Launch Vehicle's paragraph column sitting alone on the left half of the
  screen with nothing to its right.
- **Reverted Flight Performance, Launch Vehicle, and Outreach exactly to
  their prior design** — removed every `className` I'd added to their
  `SectionHeader`/`Reveal` calls. Per-file diffs confirm no trace of the
  narrowing remains.
- **For `/divisions`, tried a 2-column grid instead** (title left, paragraph
  right, matching About's layout) — this genuinely eliminated the
  horizontal void (`rightGap: 0`, confirmed by measuring the paragraph's
  rightmost edge against the container), but side-by-side columns take the
  *max* of the two columns' heights instead of summing them, so vertical
  content height dropped to ~190–220px — right back near the original bug's
  severity, just no longer visible as a "hole."
- Settled on reverting `/divisions` to a **plain single-column header**
  (`SectionHeader` with its `description` prop, default `max-w-2xl`, no
  custom width) — the exact same pattern already used successfully on
  About/Sponsors/Join Us/Contact. Content height 273px, title wraps to a
  normal 2 lines, paragraph sits at a natural ~672px width that reads as a
  standard paragraph column rather than a narrow, isolated island — the
  actual visual complaint. Verified zero horizontal overflow at 375 and
  1440px; typecheck, lint, and build clean.

## 2026-07-26 — Removed duplicate division blurbs; fixed empty-space outliers site-wide

- Removed the `DivisionQuickRef` num/title/summary grid added earlier today
  on `/divisions` — it restated the same nine descriptions the detailed
  `DivisionFeature` cards immediately below already show in full.
- Removing it reopened the min-h-[100svh] empty-space problem (see the
  previous entry), so audited every page using
  `heroScrollCoverContentClassName` by measuring actual rendered content
  height inside the forced-viewport-height section (not just guessing) at
  1440×900 and 375×812. Findings, content height out of 900px available:
  Sponsors 506, Join Us 426, Contact 398, About 390, Team/Rockets/generic
  division template ~104–116 (already fine — tall media panel fills it) —
  all normal. Four pages stood out as thin: Outreach 180 (as bare as the
  original Divisions bug), Launch Vehicle 230, Flight Performance 286,
  Recovery 358 (borderline, left alone).
- Fixed the main `/divisions` header, Flight Performance, Launch Vehicle,
  and Outreach by narrowing the header/paragraph column
  (`max-w-md`/`max-w-sm`/`max-w-xs`-scale) so the existing copy wraps across
  more lines instead of adding new content — the same words, more
  vertically confident, no duplication and nothing invented. Resulting
  content heights: Divisions 381, Flight Performance 410, Launch Vehicle
  326, Outreach 332 — all now in the site's normal 300–500 range instead of
  standing out as empty.
- Tried a more aggressive narrow (`max-w-[15rem]`) on Outreach first — hit
  the target number but produced 14 lines of ~3 words each, which read as
  broken rather than editorial, so backed off to `max-w-[18rem]` (11 lines,
  content height 332) instead of chasing the raw metric at the cost of
  legibility.
- Verified zero horizontal overflow at both breakpoints on every changed
  page; typecheck, lint, and build clean.

## 2026-07-26 — Fixed excessive empty space on the Divisions page group headers

- Root cause: the "Technical Divisions" and "Operations, Outreach & Support"
  headers on `/divisions` sat alone inside a section carrying
  `heroScrollCoverContentClassName`, which forces `min-h-[100svh]` — required
  so the scroll-cover hero above never covers what comes after it (Lesson 16,
  `docs/DESIGN-RULES-AND-LESSONS.md`). Every other page using that same class
  (About, Sponsors, Join Us, Contact) fills that mandatory full-viewport
  space with a paragraph and/or a supporting content grid; Divisions had only
  the bare title, so the requirement read as a ~310–370px dead zone instead
  of intentional spacing.
- Added a `description` to both `SectionHeader`s (reusing the divisions'
  existing `whatWeDo` framing, no invented copy) and a new `DivisionQuickRef`
  component in `src/app/divisions/page.tsx` — the same num/title/summary grid
  pattern as Sponsors' "reasons" and Join Us' "values", populated directly
  from each division's `summary` field in `src/data/divisions.ts` (5 columns
  for the technical group, 4 for communications).
- Verified via computed geometry at 375/768/1440px: the trailing gap dropped
  from 313px (mobile) / 368px (desktop) to 72px / 169px — now tighter than
  Sponsors' own 197px gap at the same desktop size, i.e. consistent with the
  rest of the site rather than reduced arbitrarily. Zero horizontal overflow
  at all three widths; no console errors.

## 2026-07-26 — Redesigned the mobile menu as a full-screen takeover

- New `src/components/layout/MobileMenu.tsx` replaces the old dropdown panel
  in `Navbar.tsx`: an editorial full-screen overlay — `MENU` label + `X` in a
  bar matching the navbar's height and gutters, large Mokoto nav links,
  full-bleed hairlines, then contact (email) and social zones, and a
  copyright/tagline footer. Desktop navbar (links, CTAs, `xl` breakpoint) is
  untouched.
- **Motion.** Open: surface wipes down via `clip-path` (560ms,
  easeInOutQuart) with the content stagger starting at 60% of the wipe so the
  phases overlap. Close is deliberately *not* the reverse — content fades as
  one block (140ms) then the surface wipes up, so a dismissed menu never makes
  the user wait. `clip-path` was chosen over height/scale/translate: it is
  compositor-only, so there is no per-frame reflow and no text distortion.
- **Reduced motion is handled in JS, not CSS.** The global
  `prefers-reduced-motion` block in `globals.css` only neuters CSS
  animations — Framer Motion writes inline styles frame by frame and ignores
  it. The overlay swaps to a plain 120ms opacity fade with zero stagger via
  the existing `usePrefersReducedMotion` hook.
- **Stacking (Lesson 7).** The overlay is rendered as a **sibling** of
  `<header>`, never a child: the header's `backdrop-blur-xl` creates a
  stacking context and containing block that would trap the overlay at z-50
  and render it through the blur. Verified with `elementFromPoint` that the
  overlay genuinely paints above the navbar rather than merely carrying a
  higher z-index. Sits at `z-[70]` — above the navbar (50) and the rocket
  gallery lightbox (60), below the skip link (100).
- Accessibility: `role="dialog"` + `aria-modal`, focus moves to the close
  button on open and returns to the trigger on dismissal, Escape closes,
  44px+ touch targets throughout. A full focus trap was deliberately skipped.
- `SocialLinks.tsx` — `TikTokIcon` is now exported so the menu can reuse the
  glyph instead of duplicating the path data. Footer rendering unchanged.

### Verification notes (what was and was not checked)

Verified by computed layout/geometry at 320, 375, 430, 768 and 1440px: zero
horizontal overflow, dividers full-bleed, links in Mokoto, rows ≥47px,
socials 44×44, desktop nav intact (8 links + 2 CTAs visible, trigger hidden).
Trimmed nav padding after finding the content was 854px against an 812px
viewport, which pushed the copyright below the fold; it now fits at 375 and
430, and scrolls as intended on 320×667.

**The animation itself was never observed.** The harness browser reports
`visibilityState: "hidden"` and fires 0 rAF frames in 600ms, so Framer Motion
never advances and every element sits at its `initial` value; layout was
measured by forcing the end state manually. For the same reason the
resize-to-desktop guard in `Navbar.tsx` is unverified — that pane's viewport
override changes window metrics without dispatching `resize` or media-query
`change` (confirmed: 1440→375 with both counters at 0). Motion timing,
reduced-motion behaviour, and the resize guard need a real device or browser.

## 2026-07-26 — Updated Luis Perez photo (second refresh)

- New photo dropped directly at the correct `luis-perez.jpg` path, already
  within the size guideline (1520×2283, 280 KB) — no conversion or resize
  needed. Verified `200` locally and in production.

## 2026-07-26 — Updated Luis Perez photo

- New photo arrived as `luis-perez.png` (5.3 MB, uncompressed) instead of
  the expected `.jpg`. Converted to JPEG with `ffmpeg` (dimensions
  1520×2283 were already within the ~2400px guideline) — 5.3 MB → 432 KB —
  and saved to `luis-perez.jpg`. Verified `200` locally and in production.

## 2026-07-26 — Updated Juan Gomez photo

- New photo arrived as `juan-gomez.JPG` (uppercase extension) instead of the
  expected `juan-gomez.jpg`, and slightly over the ~2400px long-edge
  guideline (1677×2516). Resized to 1600×2400 with `ffmpeg` and saved to the
  correct lowercase path. Verified `200` locally and in production.

## 2026-07-26 — Updated Adriana Pratts photo, Milena Medina photo (third refresh)

- `adriana-pratts.jpg` came in at 2175×3263 — resized to 1600×2400 with
  `ffmpeg` per the `docs/MEDIA-GUIDE.md` long-edge guideline.
- Milena's new photo arrived again as `milena_medina.JPG` (underscore,
  mixed-case) instead of the expected `milena-medina.jpg`; also oversized at
  1864×2796. Resized to 1600×2400 and saved directly to the correct
  kebab-case path, removing the stray uppercase/underscore source file.
  Verified both serve `200` locally and in production.

## 2026-07-26 — Updated Athenas, Isaly, and Milena photos (second refresh)

- Replaced `public/images/team/athenas-berrios.jpg` and
  `isaly-rodriguez.jpg` again, and `milena-medina.jpg` with a new photo.
  `milena-medina.jpg` came in at 1967×2955 (long edge over the ~2400px
  guideline in `docs/MEDIA-GUIDE.md`) — resized to 1598×2400 with `ffmpeg`;
  the other two were already within range. Verified all three serve `200`
  locally and in production.

## 2026-07-26 — Updated Athenas Berrios and Isaly Rodriguez photos

- Replaced `public/images/team/athenas-berrios.jpg` and
  `public/images/team/isaly-rodriguez.jpg` with newly provided photos,
  already dropped at the correct kebab-case filenames. Verified both within
  the `docs/MEDIA-GUIDE.md` size guideline (no resize needed) and serving
  `200` in production.

## 2026-07-26 — Wired 16 real member photos on the Team page

- New personal photos had been dropped into `public/images/team/` using
  underscore-separated, mixed-case filenames (e.g. `dianaliz_soto.jpg`,
  `isaly_rodriguez.JPG`) that didn't match the kebab-case, lowercase `.jpg`
  paths already referenced in `src/data/team.ts` — so on Vercel's
  case-sensitive filesystem these would have 404'd in production even though
  they resolved fine locally on Windows.
- Renamed all 16 files to the exact paths `team.ts` expects: Dianaliz Soto,
  Daniel Valentin, Adrian Reyes, Jose Rios, Dariem Feliciano, Yosef Santiago,
  Kevin Gonzalez, Luis Duran, Juan Gonzalez, Jared Portalatin, Xavier Torres,
  Jonathan Velez, Karelise Lopez, Jaycob Crespo, Isaly Rodriguez, Yarimar
  Viera.
- Three of the sixteen (Adrian Reyes, Isaly Rodriguez, Yarimar Viera)
  exceeded the ~2400px long-edge guideline in `docs/MEDIA-GUIDE.md`
  (2945/2656/2665px) — resized to 2400px on the long edge with `ffmpeg`,
  keeping the rest as delivered since they were already within range.
  Verified all 16 return `200` locally and in production
  (`draco-rocketry.vercel.app/images/team/<slug>.jpg`).

## 2026-07-26 — Rounded team member photo corners

- `src/components/cards/MemberCard.tsx`: added `rounded-lg` to the photo
  wrapper (the same element already clips both the real photo and the
  `InitialsAvatar` placeholder via `overflow-hidden`), giving every member
  photo on `/team` a slight corner radius. `MemberCard` has a single call
  site (`TeamTabs.tsx`), so this covers all divisions/tabs. Verified via
  computed `border-radius: 8px` on the wrapper in the browser.

## 2026-07-26 — Fixed Flight Performance readout stats stacking on mobile

- The `Readout` instrument-panel strips under Fig. 01/02 on
  `/divisions/flight-performance` (`src/app/divisions/flight-performance/page.tsx`)
  fell back to a single column with no responsive override, so on phones the
  4-stat model readout and both 3-stat readouts (stability, performance) each
  rendered as one stat per row — wasting width.
- Now: the 4-stat group is 2×2 on mobile (2 columns → 4 at `lg`), and both
  3-stat groups fit in a single row at every width. Doing this naively caused
  real overflow at 320–375px (large `display-xl` value text and
  wide-`tracking` mono labels bled past the card edges), so the `Readout`
  component's padding, value/unit font size, and label tracking now scale
  down on mobile and back up at `sm`/`lg`; the unit wraps under the value if
  needed via `flex-wrap`. Verified zero horizontal overflow at 320px and
  375px via computed layout/overflow checks (the Browser pane's screenshot
  tool was unavailable this session).
- Added a standing rule to `AGENTS.md` Work Rule 7: deploy automatically after
  every completed task without waiting to be asked — does not extend to git
  commits, which stay explicit-request-only.

## 2026-07-26 — Fixed a site-wide scroll-cover bug hiding content, plus dividers

- **Root-cause fix (Lesson 16 in `docs/DESIGN-RULES-AND-LESSONS.md`):** any
  `scrollCover` hero whose immediately-following section was shorter than one
  viewport could silently hide the section *after that* — a `position:
  sticky` hero still occupies its full height in the document even once
  unpinned, and (being positioned) always paints above later static content
  wherever the two overlap. Confirmed via `elementFromPoint()` on Flight
  Performance: the hero's leftover footprint (doc y 800–1600) swallowed 306px
  of the next section, hiding the "Model → Predict → Resolve → Bound" title
  entirely. Same cause on Outreach's "Classrooms" intro text. Fixed centrally
  in `heroScrollCoverContentClassName` — `min-h-[100svh] flex flex-col
  justify-center` (skipped under `motion-reduce`) — so every `scrollCover`
  page is guaranteed safe, not just the two that exposed it. Verified via
  `elementFromPoint()` (not just `getComputedStyle().opacity`, which reads
  "visible" even when a sibling stacking context paints over an element) on
  Flight Performance, Outreach, Launch Vehicle, About, and Join Us, plus a
  regression check on a placeholder rocket page (`rockets/[slug]`'s wrapper
  spans multiple sections — confirmed `justify-center` is a no-op there since
  content already exceeds one viewport).
- Removed the thin `border-t border-white/10` divider directly under every
  `scrollCover` hero (Flight Performance, Launch Vehicle, Outreach,
  Recovery) — it cut across the fade that's supposed to blend the hero
  seamlessly into the page.
- Removed the same divider immediately before and after the two full-bleed
  background-photo sections on the site (Launch Vehicle's "Rocket Assembly",
  Outreach's "Campus") — both the divider opening the section and the one on
  the section right after it.
- Divisions index page: swapped Outreach's card photo to
  `outreach.jpeg` (full team photo) per the user's request, replacing
  `school-visit.jpg`.


## 2026-07-26 — Custom Flight Performance and Outreach division pages

- Added the user's new photos for both divisions and gave each page its own
  layout built around what that division actually does, instead of the
  generic `/divisions/[slug]` template. Both registered as custom pages in
  `src/app/divisions/[slug]/page.tsx`'s `CUSTOM_DIVISION_PAGES` set (matching
  Launch Vehicle and Recovery's existing pattern).
- **Flight Performance** (`src/app/divisions/flight-performance/page.tsx`) —
  organized as a flight-test report: a prediction pipeline (Model → Predict →
  Resolve → Bound), then numbered simulation figures (OpenRocket vehicle
  model, RocketPy trajectory, two CFD renders) each in a bordered "figure
  plate" with a mono instrument-panel readout strip underneath. Every number
  shown is read directly off the source figure and labelled "predicted" /
  "not a measured flight result" per the Content Accuracy Rules in
  `AGENTS.md`. Left out a supplied CP/CM stability diagram — generic
  textbook-style illustration, not DRACO's own work, and the real
  OpenRocket-derived numbers cover the same point.
- **Outreach** (`src/app/divisions/outreach/page.tsx`) — organized by
  *audience* instead of activity, since that's what actually differs between
  these events: a classroom photo (school visit), an asymmetric pairing of
  industry summit vs. press coverage, and a full-bleed campus/recruitment
  section, closing on the division's impact statement. Photos keep their
  natural aspect ratios rather than the uniform grid used on Flight
  Performance — deliberately, since what makes these photos work is that
  they read as human, not as data.
- New `overlayClassName` prop on `PageHero`/`VideoBackground` — the CFD hero
  render is a bright near-white plate, and the default left-side scrim alone
  left white hero copy unreadable over it.
- Compressed and archived the supplied photos (open_house.jpg 3.3MB→483KB,
  caribbean_space_summit.png 1.5MB→160KB, noticentro.png 1.8MB→161KB,
  school_visit.png 1.4MB→154KB, the CFD hero PNG→cfd-streamlines.jpg
  216KB), masters kept in `..\Information Draco\Website media masters\`.
- Fixed `src/data/divisions.ts`'s Flight Performance and Outreach
  `image`/`indexPhoto` fields, which still pointed at files deleted in the
  previous session's photo swap (flagged then, fixed now) — repointed to the
  new `cfd-streamlines.jpg` and `school-visit.jpg`.
- Verified: `tsc --noEmit`, lint, and a full production build all clean (27
  static pages, both new routes building standalone rather than falling into
  the generic template). Checked both pages in-browser for broken images (0
  of 8 on each) and screenshotted every section on both pages.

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
