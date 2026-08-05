# ARCHITECTURE.md — How the Site Works

## Stack

- **Next.js 14, App Router**, static/SSG output — every page prerenders at
  build time (the only runtime route is `/api/instagram`).
- **TypeScript** throughout.
- **Tailwind CSS** — theme in `tailwind.config.ts` + `src/app/globals.css`.
- **GSAP + ScrollTrigger** (`src/lib/gsap.ts`) — the Home scroll experience.
- **Framer Motion** — entrance/reveal animations on interior pages
  (`src/components/Reveal.tsx`).
- **lucide-react** — icons.

## Route map

```
src/app/
  page.tsx                  → /            Home (scroll experience, see below)
  about/                    → /about
  rockets/                  → /rockets     mission-history overview
  rockets/[slug]/           → /rockets/<slug>   per-rocket mission page
  divisions/                → /divisions
  divisions/[slug]/         → fallback template for future divisions (see below)
  divisions/<slug>/         → nine custom division pages (static routes win over [slug])
  team/                     → /team        tabbed roster
  sponsors/                 → /sponsors
  join-us/                  → /join-us     open/closed computed at build time
  contact/                  → /contact
  api/instagram/route.ts    → /api/instagram  (needs env vars, see ROADMAP)
  layout.tsx                → global fonts, Navbar, Footer
  globals.css               → design system utilities
```

**Note:** as of 2026-07-29 **all nine divisions** are hand-built static routes
that intentionally override the generic `[slug]` template — Next.js prefers
static routes over dynamic ones, and each slug is listed in that route's
`CUSTOM_DIVISION_PAGES` set so it isn't generated twice:

| Route | Organizing idea |
| --- | --- |
| `launch-vehicle` | photo-led build story |
| `flight-performance` | numbered simulation figure plates |
| `recovery` | video-led recovery sequence |
| `payload` | year-rail mission archive (7 cycles) |
| `airbrakes-apogee-control` | the control loop: sense → decide → actuate |
| `business` | funding channels, for members *and* sponsors |
| `safety` | on paper → on the pad → in front of an inspector |
| `outreach` | organized by audience |
| `social-media` | capture → publish → reach |

`[slug]` therefore generates nothing today. It is kept deliberately: a
division added to `src/data/divisions.ts` gets a complete, correct page with
no code, and can be promoted to a custom route later.

## The Home experience

`/` renders `<HomeExperience/>` (`src/components/home/v2/`):

```
HomeExperience.tsx     orchestrator; registers ScrollTrigger, stacks the scenes
  HeroScene.tsx        Scene 0 — title + Koeia shadow
  CentralStage.tsx     Scenes 1–6 — Koeia stays fixed & centered while content
                       swaps around it (about, team metrics + 360° rotation
                       frames, rocket fleet, divisions wireframe, sponsors)
  FollowUsPosts.tsx    Instagram grid (live API or fallback)
  FinalCTAScene.tsx    Scene 7 — team photo + join/sponsor CTAs
```

Shared plumbing:

- `src/components/home/useScene.ts` — per-scene GSAP timeline hook.
- `src/lib/gsap.ts` — GSAP + ScrollTrigger registration (client-only).
- All copy/assets: `src/data/home.ts` (`heroCopy`, `homeV2Assets`,
  `homeV2Copy`, `teamMetrics`, `sponsorLogos`, `sponsorLogoColumns`).
- Rotation frames: `public/images/home/scene3/frame-00..24.png` (25 frames,
  0°→360°). Background fleet images are declared inside `CentralStage.tsx`.

Animations respect `prefers-reduced-motion`
(`src/lib/useReducedMotion.ts`).

> The previous Home implementation ("v1" mission sequence) was removed on
> 2026-07-19. It exists in Git history if ever needed.

## Data files — the content layer

**All editable content lives in `src/data/`.** Pages read from these files;
editing them updates the site without touching components. See
`docs/CONTENT-GUIDE.md` for field-by-field instructions.

| File | Drives |
| --- | --- |
| `site.ts` | Name, email, taglines, sponsorship PDF path, recruitment form + deadline |
| `navigation.ts` | Navbar links |
| `home.ts` | Home scroll experience copy + assets |
| `metrics.ts` | Metric numbers used on interior pages |
| `divisions.ts` | Division cards + generated division pages |
| `rockets.ts` | Rocket overview rows + per-rocket mission pages |
| `team.ts` | Full roster; Leadership tab sections derive from `leadershipCategory` |
| `sponsors.ts` | Sponsor logo wall + "where support goes" |
| `social-links.ts` | Instagram / LinkedIn / TikTok |
| `media.ts` | Hero/section media slots for Home + interior pages |
| `instagram.ts` | Fallback posts for the Follow Us grid |

## Media resolution logic

Every media slot uses `<VideoBackground/>` (`src/components/media/`):

1. `video` set → muted, looping, `playsInline` background video.
2. else `image` set → fallback image.
3. else → polished dark DRACO placeholder. The site always looks finished.

Launch videos are compressed `.mp4` in `public/videos/rockets/<slug>.mp4`;
raw `.mov` masters are archived outside the repo (see `docs/MEDIA-GUIDE.md`).

## Recruitment open/closed

`join-us/page.tsx` compares `recruitment.deadline` (`src/data/site.ts`)
against the **build** date. Past deadline → "Applications Closed" state
automatically on the next deploy. New cycle → update `deadline` +
`deadlineLabel`, redeploy.

## Design system

- Fonts: Archivo (display), IBM Plex Sans (body), IBM Plex Mono (technical
  labels), Mokoto (brand accents, `src/app/fonts/`).
- Near-black `ink` background scale; DRACO violet `brand` accent scale;
  `platinum`/`steel`/`lavender` text tones.
- Utility classes in `globals.css`: `.label`, `.display-hero`,
  `.bg-tech-grid`, `.scrim-*`, `.grain`, `.wireframe-dark`, etc.
