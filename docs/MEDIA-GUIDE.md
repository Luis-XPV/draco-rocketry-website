# MEDIA-GUIDE.md — Photos, Videos & Optimization

## Where media lives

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

- Photos (opaque): `.jpg` quality ~80, max ~2400 px on the long edge.
- Diagrams/renders needing transparency: `.webp` with alpha:

```bash
ffmpeg -i input.png -vf "scale=2400:-2" -c:v libwebp -quality 90 output.webp
```

  (Example: rocket-ii CONOPS went 26 MB → 627 KB with alpha intact.)
- Anything over ~2 MB that ships to `public/images/` should be compressed
  first. Keep the original master in `..\Information Draco\Website media
  masters\` if it might be needed at full resolution later.

## Adding media, step by step

1. Compress the file (recipes above).
2. Drop it in the right `public/` folder using the naming conventions.
3. Reference it from the data file (`rockets.ts`, `media.ts`, `home.ts`, …).
4. Archive the raw master outside the repo if it's irreplaceable.
5. Verify in the browser (fallbacks included), then deploy + changelog.
