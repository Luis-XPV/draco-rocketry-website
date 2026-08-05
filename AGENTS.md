# AGENTS.md — DRACO Rocketry Website

Single source of truth for **all** AI agents (Claude Code, Codex, or any other)
and human contributors working on this project. `CLAUDE.md` imports this file —
do not duplicate rules there.

## Project Overview

Official website for **DRACO Rocketry Team**, a student-led high-power rocketry
team from the University of Puerto Rico at Mayagüez (UPRM).

The website must feel professional, cinematic, aerospace-grade, sponsor-ready,
and it cannot look AI-generated.

Primary visual benchmark: https://www.spacex.com/ — inspiration for cinematic
aerospace design quality only. Do not copy SpaceX branding, logos, text,
images, videos, layouts, code, or assets. The site must clearly belong to DRACO.

**Live production:** https://draco-rocketry.vercel.app/

## Main Goals

- Attract sponsors and industry partners.
- Recruit active UPRM students.
- Present DRACO's rockets, divisions, team members, sponsors, mission, and story.
- Represent Puerto Rico's aerospace talent professionally.

## Documentation Map

Detailed docs live in `docs/`. Read the one relevant to your task:

| File | What it covers |
| --- | --- |
| `docs/DESIGN-RULES-AND-LESSONS.md` | **Read before touching heroes, scroll animation, or media.** Layout invariants, the scroll-cover motion contract, and every bug already fixed once — with the rule that prevents repeating it |
| `docs/ARCHITECTURE.md` | How the site actually works: App Router, Home scroll experience (GSAP), media resolution, data files |
| `docs/CONTENT-GUIDE.md` | How to edit every type of content (team, rockets, divisions, sponsors, recruitment) |
| `docs/MEDIA-GUIDE.md` | Where photos/videos go, naming conventions, ffmpeg recipes, optimization rules |
| `docs/DEPLOYMENT.md` | Vercel deploys, GitHub flow, pre-deploy checklist |
| `docs/WORKFLOW.md` | The loop-engineering work cycle every task follows |
| `docs/SEASON-HANDOFF.md` | Annual transition guide for the next maintainer |
| `docs/ROADMAP.md` | Prioritized improvement ideas (P1/P2/P3) |
| `docs/CONTENT-BACKLOG.md` | Missing data, photos, and pending content |
| `docs/CHANGELOG.md` | Log of major changes by date |

## Tech Stack

Use the existing stack. Do not change it unless explicitly asked.

- Next.js 14 App Router (static/SSG output)
- TypeScript
- Tailwind CSS
- **GSAP + ScrollTrigger** — powers the scroll-driven Home experience
- Framer Motion — used for reveal/entrance animations on interior pages
- lucide-react

## Work Rules (apply to every task)

1. Follow the loop in `docs/WORKFLOW.md`: Backlog → Plan → Build → Verify →
   Deploy → Document → Review.
2. Inspect relevant files before modifying them. Do not edit blindly.
3. Make focused changes only to the necessary files. Preserve existing
   functionality. Avoid deleting files unless explicitly instructed.
4. Keep editable content centralized in `src/data/` — never scatter it across
   components.
5. Run `npm run build` (and `npm run lint`) after major changes; fix errors
   before saying the task is complete.
6. Visually verify affected pages in a browser (Playwright MCP or equivalent)
   after UI, layout, routing, navigation, or media changes. Key pages: Home,
   About, Rockets, Divisions, Team, Sponsors, Join Us, Contact. For hero,
   scroll, or media work follow the checklist in
   `docs/DESIGN-RULES-AND-LESSONS.md` (multiple viewport sizes, both scroll
   directions, the page with the most copy).
7. **Deploy automatically after every completed task — do not wait to be
   asked.** As soon as a requested change is built and verified (lint + build
   pass, affected pages checked), run `npx vercel --prod --yes` and confirm
   the live link returns 200, without pausing for confirmation first. See
   `docs/DEPLOYMENT.md`. This is standing authorization for that one command;
   it does not extend to git commits, which are only made when the user
   explicitly asks.
8. Document: update `docs/CHANGELOG.md` and any affected doc.
9. Summarize at the end: what changed, files modified, what was tested, what
   still needs review.

## MCP Usage (for agents with MCP access)

- **Filesystem MCP** — inspecting and editing project files.
- **Playwright MCP** — browser verification after UI changes.
- **Context7 MCP** — current docs for Next.js, Tailwind, GSAP, Framer Motion,
  TypeScript, Vercel. Do not rely on memory for library-specific syntax.
- **Graphify MCP** — analyzing DRACO reports and historical content. The source
  material lives **outside this repo** at `..\Information Draco\` (Reports,
  Pictures, Logos, media masters).
- **Figma MCP** — only when a Figma design/frame is explicitly provided.

If an MCP is disconnected, say which one and continue with available tools
unless it is required for the task.

## Content Accuracy Rules (never violate)

- **Do not invent technical details.** If a value is missing from the reports,
  say it is missing — the UI shows "Data pending" placeholders by design.
- Separate predicted values from measured flight results. Include units.
- Do not say Launch Vehicle does CFD. Launch Vehicle owns structural design,
  manufacturing, assembly, and integration of all rocket components.
- Flight Performance owns simulations and analysis: OpenRocket, RASAero II,
  CFD, RocketPy, Monte Carlo, trajectory/apogee prediction, stability, and
  aerodynamic/performance analysis.
- Payload owns electronics, programming, sensors, embedded systems, testing,
  and mission-specific system development.
- Airbrakes & Apogee Control does not directly own CFD, RocketPy, or Monte
  Carlo. It develops the active drag control system and collaborates with
  Flight Performance for simulation and aerodynamic validation.
- Do not show sponsorship tier prices on the website — the Sponsorship
  Proposal PDF is the source for detailed tiers.
- Do not add bios to team member cards. No search bar on the Team page.
- Do not include UPRM in the footer unless explicitly requested.
- Avoid exaggerating performance claims. Sponsor-facing text stays
  professional and readable.

## Official Contact & Links

- Email (sponsors + contact): `draco.uprm2023@outlook.com`
- Instagram: https://www.instagram.com/draco.uprm?igsh=MW93aGw1c3V4bXZi
- LinkedIn: https://www.linkedin.com/company/dracoupr/
- TikTok: https://www.tiktok.com/@draco.uprm2024?_r=1&_t=ZP-96cNIhJHYYJ
- Recruitment Google Form: https://forms.gle/5fS4qN3WxZn4GAjMA

## Recruitment State

The Join Us page computes open/closed **automatically at build time** from
`recruitment.deadline` in `src/data/site.ts`. The 2025–2026 cycle closed on
June 13, 2026, so the page shows **"Applications Closed"**. For a new cycle:
update `deadline` + `deadlineLabel` and redeploy (see `docs/SEASON-HANDOFF.md`).
Keep the main message: **"No Experience Required. Commitment Matters Most."**

## Design Direction

The website should feel: cinematic, premium, aerospace-grade, professional,
minimal but powerful, media-driven, not AI-generated.

Use: black / near-black backgrounds; white primary text; violet/purple as a
restrained accent; cool gray / platinum / lavender secondary accents; bold
typography; dark overlays; cinematic full-width media sections; minimal but
strong CTAs; clean responsive layouts.

Avoid: excessive purple glow, generic gradient blobs, too many identical
cards, excessive glassmorphism, random decorative elements, overly rounded
SaaS-style design, repetitive AI-looking feature sections, childish choices.

Be critical with design. If a section looks generic or AI-generated, redesign
it — preserve content architecture and functionality, improve weak visual
execution aggressively when asked to redesign.

## Team Page Rules

Tabs must remain: Leadership Team, Launch Vehicle, Flight Performance,
Payload, Recovery, Airbrakes & Apogee Control, Safety, Business, Outreach,
Social Media.

Member cards show only: photo or placeholder, name, position, division,
major, LinkedIn button, Resume button. No bios. Separate Division Leadership
from Division Members.

## Sponsors Page Rules

Keep: Sponsorship Proposal PDF download, sponsor email CTA, sponsor logo
wall, sponsor impact messaging. No prices on the website.

## Media Rules

Full details in `docs/MEDIA-GUIDE.md`. Non-negotiables:

- Videos served by the site are compressed local **.mp4** (H.264): muted,
  autoplay, loop, playsInline, dark overlay, with a fallback image.
- **Never commit or deploy raw `.mov` masters** — they are archived outside
  the repo in `..\Information Draco\Website media masters\`.
- Media resolution logic: video → fallback image → polished DRACO placeholder.
- Keep media paths centralized in data files.
- Avoid too many autoplay videos on one page; no unreadable text over video.

## Preserve Existing Functionality

Do not break: routes, existing pages, data files, team tabs, division links,
sponsor PDF download, Google Form link, social links, mailto links,
responsive behavior, placeholders, editable data structure, current content
architecture. This project must remain easy to update.

## Commands

```bash
npm run dev     # local development
npm run build   # production build — run after major changes
npm run lint    # lint
npx vercel --prod --yes   # deploy to production (project already linked)
```
