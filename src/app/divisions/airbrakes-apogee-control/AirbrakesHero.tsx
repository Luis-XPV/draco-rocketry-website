"use client";

import { ChevronDown } from "lucide-react";
import { VideoBackground } from "@/components/media/VideoBackground";
import { Reveal } from "@/components/Reveal";
import { useHeroScrollCover } from "@/lib/useHeroScrollCover";

interface AirbrakesHeroProps {
  videoSrc: string;
  posterSrc: string;
  badges: string[];
}

/**
 * Airbrakes' hero, in its own client component so the page can stay a Server
 * Component. Mirrors `PageHero`'s `scrollCover` mechanism exactly (see that
 * component's doc comment) — same reason and same shape as `RecoveryHero`.
 *
 * The clip is a portrait bench recording of the actuation mechanism. Under
 * object-cover a landscape viewport keeps the centre band, which is precisely
 * the linkage that opens and closes — so the crop loses nothing that matters.
 */
export function AirbrakesHero({ videoSrc, posterSrc, badges }: AirbrakesHeroProps) {
  const { wrapperRef, sectionRef, photoLayerRef, contentRef, fadeRef } = useHeroScrollCover();

  return (
    <div ref={wrapperRef} className="relative">
      <section ref={sectionRef} className="sticky flex min-h-[100svh] items-end overflow-hidden">
        <div ref={photoLayerRef} className="absolute inset-0">
          <VideoBackground
            source={{
              video: videoSrc,
              poster: posterSrc,
              image: posterSrc,
              alt: "The airbrakes actuation mechanism opening and closing during a bench test",
            }}
            overlay="left"
            overlayClassName="bg-black/40"
            priority
            showPlaceholderLabel={false}
          />
        </div>

        {/* Seam fade — under the copy (which carries z-10), so it only ever
            fades the footage. The black tail past the hero's bottom edge means
            a frame of animation lag can't expose un-faded video at the seam. */}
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
                <h1 className="display-hero text-4xl text-white sm:text-5xl lg:text-6xl">
                  Airbrakes &amp; Apogee Control
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-platinum/80">
                  Developing active drag control to help DRACO reach its target apogee more
                  accurately.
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

          {/* Rises with the rest of the hero content, so it disappears the
              moment the user scrolls. */}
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
