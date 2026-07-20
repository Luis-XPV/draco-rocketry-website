"use client";

/* eslint-disable @next/next/no-img-element -- this stage layers many transformed /
   blend-mode / canvas-aligned images where next/image's responsive sizing fights
   the fixed-scale "camera"; full-res sources keep the central rocket crisp. */
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useScene } from "../useScene";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { Button } from "@/components/ui/Button";
import {
  homeV2Assets,
  homeV2Copy,
  sponsorLogoColumns,
  sponsorLogos,
  teamMetrics,
} from "@/data/home";
import { FollowUsPosts } from "./FollowUsPosts";
import { SocialLinks } from "@/components/SocialLinks";

const FRAMES = homeV2Assets.rotationFrames;

/**
 * Scene 3 background fleet, placed around centered Koeia. Farther rockets
 * (outer pair) are smaller + darker + blurred to read as more distant.
 * Order/colors matched to the approved reference: red (2023) and black (2021)
 * on the outside, olive-gold (Wyvern) and blue (Starfire) on the inside.
 */
const scene3Bg = [
  { src: "/images/home/scene3/rockets/rocket-2023.png", left: "15%", h: "40vh", b: 0.3, blur: "2px" }, // outer left — red (Draco)
  { src: "/images/home/scene3/rockets/rocket-wyvern.png", left: "33%", h: "55vh", b: 0.62, blur: "0.6px" }, // inner left — olive/gold (Forest Wyvern)
  { src: "/images/home/scene3/rockets/rocket-starfire.png", left: "67%", h: "55vh", b: 0.62, blur: "0.6px" }, // inner right — blue (Starfire)
  { src: "/images/home/scene3/rockets/rocket-2021.png", left: "85%", h: "40vh", b: 0.3, blur: "2px" }, // outer right — black (Rocket I)
] as const;

/** Mobile flank positions follow the explicit page-width fractions:
 *  Draco at 1/6, Forest Wyvern at 1/3, Starfire at 2/3, Rocket I at 5/6.
 *  Same visual treatment as desktop — flanks may overlap Koeia on the narrow
 *  viewport; that's intended. */
const scene3BgMobile = [
  { src: "/images/home/scene3/rockets/rocket-2023.png", left: "16.67%", h: "40vh", b: 0.3, blur: "2px" }, // Draco — 1/6
  { src: "/images/home/scene3/rockets/rocket-wyvern.png", left: "33.33%", h: "55vh", b: 0.62, blur: "0.6px" }, // Forest Wyvern — 1/3
  { src: "/images/home/scene3/rockets/rocket-starfire.png", left: "66.67%", h: "55vh", b: 0.62, blur: "0.6px" }, // Starfire — 2/3
  { src: "/images/home/scene3/rockets/rocket-2021.png", left: "83.33%", h: "40vh", b: 0.3, blur: "2px" }, // Rocket I — 5/6
] as const;

export function CentralStage() {
  // Reduced-motion users get the clean stacked layout INSTEAD of the animated
  // stage — only one copy of the scene content ever exists in the DOM.
  const reduceMotion = usePrefersReducedMotion();

  const ref = useScene(({ root, c, q }) => {
    if (c.reduce) return; // reduce mode renders <StaticFallback/> instead

    const shadow = root.querySelector(".cs-shadow");
    const canvas = root.querySelector<HTMLCanvasElement>(".cs-canvas");
    const wire = root.querySelector(".cs-wire-wrap");
    const glow = root.querySelector(".cs-bg-glow");
    const ctx = canvas?.getContext("2d");

    // Rotation frames + draw helper (adjacent-frame crossfade). Only frame 0
    // loads immediately (it doubles as the static render); the other 24 wait
    // for idle time so they never compete with the hero for bandwidth.
    const imgs = FRAMES.map(() => new Image());
    imgs[0].src = FRAMES[0];
    const loadRemainingFrames = () => {
      imgs.forEach((im, i) => {
        if (i > 0 && !im.src) im.src = FRAMES[i];
      });
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(loadRemainingFrames, { timeout: 2500 });
    } else {
      window.setTimeout(loadRemainingFrames, 1200);
    }
    const draw = (ff: number) => {
      if (!ctx || !canvas) return;
      const i = Math.max(0, Math.min(FRAMES.length - 1, Math.floor(ff)));
      const nx = Math.min(FRAMES.length - 1, i + 1);
      const t = ff - i;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (imgs[i]?.complete && imgs[i].naturalWidth) ctx.drawImage(imgs[i], 0, 0, canvas.width, canvas.height);
      if (t > 0 && imgs[nx]?.complete && imgs[nx].naturalWidth) {
        ctx.globalAlpha = t;
        ctx.drawImage(imgs[nx], 0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 1;
      }
    };
    const initCanvas = () => {
      if (canvas && imgs[0].naturalWidth) {
        canvas.width = imgs[0].naturalWidth;
        canvas.height = imgs[0].naturalHeight;
      }
      draw(0);
    };
    if (imgs[0].complete && imgs[0].naturalWidth) initCanvas();
    else imgs[0].addEventListener("load", initCanvas, { once: true });

    // Initial rocket layer state: shadow visible, render(canvas)/wireframe hidden.
    gsap.set(shadow, { autoAlpha: 1 });
    gsap.set(canvas, { autoAlpha: 0 });
    gsap.set(wire, { autoAlpha: 0, scale: 1, yPercent: 0, transformOrigin: "center top" });
    gsap.set(glow, { autoAlpha: 0 });

    const overlays = [
      ".cs-about",
      ".cs-constel",
      ".cs-metrics",
      ".cs-rockets",
      // Scene 4's parent (.cs-divisions) stays visible; only the text panel
      // fades — that way the in-wireframe label flanks remain visible during
      // the full zoom + scan even after the panel is gone.
      ".cs-divisions-text",
      ".cs-sponsor-intro",
      ".cs-logos",
      ".cs-follow",
    ];
    overlays.forEach((s) => gsap.set(q(s), { autoAlpha: 0, y: 24 }));

    const metricVals = q(".cs-metric-val");
    const setMetrics = (v: number) => {
      metricVals.forEach((el) => {
        const target = Number(el.dataset.target ?? 0);
        el.textContent = `${Math.round(target * v)}${el.dataset.suffix ?? ""}`;
      });
    };
    setMetrics(0);

    const frame = { f: 0 };
    const count = { v: 0 };
    const fadeIn = { autoAlpha: 1, y: 0, duration: 2, ease: "power2.out" };
    const fadeOut = { autoAlpha: 0, y: -24, duration: 1.8, ease: "power2.in" };

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      // scrub 1.4 gives a slight lerp so the timeline glides instead of snapping
      // exactly to scroll position — feels noticeably smoother.
      scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 1.4 },
    });

    // ── Scene 1 — About ──────────────────────────────────────────────
    tl.to([".cs-about", ".cs-constel"], fadeIn, 0.2)
      .to([".cs-about", ".cs-constel"], fadeOut, 4.6)
      // shadow → render (canvas) reveal
      .to(shadow, { autoAlpha: 0, duration: 1.6 }, 4.2)
      .to(canvas, { autoAlpha: 1, duration: 1.6 }, 4.2);

    // ── Scene 2 — Team metrics + 360° rotation ───────────────────────
    tl.to(".cs-metrics", fadeIn, 6)
      .to(glow, { autoAlpha: 1, duration: 1.4 }, 6)
      .to(count, { v: 1, duration: 3, onUpdate: () => setMetrics(count.v) }, 6) // all finish together
      .to(frame, { f: FRAMES.length - 1, duration: 12, onUpdate: () => draw(frame.f) }, 6) // full revolution
      .to(".cs-metrics", fadeOut, 15);

    // ── Scene 3 — Rockets ────────────────────────────────────────────
    tl.to(".cs-rockets", fadeIn, 18.5)
      .to(".cs-rockets", fadeOut, 25)
      .to(glow, { autoAlpha: 0, duration: 1.6 }, 25.5);

    // ── Scene 4 — Divisions (wireframe zoom + scan with label flanks) ─
    // The label flanks live inside .cs-wire-wrap, so they zoom + scroll with
    // the wireframe. As the camera moves down, upper labels leave the view
    // and lower labels enter — exactly the engineering-drawing scan effect.
    // Mobile zoom is calibrated so 3/5 of the rocket fills the wire-wrap
    // (scale 5/3 ≈ 1.67 → upper 60% expands to full view), then yPercent
    // -67 pans the camera the full excess height down to the bottom 3/5.
    const sceneZoom = c.mobile ? 5 / 3 : 3;
    const sceneScanY = c.mobile ? -67 : -200;
    tl.to(canvas, { autoAlpha: 0, duration: 1.6 }, 28)
      .to(wire, { autoAlpha: 1, duration: 1.6 }, 28)
      .to(".cs-divisions-text", fadeIn, 29)
      // As the zoom begins, the left text panel fades out so the labels
      // are unobstructed during the scan.
      .to(".cs-divisions-text", fadeOut, 30)
      .to(wire, { scale: sceneZoom, duration: 3, ease: "power1.inOut" }, 30) // zoom into upper third
      .to(wire, { yPercent: sceneScanY, duration: 5 }, 33) // scan nose → boat tail
      .to(wire, { scale: 1, yPercent: 0, duration: 2, ease: "power1.inOut" }, 38) // zoom out
      // wireframe → shadow
      .to(wire, { autoAlpha: 0, duration: 1.6 }, 40)
      .to(shadow, { autoAlpha: 1, duration: 1.6 }, 40);

    // ── Scene 5.0 — Sponsor intro ────────────────────────────────────
    tl.to(".cs-sponsor-intro", fadeIn, 42).to(".cs-sponsor-intro", fadeOut, 46);

    // ── Scene 5.1 — Sponsor logos ────────────────────────────────────
    tl.to(".cs-logos", fadeIn, 48).to(".cs-logos", fadeOut, 54);

    // ── Scene 6 — Follow Us ──────────────────────────────────────────
    tl.to(".cs-follow", fadeIn, 56);
  });

  if (reduceMotion) {
    return (
      <section className="relative bg-black" aria-label="DRACO mission sequence">
        <StaticFallback />
      </section>
    );
  }

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative h-[1100vh] bg-black"
      aria-label="DRACO mission sequence"
    >
      {/* ── Animated pinned stage ─────────────────────────────────── */}
      <div className="cs-stage sticky top-0 h-screen overflow-hidden bg-black">
        {/* Backgrounds */}
        <div
          aria-hidden
          className="cs-bg-glow absolute inset-0"
          style={{ background: "linear-gradient(90deg, #000 0%, #000 30%, #100019 50%, #000 70%, #000 100%)" }}
        />
        <div aria-hidden className="absolute inset-0 bg-tech-grid opacity-[0.06] mask-radial" />

        {/* Scene 3 — background fleet (behind Koeia; farther = smaller + darker).
            Desktop shows all 4 (red 2023, olive Wyvern, blue Starfire, black 2021).
            Mobile shows only the 2 inner rockets (Wyvern + Starfire) — the outer
            pair would crowd the narrow viewport and clip the sides. */}
        <div className="cs-rockets pointer-events-none absolute inset-0">
          <div aria-hidden className="absolute inset-0 hidden lg:block">
            {scene3Bg.map((r) => (
              <img
                key={r.src}
                src={r.src}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute top-1/2 w-auto -translate-x-1/2 -translate-y-1/2 object-contain"
                style={{ left: r.left, height: r.h, filter: `brightness(${r.b}) saturate(0.92) blur(${r.blur})` }}
              />
            ))}
          </div>
          <div aria-hidden className="absolute inset-0 lg:hidden">
            {scene3BgMobile.map((r) => (
              <img
                key={r.src}
                src={r.src}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute top-1/2 w-auto -translate-x-1/2 -translate-y-1/2 object-contain"
                style={{ left: r.left, height: r.h, filter: `brightness(${r.b}) saturate(0.92) blur(${r.blur})` }}
              />
            ))}
          </div>
        </div>

        {/* Scene 1 constellation — sits BEHIND the central rocket (earlier in
            DOM = lower stack), so it never occludes Koeia. Fades with cs-about.
            Desktop: occupies the right half only (left side carries the About
            text panel). Mobile: covers the full viewport since the narrow
            screen can't fit a flank-and-text layout. */}
        <div className="cs-constel pointer-events-none absolute inset-0">
          <img
            src={homeV2Assets.constellation}
            alt=""
            aria-hidden
            decoding="async"
            className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover object-left opacity-90 mix-blend-screen lg:block"
          />
          <img
            src={homeV2Assets.constellation}
            alt=""
            aria-hidden
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-screen lg:hidden"
          />
        </div>

        {/* Central rocket — vertical, centered, spans from just below the navbar
            (h-16 / lg:h-20) to just above the bottom edge of the viewport on
            every scene. Width auto-derives from the 1:2 aspect ratio. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 top-16 flex justify-center lg:top-20">
          <div className="relative aspect-[1/2] h-full">
            <img src={homeV2Assets.shadow} alt="Koeia, DRACO's high-power rocket" className="cs-shadow absolute inset-0 h-full w-full object-contain" />
            <canvas className="cs-canvas absolute inset-0 h-full w-full" style={{ opacity: 0 }} aria-hidden />
            <div className="cs-wire-wrap absolute inset-0" style={{ opacity: 0 }}>
              {/* Single pre-composed Scene 4 wireframe — rocket + all 9
                  division labels baked into a 1:2 PNG, so it slots into the
                  wire-wrap with object-contain and stays perfectly centered. */}
              <img
                src={homeV2Assets.divisionsWireframe}
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* ── Overlays ─────────────────────────────────────────────── */}

        {/* Scene 1 — About */}
        <div className="cs-about pointer-events-none absolute inset-0">
          <div className="container-page flex h-full flex-col justify-center">
            <div className="pointer-events-auto max-w-md border-l-2 border-brand-500/60 pl-6 sm:pl-8">
              <p className="label-violet">{homeV2Copy.about.eyebrow}</p>
              <h2 className="mt-5 display-xl text-3xl leading-[1.08] text-white sm:text-4xl lg:text-[2.75rem]">
                {homeV2Copy.about.title}
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-platinum/75 sm:text-base">
                {homeV2Copy.about.body}
              </p>
              <Button href={homeV2Copy.about.button.href} variant="primary" size="md" className="mt-7">
                {homeV2Copy.about.button.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Scene 2 — Metrics */}
        <div className="cs-metrics pointer-events-none absolute inset-0">
          {/* Desktop: single row, ~1/3 down the rocket (slightly above middle),
              4 evenly-spaced columns, each metric centered over its label. */}
          <div className="container-page absolute inset-x-0 top-[34%] hidden lg:block">
            <div className="grid grid-cols-4 items-start gap-x-8">
              {teamMetrics.map((m) => (
                <div key={m.label} className="text-center">
                  <p
                    className="cs-metric-val display-xl text-5xl leading-none text-white"
                    data-target={m.value}
                    data-suffix={m.suffix}
                  >
                    0{m.suffix}
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-brand-300">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* Mobile: two columns anchored at 1/4 and 3/4 page width, ~1/3 down
              the rocket. Left column = team-members + rockets; right column =
              divisions + mission — same flank pattern as the sponsor logos. */}
          <div className="absolute inset-x-0 top-[28%] lg:hidden">
            <div className="absolute left-1/4 flex -translate-x-1/2 flex-col items-center gap-6">
              {[teamMetrics[0], teamMetrics[2]].map((m) => (
                <div key={m.label} className="text-center">
                  <p
                    className="cs-metric-val display-xl text-4xl leading-none text-white"
                    data-target={m.value}
                    data-suffix={m.suffix}
                  >
                    0{m.suffix}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="absolute left-3/4 flex -translate-x-1/2 flex-col items-center gap-6">
              {[teamMetrics[1], teamMetrics[3]].map((m) => (
                <div key={m.label} className="text-center">
                  <p
                    className="cs-metric-val display-xl text-4xl leading-none text-white"
                    data-target={m.value}
                    data-suffix={m.suffix}
                  >
                    0{m.suffix}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scene 3 — Rockets text */}
        <div className="cs-rockets-text cs-rockets pointer-events-none absolute inset-0">
          <div className="container-page flex h-full items-end pb-20">
            <div className="pointer-events-auto max-w-lg border-l-2 border-brand-500/60 pl-6 sm:pl-8">
              <p className="label-violet">{homeV2Copy.rockets.label}</p>
              <h2 className="mt-4 display-xl text-3xl leading-[1.06] text-white sm:text-4xl lg:text-5xl">{homeV2Copy.rockets.title}</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-platinum/75 sm:text-base">{homeV2Copy.rockets.body}</p>
              <Button href={homeV2Copy.rockets.button.href} variant="primary" size="md" className="mt-6">
                {homeV2Copy.rockets.button.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Scene 4 — Divisions.
            The label PNG flanks live INSIDE .cs-wire-wrap above, so they
            zoom + scroll with the wireframe (labels above the camera leave the
            view as it scans down, labels below come in). Only the left-bottom
            text panel + buttons live here — and they fade out as the zoom
            begins so the labels are unobstructed during the scan. */}
        <div className="cs-divisions pointer-events-none absolute inset-0">
          <div className="cs-divisions-text container-page flex h-full items-end pb-16">
            <div className="pointer-events-auto max-w-md">
              <p className="label-violet">{homeV2Copy.divisions.eyebrow}</p>
              <h2 className="mt-4 display-xl text-3xl leading-[1.08] text-white sm:text-4xl">{homeV2Copy.divisions.title}</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-platinum/75 sm:text-base">{homeV2Copy.divisions.body}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {homeV2Copy.divisions.buttons.map((b, i) => (
                  <Button key={b.href} href={b.href} variant={i === 0 ? "primary" : "secondary"} size="md">
                    {b.label}
                    {i === 0 && <ArrowRight className="h-4 w-4" />}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scene 5.0 — Sponsor intro */}
        <div className="cs-sponsor-intro pointer-events-none absolute inset-0">
          <div className="container-page flex h-full flex-col justify-center">
            <div className="pointer-events-auto max-w-md border-l-2 border-brand-500/60 pl-6 sm:pl-8">
              <h2 className="display-xl text-3xl leading-[1.1] text-white sm:text-4xl">{homeV2Copy.sponsorsIntro.title}</h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-platinum/75 sm:text-base">{homeV2Copy.sponsorsIntro.body}</p>
              <Button href={homeV2Copy.sponsorsIntro.button.href} variant="primary" size="lg" className="mt-7">
                {homeV2Copy.sponsorsIntro.button.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Scene 5.1 — Sponsor logos.
            Two columns flanking Koeia, anchored to the page's 1/4 and 3/4
            verticals on every breakpoint. Each logo lives in an identical
            bounding box so the six render visually balanced regardless of the
            source PNG's aspect ratio. No backdrop blur. On mobile the
            columns may overlap the rocket — intended. */}
        <div className="cs-logos pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-8 sm:gap-12 lg:gap-14">
            {sponsorLogoColumns.left.map((s) => (
              <div
                key={s.name}
                className="flex h-20 w-44 items-center justify-center sm:h-24 sm:w-56 lg:h-32 lg:w-72"
              >
                <img src={s.src} alt={s.name} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
          <div className="absolute left-3/4 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-8 sm:gap-12 lg:gap-14">
            {sponsorLogoColumns.right.map((s) => (
              <div
                key={s.name}
                className="flex h-20 w-44 items-center justify-center sm:h-24 sm:w-56 lg:h-32 lg:w-72"
              >
                <img src={s.src} alt={s.name} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* Scene 6 — Follow Us.
            Title + 3 social buttons (Instagram, LinkedIn, TikTok) at the top.
            Posts flank Koeia centered on the page's 1/4 and 3/4 verticals.
            Newest IG post on the left (1/4), second newest on the right (3/4)
            — order driven by /api/instagram which serves the two most recent
            @draco.uprm posts when Instagram credentials are configured. */}
        <div className="cs-follow pointer-events-none absolute inset-0">
          <div className="container-page pointer-events-auto absolute left-0 top-[14%] flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-7">
            <h2 className="display-xl text-3xl text-white sm:text-4xl lg:text-5xl">{homeV2Copy.followUs.title}</h2>
            <SocialLinks />
          </div>
          <div className="pointer-events-auto absolute left-1/4 top-[56%] w-[42vw] max-w-[22rem] -translate-x-1/2 -translate-y-1/2 sm:w-[30vw] lg:w-[20vw]">
            <FollowUsPosts only={0} />
          </div>
          <div className="pointer-events-auto absolute left-3/4 top-[56%] w-[42vw] max-w-[22rem] -translate-x-1/2 -translate-y-1/2 sm:w-[30vw] lg:w-[20vw]">
            <FollowUsPosts only={1} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Clean stacked layout for reduced-motion users (scene order preserved). */
function StaticFallback() {
  return (
    <div className="container-page space-y-20 py-24">
      <div className="mx-auto max-w-xs">
        <img src={homeV2Assets.render} alt="Koeia, DRACO's high-power rocket" className="mx-auto h-auto w-full object-contain" />
      </div>
      <section className="max-w-2xl">
        <p className="label-violet">{homeV2Copy.about.eyebrow}</p>
        <h2 className="mt-4 display-xl text-3xl text-white sm:text-4xl">{homeV2Copy.about.title}</h2>
        <p className="mt-4 text-platinum/75">{homeV2Copy.about.body}</p>
        <Button href={homeV2Copy.about.button.href} variant="primary" size="md" className="mt-6">
          {homeV2Copy.about.button.label}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </section>
      <section className="grid grid-cols-2 gap-8 sm:grid-cols-4">
        {teamMetrics.map((m) => (
          <div key={m.label}>
            <p className="display-xl text-4xl text-white">{m.value}{m.suffix}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">{m.label}</p>
          </div>
        ))}
      </section>
      <section className="max-w-2xl">
        <p className="label-violet">{homeV2Copy.rockets.label}</p>
        <h2 className="mt-4 display-xl text-3xl text-white sm:text-4xl">{homeV2Copy.rockets.title}</h2>
        <p className="mt-4 text-platinum/75">{homeV2Copy.rockets.body}</p>
        <Button href={homeV2Copy.rockets.button.href} variant="secondary" size="md" className="mt-5">{homeV2Copy.rockets.button.label}</Button>
      </section>
      <section className="max-w-2xl">
        <p className="label-violet">{homeV2Copy.divisions.eyebrow}</p>
        <h2 className="mt-4 display-xl text-3xl text-white sm:text-4xl">{homeV2Copy.divisions.title}</h2>
        <p className="mt-4 text-platinum/75">{homeV2Copy.divisions.body}</p>
        <div className="mt-6 flex justify-center sm:justify-start">
          <img
            src={homeV2Assets.divisionsWireframe}
            alt="DRACO Koeia rocket wireframe with the nine divisions — Launch Vehicle, Payload, Flight Performance, Recovery, Airbrakes, Safety, Business, Outreach, Social Media — labeled on the corresponding modules."
            className="h-[36rem] w-auto object-contain"
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {homeV2Copy.divisions.buttons.map((b, i) => (
            <Button key={b.href} href={b.href} variant={i === 0 ? "primary" : "secondary"} size="md">
              {b.label}
              {i === 0 && <ArrowRight className="h-4 w-4" />}
            </Button>
          ))}
        </div>
      </section>
      <section className="max-w-2xl">
        <h2 className="display-xl text-3xl text-white sm:text-4xl">{homeV2Copy.sponsorsIntro.title}</h2>
        <p className="mt-4 text-platinum/75">{homeV2Copy.sponsorsIntro.body}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6">
          {sponsorLogos.map((s) => (
            <img key={s.name} src={s.src} alt={s.name} loading="lazy" decoding="async" className="h-8 w-auto object-contain opacity-85" />
          ))}
        </div>
        <Button href={homeV2Copy.sponsorsIntro.button.href} variant="primary" size="md" className="mt-7">
          {homeV2Copy.sponsorsIntro.button.label}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </section>
      <section>
        <h2 className="mb-6 display-xl text-3xl text-white sm:text-4xl">{homeV2Copy.followUs.title}</h2>
        <FollowUsPosts className="max-w-md" />
      </section>
    </div>
  );
}
