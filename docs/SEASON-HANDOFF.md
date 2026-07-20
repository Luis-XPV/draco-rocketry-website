# SEASON-HANDOFF.md — Annual Transition Guide

DRACO's roster and leadership change every academic year. This checklist is
for whoever inherits the website. Following it start-to-finish (one or two
work sessions) keeps the site current for the new season.

## 0. Access you need

- [ ] GitHub repo access (ask the previous maintainer to add you)
- [ ] Vercel project access (`draco-rocketry`)
- [ ] The `..\Information Draco\` source-material folder (reports, photos,
  logos, media masters)
- [ ] The team's Outlook email + social accounts (for links/updates)
- [ ] Node.js 24 + npm installed locally; run `npm install`, then `npm run dev`

Read `README.md`, then `AGENTS.md`, then `docs/WORKFLOW.md`. Skim
`docs/ARCHITECTURE.md`.

## 1. New season roster

- [ ] Update `src/data/team.ts`: new leadership (captain, co-captain, systems,
  division leads, business/PR) and members. Field guide:
  `docs/CONTENT-GUIDE.md`.
- [ ] Collect member photos → `public/images/team/` (compressed .jpg).
- [ ] Update LinkedIn/resume links where available.

## 2. Recruitment cycle

- [ ] New Google Form? Update `recruitmentForm` in `src/data/site.ts`.
- [ ] Set `recruitment.deadline` + `deadlineLabel` for the new cycle.
- [ ] Deploy — the Join Us page switches to "open" automatically.

## 3. New rocket / season results

- [ ] Add the new season's rocket to `src/data/rockets.ts` (status:
  "In Development" until it flies). Never invent technical values.
- [ ] After competition: add achieved apogee, results, lessons, gallery
  photos, and compressed launch footage (`docs/MEDIA-GUIDE.md`).
- [ ] Update the previous rocket's status ("Flown" / "Competed").
- [ ] Update `teamMetrics` in `src/data/home.ts` (member count, rockets
  developed) if changed.

## 4. Sponsors

- [ ] Update `src/data/sponsors.ts` + logo files for new/departed sponsors.
- [ ] Update the Home sponsor strip (`sponsorLogos` in `src/data/home.ts`)
  if the headline sponsors changed.
- [ ] Replace `public/documents/draco-sponsorship-proposal.pdf` with the new
  season's proposal (keep the filename).

## 5. Housekeeping

- [ ] Verify social links still work (`src/data/social-links.ts`).
- [ ] Review `docs/CONTENT-BACKLOG.md` and `docs/ROADMAP.md`; reprioritize
  for your season.
- [ ] Run the full verify + deploy loop (`docs/WORKFLOW.md`).
- [ ] Add a CHANGELOG entry: "Season 20XX–20XX handoff complete".

## 6. Before you graduate 🎓

- [ ] Add your successor to GitHub + Vercel.
- [ ] Hand over the `..\Information Draco\` folder (it is NOT in the repo).
- [ ] Walk them through this file.
