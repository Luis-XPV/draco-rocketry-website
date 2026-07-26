# CONTENT-GUIDE.md — Editing Website Content

Almost all content lives in `src/data/` — you rarely need to touch pages or
components. After editing, run the loop in `docs/WORKFLOW.md` (build → verify
→ deploy → changelog).

| What you want to change | Edit this file |
| --- | --- |
| Site name, email, taglines, links, PDF path | `src/data/site.ts` |
| Navbar links | `src/data/navigation.ts` |
| Home scroll experience copy & assets | `src/data/home.ts` |
| Interior-page metrics | `src/data/metrics.ts` |
| Divisions (cards + pages) | `src/data/divisions.ts` |
| Rockets / mission history | `src/data/rockets.ts` |
| Team members | `src/data/team.ts` |
| Sponsors + "where support goes" | `src/data/sponsors.ts` |
| Social media links | `src/data/social-links.ts` |
| Page hero media slots | `src/data/media.ts` |
| Instagram fallback posts | `src/data/instagram.ts` |

## Golden rule: never invent data

Optional fields left out are hidden or show clean "Data pending" / "Photo
coming soon" placeholders. If a value (apogee, motor, result) is not in the
reports, **leave the field out**. See Content Accuracy Rules in `AGENTS.md`.

## Team members — `src/data/team.ts`

```ts
{
  name: "Full Name",
  position: "Division Lead",        // or "Captain", "Member", etc.
  division: "launch-vehicle",       // slug from divisions.ts, or "leadership"
  major: "Mechanical Engineering",  // optional
  image: "/images/team/name.jpg",   // optional — falls back to initials avatar
  linkedin: "https://...",          // optional — icon greys out (non-interactive) if missing
  email: "name@upr.edu",            // optional — icon falls back to the general DRACO inbox if missing
  resume: "https://...",            // optional — currently unused (Resume button removed from cards)
  role: "lead",                     // "lead" | "co-lead" | "member"
  leadershipCategory: "division",   // "executive" | "systems" | "division" | "business"
}
```

The Leadership tab is organized by `leadershipCategory`:

- **Executive** (Captain, Co-Captain): `division: "leadership"`, `leadershipCategory: "executive"`.
- **Systems Integration**: `division: "leadership"`, `leadershipCategory: "systems"`.
- **Technical Division Leadership**: division slug + `role: "lead"`/`"co-lead"` + `leadershipCategory: "division"`.
- **Business & PR Leadership**: `division: "business"`, `leadershipCategory: "business"`.
- **Members**: division slug + `role: "member"` (no `leadershipCategory`).

The Home leadership preview and Team page derive automatically from this list.
Card rules (no bios, fixed tab list) are in `AGENTS.md`.

## Rockets — `src/data/rockets.ts`

Adding a rocket object automatically creates its `/rockets` overview row
**and** its `/rockets/<slug>` detail page. Supported fields:

```ts
{
  name, slug, year, status,     // "Flown" | "Competed" | "In Development" | "Archive"
  summary, longSummary, isPlaceholder,
  targetApogee, achievedApogee, dimensions, weight, motor, competitionLocation,
  materials: [], designFeatures: [], achievements: [], curiosities: [],
  technicalHighlights: [], payload, recovery,
  heroImage, heroRender, cadRenderSide, cadRenderAlt, internalRender,
  conopsImage, conopsCaption,
  video: "/videos/rockets/<slug>.mp4",   // compressed launch footage
  videoPoster: "/images/rockets/<slug>/hero.jpg",
  galleryImages: [{ src, alt, id?, caption? }],  // rendered by SharedElementGallery
    // (src/components/ui/shared-element-gallery.tsx) — masonry + shared-element
    // lightbox. id/caption are optional; id defaults to `<slug>-gallery-<index>`.
  componentHotspots: [{ index, label, x, y, description, details? }],
  subsystemHighlights: [{ name, description, image?, imageAlt?, bullets? }],
}
```

Current slugs (newest first): `koeia`, `forest-wyvern`, `starfire`, `draco`,
`rocket-ii`, `rocket-i`. Media folder conventions per rocket are in
`docs/MEDIA-GUIDE.md`.

## Divisions — `src/data/divisions.ts`

Each division has `summary`, `tagline`, `whatWeDo`, `coreResponsibilities`,
`tools`, `impact`. The `slug` controls the URL (`/divisions/<slug>`).
Launch Vehicle and Recovery have custom static pages that override the
template (see `docs/ARCHITECTURE.md`). Division ownership rules (who does
CFD, etc.) are in `AGENTS.md` — follow them exactly.

## Sponsors — `src/data/sponsors.ts`

Entries: `name`, optional `logo` (`/images/sponsors/<file>`), optional `url`.
Missing logos show a clean text placeholder. The Home sponsor strip is
separate — `sponsorLogos` in `src/data/home.ts`.

## Recruitment — `src/data/site.ts`

```ts
recruitmentForm: "https://forms.gle/5fS4qN3WxZn4GAjMA",
recruitment: {
  deadline: "2026-06-13T23:59:59-04:00",  // ISO date the cycle closes
  deadlineLabel: "June 13",               // label shown on the page
},
```

Open/closed is computed **at build time**: past deadline → next deploy shows
"Applications Closed" automatically. New cycle → update both fields + redeploy.

## Sponsorship proposal PDF

Replace `public/documents/draco-sponsorship-proposal.pdf` keeping the same
name, or update `sponsorshipProposal` in `src/data/site.ts`.
