# MEDIA-GUIDE.md — Photos, Videos & Optimization

## Non-negotiable: never reduce image quality to add a photo

**As of 2026-08-04, do not downscale resolution or lossy-recompress a photo
to make it smaller before shipping it.** Add photos to the site at the
quality they were supplied at. This applies whenever a photo is added or
replaced — heroes, galleries, division pages, team photos, everywhere.

This reverses the older "quality ~80, max ~2400px" convention below, which
is kept struck through for context. It does not apply to intentional format
conversion (e.g. a transparent PNG re-encoded as `.webp` to keep alpha) or to
video, which still gets compressed per the Video rules — the concern there is
file size for playback, not photo detail. If a source photo is unreasonably
large for a phone-camera shot (tens of MB, a RAW/PSD export, etc.), ask the
user before deciding how to handle it rather than silently shrinking it.

Consequence: the "compress before adding" step below no longer applies to
photos, and there's no longer a separate step to archive a full-res master
outside the repo — the file shipped in `public/images/` **is** the master.
Archiving still applies to things that never belong in the repo at all
(`.mov` footage, PSD/RAW originals).

```
public/videos/home/        # home hero / section clips
public/videos/rockets/     # per-rocket launch footage (<slug>.mp4)
public/videos/divisions/   # per-division clips
public/videos/sponsors/    # optional sponsor footage
public/videos/about/       # optional team/about footage

public/images/home/        # home experience assets (scene1..scene7, koeia, sponsors)
public/images/rockets/     # per-rocket folders (see below)
public/images/divisions/   # division stills
public/images/team/        # member photos
public/images/sponsors/    # sponsor logos
public/images/logo/        # DRACO logo
public/images/heroes/      # interior page hero backgrounds
```

**Raw masters (original .mov footage, full-res source PNGs) are archived
OUTSIDE the repo** in `..\Information Draco\Website media masters\`.
Never commit or deploy them — `.gitignore` and `.vercelignore` both block
`*.mov` as a safety net.

## Per-rocket folder convention

```
public/images/rockets/<slug>/
  hero.jpg          → hero background photo
  hero-render.png   → render used in overview/hero contexts
  side.png          → side CAD render (overview card)
  alt-render.png    → alternate external render
  internal.png      → cutaway for the component explorer
  conops.webp       → CONOPS diagram (WebP preferred — keep alpha)
  gallery/*.jpg     → competition + team photos
  subsystems/*.png  → CAD, FEA, manufacturing shots

public/videos/rockets/<slug>.mp4  → compressed launch footage
```

Wire files via that rocket's entry in `src/data/rockets.ts`
(`video`, `videoPoster`, `galleryImages`, etc.).

## Media resolution logic (automatic)

Every slot: `video` → else `image` → else polished DRACO placeholder.
Missing media never breaks the layout.

## Video rules

- Format: **.mp4 (H.264)**, muted, autoplay, loop, `playsInline`, dark
  overlay, no audio. Always keep a fallback `image`/poster set.
- Compress BEFORE adding. Target ~1080p; keep clips tens of MB, not hundreds.
- Avoid stacking many autoplay videos on one page.

### ffmpeg recipe (the one used for the launch videos)

```bash
ffmpeg -i input.mov -vf "scale=1920:-2" -c:v libx264 -crf 27 -preset medium \
  -an -movflags +faststart output.mp4
```

- `-an` strips audio, `+faststart` enables playback before full download.
- Raise `-crf` to 28–30 for smaller files; lower to 24–26 for higher quality.
- Results on 2026-07-19: 373 MB → 38 MB (draco), 241 MB → 17 MB (starfire),
  236 MB → 22 MB (forest-wyvern), 180 MB → 42 MB (koeia).

## Image rules

- Photos (opaque): ship as supplied — **do not downscale or lossy-recompress**
  (see the non-negotiable at the top of this file). ~~`.jpg` quality ~80, max
  ~2400 px on the long edge~~ — superseded 2026-08-04.
- Diagrams/renders needing transparency: `.webp` with alpha, encoded at a
  quality high enough that it reads as visually lossless (90+):

```bash
ffmpeg -i input.png -vf "scale=2400:-2" -c:v libwebp -quality 90 output.webp
```

  (Example: rocket-ii CONOPS went 26 MB → 627 KB with alpha intact — this
  recipe is fine to keep using for transparency conversion; the quality bar
  is "looks identical," not "hits a target file size.")
- ~~Anything over ~2 MB that ships to `public/images/` should be compressed
  first~~ — superseded. A large photo ships large. If a source file seems
  unreasonably huge for what it is, ask before deciding what to do with it.

## Adding media, step by step

1. Drop the photo in the right `public/` folder using the naming conventions,
   at the quality it was supplied.
2. Reference it from the data file (`rockets.ts`, `media.ts`, `home.ts`, …).
3. Update the alt text to describe what's actually in the new frame — an
   image swap without an alt-text update is an unfinished job (see
   `docs/DESIGN-RULES-AND-LESSONS.md`, Lesson 3).
4. For video only: compress per the Video rules above, and archive the raw
   `.mov` master outside the repo.
5. Verify in the browser (fallbacks included), then deploy + changelog.
