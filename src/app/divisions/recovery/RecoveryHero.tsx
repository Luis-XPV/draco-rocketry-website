"use client";

import { ChevronDown } from "lucide-react";
import { VideoBackground } from "@/components/media/VideoBackground";
import { Reveal } from "@/components/Reveal";
import { useHeroScrollCover } from "@/lib/useHeroScrollCover";

interface RecoveryHeroProps {
  videoSrc: string;
  posterSrc: string;
  badges: string[];
}

/**
 * Recovery's hero, extracted to its own client component so the rest of the
 * page can stay a Server Component. Mirrors `PageHero`'s `scrollCover`
 * mechanism exactly (see that component's doc comment for the full
 * explanation) since Recovery is custom-built and doesn't render through
 * `PageHero` itself.
 */
export function RecoveryHero({ videoSrc, posterSrc, badges }: RecoveryHeroProps) {
  const { wrapperRef, sectionRef, photoLayerRef, contentRef, fadeRef } = useHeroScrollCover();

  return (
    <div ref={wrapperRef} className="relative">
      <section
        ref={sectionRef}
        className="sticky flex min-h-[100svh] items-end overflow-hidden"
      >
        <div ref={photoLayerRef} className="absolute inset-0">
          <VideoBackground
            source={{
              video: videoSrc,
              poster: posterSrc,
              image: posterSrc,
              alt: "DRACO rocket descending under a deployed parachute",
            }}
            overlay="left"
            priority
            showPlaceholderLabel={false}
          />
        </div>

        {/* Seam fade — under the text (which carries z-10), so it only ever
            fades the video, never the hero copy. The black tail past the
            hero's bottom edge means a frame of animation lag can't expose
            un-faded footage at the seam. */}
        <div ref={fadeRef} aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
          <div className="absolute inset-x-0 top-full h-screen bg-black" />
        </div>

        <div ref={contentRef} className="relative z-10 w-full">
          <div className="container-page w-full pb-16 pt-28 sm:pb-20 sm:pt-32">
            <div className="max-w-3xl">
              <Reveal>
                <div className="mb-6 flex items-center gap-3">
                  <span className="label-violet">/ Technical Division</span>
                  <span className="h-px w-8 bg-brand-400/60" />
                  <span className="label">DRACO Division</span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="display-hero text-5xl text-white sm:text-6xl lg:text-7xl">
                  Recovery
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-platinum/80">
                  Designing the systems that separate, deploy, and safely return DRACO
                  rockets after flight.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-9 flex flex-wrap gap-2.5">
                  {badges.map((badge) => (
                    <span
                      key={badge}
                      className="border border-white/20 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-platinum/90 backdrop-blur-sm"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Scroll cue rises with the rest of the hero content instead of
              staying pinned, so it disappears the moment the user scrolls. */}
          <div aria-hidden className="flex justify-center pb-7">
            <span className="flex h-9 w-9 animate-bounce items-center justify-center rounded-full border border-white/20 text-platinum/70">
              <ChevronDown className="h-4 w-4" />
            </span>
          </div>
        </div>
      </section>
      {/* Reserved scroll room the covering content rises through. */}
      <div aria-hidden className="h-[100vh] motion-reduce:hidden" />
    </div>
  );
}
