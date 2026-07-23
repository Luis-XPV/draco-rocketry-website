# CHANGELOG.md

Log of meaningful changes, newest first. One dated entry per work session or
deploy that changed something users or maintainers can notice.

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
