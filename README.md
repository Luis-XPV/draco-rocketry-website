# DRACO Rocketry Team — Official Website

Official website for **DRACO Rocketry Team**, the high-power rocketry team
from the University of Puerto Rico at Mayagüez (UPRM).

**Live:** https://draco-rocketry.vercel.app/

Built with **Next.js 14 (App Router) · TypeScript · Tailwind CSS · GSAP ·
Framer Motion · lucide-react**.

## Quick start

Requires **Node.js 24** and npm.

```bash
npm install
npm run dev      # → http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # run the production build locally
npm run lint     # lint
```

## Project structure

```
src/app/          # Pages (App Router) — Home, About, Rockets, Divisions,
                  # Team, Sponsors, Join Us, Contact
src/components/   # Reusable UI (home scroll experience, cards, media, layout)
src/data/         # >>> EDIT THESE FILES TO UPDATE CONTENT <<<
src/lib/          # GSAP setup, helpers
public/images/    # Photos, renders, logos (per-section folders)
public/videos/    # Compressed .mp4 clips (per-section folders)
docs/             # Project documentation (see below)
```

**Almost all content lives in `src/data/`** — you rarely need to touch pages.

## Documentation

| Doc | Read it when you want to… |
| --- | --- |
| [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md) | Edit team members, rockets, divisions, sponsors, recruitment |
| [docs/MEDIA-GUIDE.md](docs/MEDIA-GUIDE.md) | Add photos or videos (folders, naming, compression recipes) |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Understand how the site and the Home scroll experience work |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Deploy to Vercel, connect GitHub, share preview links |
| [docs/WORKFLOW.md](docs/WORKFLOW.md) | Follow the loop-engineering work cycle for any change |
| [docs/SEASON-HANDOFF.md](docs/SEASON-HANDOFF.md) | Take over the site for a new season |
| [docs/ROADMAP.md](docs/ROADMAP.md) | See prioritized improvement ideas |
| [docs/CONTENT-BACKLOG.md](docs/CONTENT-BACKLOG.md) | See missing data/photos to fill in |
| [docs/CHANGELOG.md](docs/CHANGELOG.md) | See what changed and when |

Rules for AI agents and contributors: [AGENTS.md](AGENTS.md).

## Deploying in one line

```bash
npm run build && npx vercel --prod --yes
```

(Once the GitHub repo is connected to Vercel, pushing to `main` deploys
automatically — see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).)

## Source material

Reports, raw photos, logos, and media masters live **outside this repo** in
`..\Information Draco\`. Keep it backed up — it is the team's historical
archive and is not tracked by Git.
