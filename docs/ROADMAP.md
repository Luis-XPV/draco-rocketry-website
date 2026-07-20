# ROADMAP.md — Prioritized Improvements

Ideas approved for future work, ordered by priority. Work them through the
loop in `docs/WORKFLOW.md`. Effort: S (< 1 session), M (1–2 sessions),
L (multi-session project).

## P1 — Mission-critical

| Item | Effort | Notes |
| --- | --- | --- |
| Image optimization pass | M | Convert heavy PNG/JPG to WebP/AVIF; ensure everything renders via `next/image`. Biggest wins: rocket renders, gallery photos. `rocket-ii/conops` already done (26 MB → 627 KB). |
| Lighthouse / Core Web Vitals audit | M | Run against production, mobile first. Target LCP < 2.5 s on Home. The GSAP Home with heavy media is the critical path. Record scores in CHANGELOG before/after fixes. |
| SEO foundation | M | `sitemap.xml`, `robots.txt`, per-page Open Graph images (sponsor links shared by email/LinkedIn should show a cinematic card), JSON-LD Organization schema. |
| Vercel Analytics | S | One-line install. Measure sponsor/student visits, top pages, geography. Without data the site's mission can't be measured. |
| Complete missing rocket data | M | Use Graphify on `..\Information Draco\Reports\` to fill achieved apogees, motors, competition results. Several rockets show "Data pending". Never invent values. |
| Season results section | M | Per-season page or section: competition, result, lessons learned. The format industry sponsors respect. |

## P2 — Meaningful improvements

| Item | Effort | Notes |
| --- | --- | --- |
| Sponsor impact metrics | S | Concrete numbers on /sponsors (active students, launches, outreach reach) instead of generic messaging. Source values from reports — no invention. |
| Accessibility audit | M | Contrast over video, keyboard navigation, complete alt text. `prefers-reduced-motion` already respected — good baseline. |
| Branded 404 page | S | `src/app/not-found.tsx` with DRACO styling — current default looks generic. |
| Instagram integration env vars | S | `INSTAGRAM_ACCESS_TOKEN` + `INSTAGRAM_USER_ID` in Vercel so FollowUsPosts shows live posts. |
| Per-division media | M | Photos/clips for each division page (sourced from `..\Information Draco\Pictures\Divisions_photos`). |
| Component hotspots for older rockets | M | `componentHotspots` mapping pending for starfire/draco (TODOs in rockets.ts). |

## P3 — Long-term

| Item | Effort | Notes |
| --- | --- | --- |
| Bilingual ES/EN | L | Local PR sponsors vs US industry. Next.js i18n routing; doubles content maintenance — decide deliberately. |
| Dependency upgrade | L | Next 14 → 15+, React 18 → 19. Risky: GSAP/ScrollTrigger integration and App Router changes. Plan as its own project with full visual regression pass. |
| External video hosting | M | If video weight grows (Mux/Cloudflare R2/YouTube embeds), move launch footage off the repo. Current compressed .mp4 set (~119 MB) is fine for now. |
| Alumni page | M | Where past members are now — recruiting + sponsor credibility. |
| Photo gallery per competition year | M | Curated galleries from `..\Information Draco\Pictures\`. |

## Done

| Date | Item |
| --- | --- |
| 2026-07-19 | Project reorganization: Git repo, cleanup, dead code removal, docs/ system, launch videos live (see CHANGELOG) |
