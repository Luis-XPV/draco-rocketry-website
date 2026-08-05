import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { raceRecord, type RaceYear } from "@/data/metrics";
import { cn } from "@/lib/utils";

/**
 * The competition record, rendered as an interlaced zig-zag of team photos and
 * results — one entry per NASA Student Launch cycle.
 *
 * ── The layout mechanic ────────────────────────────────────────────────────
 * Three properties do the work here, and all three are required; drop any one
 * and it degrades into an ordinary alternating two-column list:
 *
 *   1. The photo BLEEDS to the viewport edge while the text stays inside the
 *      page gutter, so the copy lines up with every other section while the
 *      photo cell — a plain 50% grid column with no padding — runs to the
 *      screen edge.
 *
 *      Alignment is done by construction, not by a viewport formula: the copy
 *      cell carries the container's gutter (`lg:px-12`) and its inner block is
 *      capped at HALF_CONTAINER and pushed to the column's inner edge with
 *      `ml-auto`/`mr-auto`. That lands it exactly on `container-page`'s edge at
 *      every width. A `calc()` on `100vw` was tried first and is wrong by
 *      exactly the scrollbar width (measured: copy at 348px vs the section
 *      heading at 344px on a 1920px window), because `100vw` includes the
 *      scrollbar and a centered max-width container does not.
 *
 *   2. Consecutive photos nearly TOUCH vertically (`lg:space-y-2`, 8px). The
 *      photos read as one continuous ribbon weaving side to side rather than
 *      as a stack of separate blocks.
 *
 *   3. The copy is CENTERED against its photo (`lg:items-center`) rather than
 *      flush to the top, so each block sits mid-band and the column reads as
 *      composed instead of rigidly gridded.
 *
 * On (3), the reference implementation (UMich Solar Car's "Our Races") pulls
 * each entry's copy ~60px ABOVE its own photo, so it rides up into the
 * previous entry's band. That was tried here and reverted: with (2) in place
 * the photos are a continuous ribbon, so entry N+1's copy — which sits on the
 * side OPPOSITE its own photo, and therefore the SAME side as entry N's photo
 * — lands on top of that photo. Measured at 1280px: 56px of vertical overlap
 * across the full 636px column width, putting every year label over the
 * bottom of the preceding photograph. The reference page has the same ~51px
 * overlap; on its white canvas with dark images it reads as a near-miss,
 * but white copy over a bright photo on a black page is the unreadable-text-
 * over-media failure DESIGN-RULES forbids. The overlap and the continuous
 * ribbon are mutually exclusive — you can have one or the other, not both —
 * and the ribbon is the effect that actually reads as "interlacing".
 *
 * Photos keep their intrinsic aspect ratio — never cropped to a uniform box —
 * so the ribbon's rhythm varies slightly, the way it does in print.
 *
 * Below `lg` all three collapse: single column, photo full-bleed, copy beneath
 * it in the normal gutter, no negative offsets. The weave is unreadable at
 * phone widths; it just crushes the copy.
 */

/**
 * Half of `container-page`'s content width: (max-w-[1320px] − lg:px-12 × 2) / 2
 * = (1320 − 96) / 2 = 612. Capping the copy block here and pushing it to the
 * column's inner edge reproduces the container's gutter exactly. Keep in sync
 * with `.container-page` in globals.css if that ever changes.
 */
const HALF_CONTAINER = "lg:max-w-[612px]";

function EntryCopy({ entry }: { entry: RaceYear }) {
  const { year, cycle, rocket, rocketSlug, placement, fieldSize, awards, note, best } = entry;

  return (
    <>
      <div className="flex items-center gap-3">
        <span className="label-violet">/ {year}</span>
        {cycle && (
          <>
            <span aria-hidden className="h-px w-8 bg-brand-400/50" />
            <span className="label">{cycle}</span>
          </>
        )}
      </div>

      {rocket &&
        (rocketSlug ? (
          <Link
            href={`/rockets/${rocketSlug}`}
            className="group mt-5 inline-flex items-baseline gap-2 text-white transition-colors hover:text-brand-200"
          >
            <span className="display-xl text-2xl sm:text-3xl">{rocket}</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-brand-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </Link>
        ) : (
          <p className="display-xl mt-5 text-2xl text-white sm:text-3xl">{rocket}</p>
        ))}

      {/* The result. A cycle with a recorded finish leads with the numeral;
          one without (2020, 2021) leads with the award instead, so the entry
          never renders as an empty slot. */}
      {placement ? (
        <div className="mt-7">
          <p className="flex items-baseline gap-1.5">
            <span
              className={cn(
                "font-mono text-2xl leading-none sm:text-3xl",
                best ? "text-brand-300" : "text-steel",
              )}
            >
              #
            </span>
            <span
              className={cn(
                "display-xl text-5xl leading-none text-white sm:text-6xl",
                best && "lg:text-7xl",
              )}
            >
              {placement}
            </span>
            {fieldSize && (
              <span className="ml-1 font-mono text-sm text-steel sm:text-base">
                of {fieldSize}
              </span>
            )}
          </p>
          <p className="label mt-4">Overall · NASA Student Launch</p>
        </div>
      ) : (
        awards &&
        awards.length > 0 && (
          <div className="mt-7">
            <p className="display-xl text-2xl leading-snug text-white sm:text-[1.75rem]">
              {awards[0]}
            </p>
            <p className="label mt-4">NASA Student Launch</p>
          </div>
        )
      )}

      {/* Award chips. When an award already carries the entry (no placement),
          the first one is the headline above — don't repeat it here. */}
      {awards && awards.length > (placement ? 0 : 1) && (
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {awards.slice(placement ? 0 : 1).map((award) => (
            <li
              key={award}
              className="border border-brand-400/40 bg-brand-500/[0.07] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-200"
            >
              ★ {award}
            </li>
          ))}
        </ul>
      )}

      {best && (
        <p className="mt-6 inline-block border border-white/20 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-platinum/90">
          Best finish on record
        </p>
      )}

      {note && (
        <p className="mt-6 max-w-md text-sm leading-relaxed text-steel">{note}</p>
      )}
    </>
  );
}

export function RaceRecord() {
  return (
    <div>
      <div className="lg:space-y-2">
        {raceRecord.map((entry, i) => {
          const photoLeft = i % 2 === 1;

          return (
            <Reveal key={entry.year} y={32}>
              <article className="lg:grid lg:grid-cols-2 lg:items-center">
                {/* Copy — inside the page gutter on its own side. The cell
                    carries the gutter; the inner block is capped at half the
                    container and pushed to the column's inner edge, which puts
                    its outer edge exactly on container-page's. */}
                <div
                  className={cn(
                    "px-5 pt-8 sm:px-8 lg:pt-0",
                    // Gutter on the OUTER edge only — the cell's content box
                    // must reach the column centre so `ml-auto`/`mr-auto` can
                    // land the block on container-page's edge. The gap between
                    // copy and photo comes from the inner block instead.
                    photoLeft ? "lg:order-2 lg:pl-0 lg:pr-12" : "lg:order-1 lg:pl-12 lg:pr-0",
                  )}
                >
                  <div
                    className={cn(
                      "lg:w-full",
                      HALF_CONTAINER,
                      photoLeft ? "lg:mr-auto lg:pl-14" : "lg:ml-auto lg:pr-14",
                    )}
                  >
                    <EntryCopy entry={entry} />
                  </div>
                </div>

                {/* Photo — no padding, so the cell runs to the viewport edge. */}
                {entry.photo && (
                  <div className={cn(photoLeft ? "lg:order-1" : "lg:order-2")}>
                    <Image
                      src={entry.photo.src}
                      alt={entry.photo.alt}
                      width={entry.photo.width}
                      height={entry.photo.height}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="h-auto w-full"
                    />
                  </div>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
