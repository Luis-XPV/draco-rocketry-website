import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Rocket } from "@/data/rockets";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

/**
 * Vertical mission timeline for the /rockets overview.
 *
 * A single technical center line (left rail on mobile) threads through a node
 * for every rocket. Each entry alternates sides on desktop and stacks cleanly
 * on mobile. Renders float free of any card box — borderless, drop-shadowed —
 * so the page reads like a mission archive rather than a SaaS card grid.
 *
 * The `rockets` array is already ordered newest → oldest, so iterating it
 * directly produces the required Koeia → Rocket I sequence.
 */
export function RocketTimeline({ rockets }: { rockets: Rocket[] }) {
  return (
    <ol className="relative mx-auto max-w-5xl">
      {/* Center / left technical rail, fading at both ends */}
      <span
        aria-hidden
        className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent lg:left-1/2 lg:-translate-x-1/2"
      />
      {rockets.map((rocket, index) => (
        <RocketTimelineItem key={rocket.slug} rocket={rocket} index={index} />
      ))}
    </ol>
  );
}

export function RocketTimelineItem({
  rocket,
  index,
}: {
  rocket: Rocket;
  index: number;
}) {
  const isEven = index % 2 === 0;
  // Prefer a clean transparent CAD render; fall back gracefully.
  const render = rocket.cadRenderSide ?? rocket.heroRender ?? rocket.cadRenderAlt;

  const textBlock = (
    <div
      className={cn(
        "flex flex-col",
        isEven
          ? "lg:order-2 lg:items-start lg:text-left"
          : "lg:order-1 lg:items-end lg:text-right",
      )}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
        {rocket.year} · {rocket.status}
      </span>
      <h3 className="display-xl mt-3 text-2xl text-white sm:text-3xl">
        {rocket.name}
      </h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-platinum/75 sm:text-base">
        {rocket.summary}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300 transition-colors group-hover:text-brand-200">
        Explore Rocket
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </div>
  );

  const imageBlock = (
    <div
      className={cn(
        "relative w-full",
        isEven ? "lg:order-1 lg:justify-self-end" : "lg:order-2 lg:justify-self-start",
      )}
    >
      <div className="relative aspect-[2/1] w-full">
        {render ? (
          <Image
            src={render}
            alt={`${rocket.name} CAD render`}
            fill
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="object-contain transition-[filter,transform] duration-500 [filter:drop-shadow(0_18px_44px_rgba(0,0,0,0.55))] group-hover:scale-[1.03] group-hover:[filter:drop-shadow(0_18px_44px_rgba(0,0,0,0.55))_drop-shadow(0_0_20px_rgba(255,255,255,0.32))_drop-shadow(0_0_40px_rgba(255,255,255,0.14))]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <div aria-hidden className="absolute inset-0 bg-tech-grid opacity-20 mask-radial" />
            <span className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
              Render coming soon
            </span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <Reveal as="li" className="relative">
      <Link
        href={`/rockets/${rocket.slug}`}
        aria-label={`Explore ${rocket.name} — ${rocket.year}`}
        className="group relative block py-8 pl-12 lg:px-0 lg:py-11"
      >
        {/* Timeline node */}
        <span
          aria-hidden
          className="absolute left-[7px] top-10 z-10 -translate-x-1/2 lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2"
        >
          <span className="block h-3.5 w-3.5 rounded-full border border-brand-400/60 bg-ink-950 ring-4 ring-ink-950 transition-all duration-300 group-hover:border-brand-300 group-hover:bg-brand-500 group-hover:shadow-[0_0_0_5px_rgba(124,58,237,0.18)]" />
        </span>

        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-24">
          {textBlock}
          {imageBlock}
        </div>
      </Link>
    </Reveal>
  );
}
