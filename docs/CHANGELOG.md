# CHANGELOG.md

Log of meaningful changes, newest first. One dated entry per work session or
deploy that changed something users or maintainers can notice.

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
