# DEPLOYMENT.md — Git, GitHub & Vercel

**Live production:** https://draco-rocketry.vercel.app/ (alias never changes
between deploys).

## Current setup

- The project is a Git repository (initialized 2026-07-19).
- Vercel project is already linked (`.vercel/project.json`); deploys run via
  CLI: `npx vercel --prod --yes`.
- `.vercelignore` excludes docs, graphify output, and any `.mov` file.

## Connecting GitHub (one-time, recommended)

1. Create a **private** repo on GitHub (e.g. `draco-rocketry-website`).
2. In this folder:

```bash
git remote add origin https://github.com/<user>/draco-rocketry-website.git
git branch -M main
git push -u origin main
```

3. In the Vercel dashboard → the `draco-rocketry` project → **Settings →
   Git** → Connect the GitHub repo.
4. From then on **every push to `main` deploys to production automatically**,
   and every pull request gets its own preview URL — share preview links for
   feedback before merging.

## Pre-deploy checklist (from docs/WORKFLOW.md)

- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] Affected pages visually verified (desktop + mobile width)
- [ ] `docs/CHANGELOG.md` updated

## Deploying

```bash
# Git-connected flow (after GitHub setup):
git push                    # push to main → Vercel deploys automatically

# Manual CLI flow (works today):
npm run build               # must pass first
npx vercel --prod --yes
```

After deploying, confirm the live site returns 200 and spot-check the pages
you changed:

```powershell
Invoke-WebRequest https://draco-rocketry.vercel.app/ -Method Head | Select-Object StatusCode
```

## Environment variables (Vercel dashboard → Settings → Environment Variables)

| Variable | Purpose | Status |
| --- | --- | --- |
| `INSTAGRAM_ACCESS_TOKEN` | Live posts in the Follow Us section | not set — fallback posts shown |
| `INSTAGRAM_USER_ID` | Same | not set |

## Rollback

- Vercel dashboard → Deployments → promote a previous deployment, or
- `git revert <commit>` + push (Git-connected flow).
