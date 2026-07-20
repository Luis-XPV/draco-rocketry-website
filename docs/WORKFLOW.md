# WORKFLOW.md — Loop Engineering

Every change to this website follows the same iterative loop. No ad-hoc work.
This keeps the site stable, documented, and easy to hand off between seasons.

```
BACKLOG → PLAN → BUILD → VERIFY → DEPLOY → DOCUMENT → REVIEW → (back to BACKLOG)
```

## 1. BACKLOG

All work starts as an entry in one of two places:

- **`docs/CONTENT-BACKLOG.md`** — missing data, photos, videos, copy.
- **GitHub Issues** — features, bugs, design changes. Use labels:
  `content`, `bug`, `design`, `media`, `performance`, `process`.

Every entry gets a priority:

- **P1** — blocks the site's mission (sponsor credibility, broken things).
- **P2** — meaningful improvement, not urgent.
- **P3** — nice to have / long-term.

Nothing gets built if it is not in the backlog first.

## 2. PLAN

Before touching code, write down (in the issue, or in chat for small tasks):

- **What** will change, in one or two sentences.
- **Which files** will be affected.
- **How it will be verified** (which pages, which behavior).
- For risky work: create a branch instead of committing to `main`.

Template:

```
### Plan
- Change: <what>
- Files: <list>
- Verify: <pages/behavior to check>
- Risk: low | medium | high (high → use a branch)
```

## 3. BUILD

- Focused changes only — touch the files in the plan.
- Content edits go in `src/data/` files, never hardcoded in components.
- Respect the Content Accuracy Rules and Design Direction in `AGENTS.md`.
- Never invent technical values — leave fields out and let placeholders show.

## 4. VERIFY

Required before any deploy:

```bash
npm run lint
npm run build
```

Both must pass. Then visually check the affected pages in a browser
(Playwright MCP for agents). Minimum checklist:

- [ ] `npm run build` succeeds with no errors
- [ ] `npm run lint` passes
- [ ] Affected pages render correctly (desktop + mobile width)
- [ ] No console errors on affected pages
- [ ] Media loads (or shows the intended fallback/placeholder)
- [ ] Existing functionality intact (nav, CTAs, downloads, forms)

## 5. DEPLOY

```bash
git add -A && git commit -m "<clear message>"
git push                      # once GitHub+Vercel are connected, this deploys
npx vercel --prod --yes       # manual deploy path (project already linked)
```

Then confirm https://draco-rocketry.vercel.app/ returns 200 and spot-check
the changed pages in production. See `docs/DEPLOYMENT.md`.

## 6. DOCUMENT

- Add a dated entry to `docs/CHANGELOG.md` (what + why, 1–3 lines).
- Update any doc the change invalidates (`MEDIA-GUIDE`, `CONTENT-GUIDE`,
  `ARCHITECTURE`, `README`).
- Check off / update the backlog entry or close the issue.

## 7. REVIEW

Periodically (monthly, or at season close):

- Re-read `docs/CONTENT-BACKLOG.md` and `docs/ROADMAP.md` — reprioritize.
- Delete stale entries; promote what matters now.
- At season close, run the full `docs/SEASON-HANDOFF.md` checklist.

## Starting an AI agent session

Recommended first prompt for Claude Code / Codex sessions:

> Read AGENTS.md and docs/WORKFLOW.md first and follow them. Task: <task>.
> Start by writing the PLAN step, then execute the loop through DOCUMENT.
