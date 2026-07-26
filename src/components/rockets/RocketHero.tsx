"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import type { Rocket } from "@/data/rockets";
import { useHeroScrollCover } from "@/lib/useHeroScrollCover";

interface RocketHeroProps {
  rocket: Rocket;
}

interface HeroStat {
  value: string;
  unit?: string;
  label: string;
}

/**
 * Parse the dimensions string and pull out the feet value
 * e.g. "≈123 in (10.25 ft) long · 6 in diameter" → "10.25"
 */
function extractFeet(dimensions?: string): string | undefined {
  if (!dimensions) return undefined;
  const match = dimensions.match(/(\d+(?:\.\d+)?)\s*ft/);
  return match?.[1];
}

/**
 * Parse the weight string and split number + unit
 * e.g. "58.7 lb" → { value: "58.7", unit: "lb" }
 *      "47.8 lb (wet)" → { value: "47.8", unit: "lb" }
 */
function parseWeight(weight?: string): { value: string; unit: string } | undefined {
  if (!weight) return undefined;
  const match = weight.match(/(\d+(?:\.\d+)?)\s*(\w+)/);
  if (!match) return undefined;
  return { value: match[1], unit: match[2] };
}

/**
 * Parse an apogee string into { value, unit }
 * e.g. "4,020 ft" → { value: "4,020", unit: "ft" }
 */
function parseApogee(apogee?: string): { value: string; unit: string } | undefined {
  if (!apogee) return undefined;
  const match = apogee.match(/([\d,]+(?:\.\d+)?)\s*(\w+)/);
  if (!match) return undefined;
  return { value: match[1], unit: match[2] };
}

/**
 * MASA Clementine-style full-viewport hero.
 *
 * Layout (top → bottom, centered):
 *   - Rocket name
 *   - Year + mission line
 *   - Horizontal rocket render
 *   - Three clean inline stats (Apogee · Weight · Length)
 *   - Scroll cue at the bottom
 *
 * Scroll-cover: pinned via the same mechanism as `PageHero`'s `scrollCover`
 * (see that component's doc comment) — the page's next section rises to
 * cover this hero like a curtain, the photo drifts up at half that speed,
 * and the title/render/stats/scroll-cue block moves at the same speed as
 * the covering content. The section immediately after this hero on every
 * rocket page must carry `heroScrollCoverContentClassName`.
 */
export function RocketHero({ rocket }: RocketHeroProps) {
  const apogee = parseApogee(rocket.achievedApogee ?? rocket.targetApogee);
  const weight = parseWeight(rocket.weight);
  const lengthFt = extractFeet(rocket.dimensions);

  const stats: HeroStat[] = [];
  if (apogee) stats.push({ value: apogee.value, unit: apogee.unit, label: "Apogee" });
  if (weight) stats.push({ value: weight.value, unit: weight.unit, label: "Weight" });
  if (lengthFt) stats.push({ value: lengthFt, unit: "ft", label: "Length" });
  if (rocket.competitionResult) {
    stats.push({ value: rocket.competitionResult, label: "Result" });
  }

  const subtitle = `${rocket.year} · ${rocket.status}`;

  const { wrapperRef, sectionRef, photoLayerRef, contentRef, fadeRef } = useHeroScrollCover();

  return (
    <div ref={wrapperRef} className="relative">
      <section
        ref={sectionRef}
        className="sticky flex min-h-[100svh] flex-col overflow-hidden"
      >
        {/* Background photo + readability scrim */}
        <div ref={photoLayerRef} className="absolute inset-0 -z-20">
          {rocket.heroImage ? (
            <Image
              src={rocket.heroImage}
              alt=""
              fill
              sizes="100vw"
              priority
              className="object-cover object-center"
            />
          ) : (
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-br from-ink-800 via-ink-950 to-black"
            />
          )}
        </div>
        {/* Layered scrim — lets the background photo come through while keeping the rocket the focus */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink-950/55" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(8,8,12,0.2)_0%,_rgba(8,8,12,0.7)_75%,_rgba(8,8,12,0.85)_100%)]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-tech-grid opacity-15 mask-radial" />
        {/* Seam fade — at -z-10 it stays under the content block below (which
            is z-10), so it only ever fades the background photo, never the
            name/render/stats. The black tail past the hero's bottom edge
            means a frame of animation lag can't expose un-faded photo at the
            seam. */}
        <div ref={fadeRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
          <div className="absolute inset-x-0 top-full h-screen bg-black" />
        </div>

        {/* Content + scroll cue rise together at the covering content's speed. */}
        <div ref={contentRef} className="relative z-10 flex flex-1 flex-col">
          {/* Title block + render + stats */}
          <div className="container-page flex flex-1 flex-col items-center justify-center py-24 pt-32 sm:py-28 sm:pt-36">
            <div className="text-center">
              <h1 className="display-hero text-5xl uppercase text-white sm:text-6xl lg:text-7xl xl:text-8xl">
                {rocket.name}
              </h1>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.32em] text-platinum/80 sm:text-xs">
                {subtitle}
              </p>
            </div>

            {/* Rocket render — horizontal, large, centered */}
            {rocket.heroRender && (
              <div className="relative mt-10 w-full max-w-6xl sm:mt-14">
                <div className="relative aspect-[8/1.6] w-full sm:aspect-[8/1.4]">
                  <Image
                    src={rocket.heroRender}
                    alt={`${rocket.name} rocket render`}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1280px"
                    priority
                    className="object-contain drop-shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
                  />
                </div>
              </div>
            )}

            {/* Stats row */}
            {stats.length > 0 && (
              <div
                className={`mt-10 grid w-full max-w-5xl grid-cols-2 gap-y-8 sm:mt-14 sm:gap-x-10 ${
                  stats.length >= 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"
                }`}
              >
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="display-hero text-3xl text-white sm:text-4xl lg:text-5xl">
                      {s.value}
                      {s.unit && (
                        <span className="ml-1 font-mono text-base font-normal uppercase tracking-[0.12em] text-platinum/70 sm:text-lg">
                          {s.unit}
                        </span>
                      )}
                    </p>
                    <p className="mt-2 text-sm text-platinum/75 sm:text-base">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Scroll cue */}
          <div className="mx-auto pb-8 sm:pb-10">
            <div className="flex flex-col items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-platinum/60">
                Scroll
              </span>
              <ChevronDown className="h-4 w-4 animate-bounce text-platinum/70" />
            </div>
          </div>
        </div>
      </section>
      {/* Reserved scroll room the covering content rises through. */}
      <div aria-hidden className="h-[100vh] motion-reduce:hidden" />
    </div>
  );
}
