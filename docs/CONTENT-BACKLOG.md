# CONTENT-BACKLOG.md — Missing Data & Pending Content

The queue of known content gaps. Work items through `docs/WORKFLOW.md`;
check off and date items when resolved. Priorities: P1 blocks credibility,
P2 meaningful, P3 nice-to-have.

## Rocket data (P1) — source: `..\Information Draco\Reports\`

- [ ] Achieved apogee + motor + competition results for every rocket that
  shows "Data pending" on its page (verify each of: koeia, forest-wyvern,
  starfire, draco, rocket-ii, rocket-i). Use Graphify on the reports; keep
  predicted vs measured values separate; include units.
- [ ] Official names for the early vehicles currently called "DRACO Rocket I"
  and "DRACO Rocket II" (confirm whether official names exist).
- [ ] `componentHotspots` mapping for starfire and draco internal renders
  (TODOs in `src/data/rockets.ts`).

## Team (P1)

- [ ] Member photos missing from `public/images/team/` (cards fall back to
  initials avatars — audit which members lack photos).
- [ ] LinkedIn + resume links for members that have none.

## Media (P2)

- [ ] Division-page photos/clips from
  `..\Information Draco\Pictures\Divisions_photos`.
- [ ] Home hero video (`public/videos/home/hero.mp4`) — a real launch/pad
  clip would replace the current still-image treatment.
- [ ] Image optimization sweep of `public/images/` (see ROADMAP P1) —
  largest offenders first.
- [ ] Gallery gaps for older rockets (rocket-i, rocket-ii have few/no photos).

## Sponsors (P2)

- [ ] Confirm current sponsor list + logos are complete for 2025–2026.
- [ ] Real impact numbers for the Sponsors page (students, launches,
  outreach events) sourced from reports.

## Integrations (P2)

- [ ] Instagram env vars in Vercel (`INSTAGRAM_ACCESS_TOKEN`,
  `INSTAGRAM_USER_ID`) so Follow Us shows live posts instead of fallbacks.

## Resolved

| Date | Item |
| --- | --- |
| 2026-07-19 | Launch videos transcoded and live on production (all 4 flown rockets) |
| 2026-07-19 | rocket-ii CONOPS diagram optimized (26 MB → 627 KB WebP) |
