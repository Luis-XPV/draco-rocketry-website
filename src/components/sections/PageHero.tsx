"use client";

import * as React from "react";
import type { MediaSource } from "@/data/media";
import { VideoBackground } from "@/components/media/VideoBackground";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useHeroScrollCover } from "@/lib/useHeroScrollCover";

interface PageHeroProps {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  /** Override the default title scale. Use on heroes carrying a lot of copy
   *  (Join Us) so the whole block still fits one screen without riding up
   *  into the navbar. */
  titleClassName?: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /** Optional cinematic background media. Falls back to a placeholder field. */
  media?: MediaSource;
  /** Extra classes on the media scrim — use to deepen it when the background
   *  image is bright (e.g. a light-background CFD render) and the default
   *  left-side gradient alone won't keep white copy legible. */
  overlayClassName?: string;
  className?: string;
  /** Fade the bottom edge of the hero photo into pure black so it blends
   *  into the page body below — same gradient technique as CinematicCTA's
   *  top fade, mirrored to the bottom edge. Opt-in while being rolled out
   *  page by page. */
  bottomFade?: boolean;
  /**
   * Pins the hero for one extra viewport height of scroll while the page's
   * next section rises to cover it, like a curtain: the content covers the
   * hero at native scroll speed, the hero photo drifts upward at half that
   * speed (a slow parallax so it doesn't read as fully static), and the
   * hero text moves at the same speed as the content (so it scrolls away
   * normally, just from inside the pinned box). With `bottomFade`, the
   * gradient rides along at content speed too, layered under the hero text
   * so it only darkens the photo. The section immediately
   * after this hero must carry `heroScrollCoverContentClassName` so its
   * rise distance matches this hero's reserved scroll room exactly. No-op
   * under reduced motion (both this hero and the content class collapse
   * back to the plain stacked layout via CSS). Opt-in while being rolled
   * out page by page.
   */
  scrollCover?: boolean;
}

/**
 * Cinematic interior-page hero. When `media` is supplied it renders a
 * full-bleed video/image background with a scrim; otherwise a clean dark field.
 */
export function PageHero({
  index,
  eyebrow,
  title,
  titleClassName,
  description,
  children,
  media,
  overlayClassName,
  className,
  bottomFade = false,
  scrollCover = false,
}: PageHeroProps) {
  const { wrapperRef, sectionRef, photoLayerRef, contentRef, fadeRef, reduceMotion } =
    useHeroScrollCover(scrollCover);

  const heroInner = (
    <>
      {media ? (
        scrollCover ? (
          // Exactly the hero box (100svh) — same size the photo renders at
          // without `scrollCover`, so object-cover frames it identically.
          // Drifting it up never reveals a gap at the bottom: at scroll
          // progress p the covering content's top edge sits at (1-p)·100vh
          // while the photo's bottom edge sits at (1-0.5p)·100vh, which is
          // always lower.
          <div ref={photoLayerRef} className="absolute inset-0">
            <VideoBackground
              source={media}
              overlay="left"
              overlayClassName={overlayClassName}
              priority
              showPlaceholderLabel={false}
            />
          </div>
        ) : (
          <VideoBackground source={media} overlay="left" priority showPlaceholderLabel={false} />
        )
      ) : (
        <div aria-hidden className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900 to-ink-950" />
          <div className="absolute inset-0 bg-tech-grid opacity-50 mask-radial" />
          <div className="absolute -top-1/4 left-[10%] h-[420px] w-[520px] rounded-full bg-brand-900/20 blur-[140px]" />
        </div>
      )}

      {/* Sits between the photo layer and the text below, so it only ever
          fades the PHOTO into black — never the hero copy sitting on top of
          it (the text carries its own `z-10`). */}
      {bottomFade && !scrollCover && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent"
        />
      )}

      {bottomFade && scrollCover && (
        <div ref={fadeRef} aria-hidden className="pointer-events-none absolute inset-0">
          {/* The gradient ramp, identical to the static one above. */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
          {/* Solid-black tail continuing past the hero's bottom edge (clipped
              at rest by the section's overflow-hidden). As this group rises it
              backs the ramp, so a frame of animation lag can never expose a
              band of un-faded photo between the ramp and the covering content
              — the worst case is black meeting black. */}
          <div className="absolute inset-x-0 top-full h-screen bg-black" />
        </div>
      )}

      <div
        ref={scrollCover ? contentRef : undefined}
        // The top padding only exists to keep tall copy clear of the fixed
        // navbar (~81px) — with `items-end` it is invisible padding on short
        // heroes. Kept just generous enough for that, since anything larger
        // needlessly grows the block and pushes tall copy off-screen.
        className="container-page relative z-10 w-full pb-16 pt-28 sm:pb-20 sm:pt-32"
      >
        <div className="max-w-3xl">
          {(index || eyebrow) && (
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                {index && <span className="label-violet">{index}</span>}
                {index && eyebrow && <span className="h-px w-8 bg-brand-400/60" />}
                {eyebrow && <span className="label">{eyebrow}</span>}
              </div>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h1
              className={cn(
                "display-hero text-5xl text-white sm:text-6xl lg:text-7xl",
                titleClassName,
              )}
            >
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-platinum/80">
                {description}
              </p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.2}>
              <div className="mt-9">{children}</div>
            </Reveal>
          )}
        </div>
      </div>
    </>
  );

  if (!scrollCover) {
    return (
      <section
        className={cn(
          // Full-viewport hero — the visitor has to scroll past it before the
          // page body comes into view. svh keeps it exact under mobile browser chrome.
          "relative flex min-h-[100svh] items-end overflow-hidden",
          className,
        )}
      >
        {heroInner}
      </section>
    );
  }

  return (
    // Height is derived from the hero + the spacer below rather than a fixed
    // `calc(100svh + 100vh)`, so a hero whose copy needs more than one screen
    // (Join Us) reserves its scroll room correctly instead of being clipped.
    <div ref={wrapperRef} className="relative">
      <section
        ref={sectionRef}
        className={cn(
          // `min-h` (not a fixed height) so tall copy grows the hero instead
          // of overflowing past its top edge and sliding under the navbar.
          // `top` is set by useHeroScrollCover: 0 for a one-screen hero, or a
          // negative offset for a taller one so it pins by its bottom edge.
          "sticky flex min-h-[100svh] items-end overflow-hidden",
          className,
        )}
      >
        {heroInner}
      </section>
      {/* Reserved scroll room the covering content rises through. */}
      <div aria-hidden className="h-[100vh] motion-reduce:hidden" />
    </div>
  );
}
