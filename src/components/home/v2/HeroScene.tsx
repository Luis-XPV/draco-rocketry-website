"use client";

import { ChevronDown } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useScene } from "../useScene";
import { heroCopy, homeV2Copy } from "@/data/home";

/**
 * Scene 0 — full-screen hero. "DRACO ROCKETRY TEAM" centered on black, with a
 * video-ready background layer and a smooth bottom fade into Scene 1 (no hard
 * cut). When the team video is added it should cover slightly more than 100vh
 * and sit in `.hero0-media`, fading out at the bottom via the existing scrim.
 */
export function HeroScene() {
  const ref = useScene(({ root, c, q }) => {
    const items = q("[data-reveal]");
    if (c.reduce) return;

    gsap.set(items, { autoAlpha: 0, y: 26 });
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .to(items, { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.2 }, 0.25);

    // Gentle parallax fade as the hero scrolls away into Scene 1.
    gsap.to(root.querySelector(".hero0-content"), {
      autoAlpha: 0,
      y: -40,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });
  });

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black"
      aria-label="DRACO Rocketry Team"
    >
      {/* Video-ready background layer (black for now). */}
      <div aria-hidden className="hero0-media absolute inset-0 -z-10 bg-black">
        <div className="absolute inset-0 bg-tech-grid opacity-[0.08] mask-radial" />
        <div className="absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-900/20 blur-[160px]" />
      </div>

      <div className="hero0-content container-page text-center">
        <p data-reveal className="label-violet">
          {heroCopy.eyebrow}
        </p>
        <h1
          data-reveal
          className="mx-auto mt-6 display-hero text-[2.4rem] leading-[1.04] text-white sm:text-6xl lg:text-7xl"
        >
          {homeV2Copy.hero.title}
        </h1>
        <p
          data-reveal
          className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-platinum/70 sm:text-base"
        >
          {heroCopy.subtitle}
        </p>
        <p
          data-reveal
          className="mt-10 font-mono text-[9px] uppercase tracking-[0.3em] text-steel sm:text-[10px]"
        >
          {heroCopy.footnote}
        </p>
      </div>

      {/* Bottom fade into Scene 1 — no hard cut. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black" />
      <div aria-hidden className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-steel">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-steel motion-reduce:animate-none" />
      </div>
    </section>
  );
}
