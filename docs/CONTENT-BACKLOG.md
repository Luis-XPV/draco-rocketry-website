# CONTENT-BACKLOG.md — Missing Data & Pending Content

The queue of known content gaps. Work items through `docs/WORKFLOW.md`;
check off and date items when resolved. Priorities: P1 blocks credibility,
P2 meaningful, P3 nice-to-have.

## Competition record (P2) — source: `..\Information Draco\Reports\`

- [ ] **Field size for 2025 and 2026** — `raceRecord` in `src/data/metrics.ts`
  has `placement: "26"` (2025) and `placement: "11"` (2026) with no
  `fieldSize`, so those two entries render as a bare number instead of
  "#26 of 54" like 2023/2024. Add `fieldSize` once the competing-university
  count for those years is confirmed from the reports.
- [ ] **2022 result** — no entry exists between 2021 and 2023 in `raceRecord`.
  Confirm whether the team competed that cycle; if so, add the result (and a
  team photo, if one exists — Rocket II's gallery currently has none).
- [ ] **Confirm #11 (2026) is the best finish on record** — `raceRecord`
  marks it `best: true` based on the 2023–2026 numbers (15/17/26/11). If an
  earlier, unrecorded year placed higher, remove the flag or note it belongs
  to that year instead.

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

- [x] ~~Member photos missing~~ — audited 2026-07-19: all 35 current roster
  members in `src/data/team.ts` already have a real, unique photo in
  `public/images/team/` (verified every path resolves to a file). No member
  photos are missing.
- [ ] **Outreach and Social Media rosters are empty** — 0 members in
  `src/data/team.ts` for either division, and `..\Information Draco\Pictures\
  Individual pictures\Outreach\` / `...\Social Media\` contain **no photos**
  either. This is a genuine data gap, not a wiring issue — needs names +
  photos from the team (has the team recruited into these divisions yet?
  they're required Team-page tabs per `AGENTS.md`). The page already
  degrades gracefully ("Roster coming soon.") in the meantime.
- [ ] **LinkedIn + resume links are 0/35** — no member has either field set.
  Every card currently hides the LinkedIn button and shows "Resume soon."
  Needs a data-collection pass (e.g. a form to the team) before it can be
  filled in — do not invent links.

## Media (P2)

- [x] ~~Division-page photos~~ — 2026-07-19: wired real 2025–2026 group
  photos (from `..\Information Draco\Pictures\Group photos 2025-2026\`) into
  6 divisions that had no image at all: Flight Performance, Airbrakes &
  Apogee Control, Payload, Business, Outreach, Safety. Also set the
  `/divisions` overview hero to the full-team group photo. Launch Vehicle
  and Recovery already had dedicated photo-led pages; **Social Media has no
  group photo available yet** (folder is empty in the source material).
- [x] ~~Social Media division hero image~~ — 2026-07-29: the team supplied
  `photographer.jpg` (a member shooting the vehicle at the competition field),
  now the page hero and the `/divisions` index photo.
- [x] ~~Custom pages for the remaining divisions~~ — 2026-07-29: Payload,
  Airbrakes & Apogee Control, Business, Safety, and Social Media each got a
  hand-built page built around the photos/video the team added. All nine
  divisions now have custom pages.
- [ ] Home hero video (`public/videos/home/hero.mp4`) — a real launch/pad
  clip would replace the current still-image treatment.
- [ ] Image optimization sweep of `public/images/` (see ROADMAP P1) —
  largest offenders now: `heroes/join-us.jpg` (8 MB), `heroes/team.jpg`
  (4 MB), `heroes/contact.jpg` (3.3 MB).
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
| 2026-07-19 | Audited team roster: confirmed all 35 members have real photos |
| 2026-07-19 | Wired real group photos into 6 division pages + /divisions hero |
