import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Rocket } from "@/data/rockets";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  Flown: "text-emerald-300 border-emerald-400/30",
  Competed: "text-brand-200 border-brand-400/30",
  "In Development": "text-amber-300 border-amber-400/30",
  Archive: "text-steel border-white/15",
};

/**
 * Mission card for the /rockets overview.
 * Side CAD render on top, short mission text below.
 */
export function RocketCard({ rocket, missionNo }: { rocket: Rocket; missionNo: string }) {
  const render = rocket.cadRenderSide;
  return (
    <Reveal>
      <Link
        href={`/rockets/${rocket.slug}`}
        aria-label={`Open ${rocket.name} mission profile`}
        className="group block border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-brand-400/40"
      >
        {/* Render */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-b from-ink-900 to-ink-950 sm:aspect-[2/1]">
          {/* Corner ticks */}
          <span className="absolute left-3 top-3 z-10 h-4 w-4 border-l border-t border-white/20" />
          <span className="absolute right-3 top-3 z-10 h-4 w-4 border-r border-t border-white/20" />
          <span className="absolute left-3 bottom-3 z-10 h-4 w-4 border-l border-b border-white/20" />
          <span className="absolute right-3 bottom-3 z-10 h-4 w-4 border-r border-b border-white/20" />

          {/* Mission number badge */}
          <span className="absolute left-5 top-5 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/70">
            Mission {missionNo}
          </span>

          {render ? (
            <Image
              src={render}
              alt={`${rocket.name} side CAD render`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-8 transition-transform duration-500 group-hover:scale-[1.03] sm:p-10"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-steel">
                Render coming soon
              </span>
            </div>
          )}
        </div>

        {/* Caption */}
        <div className="border-t border-white/10 p-6 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
              {rocket.year}
            </span>
            <span
              className={cn(
                "border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]",
                statusStyles[rocket.status],
              )}
            >
              {rocket.status}
            </span>
          </div>

          <h3 className="display-xl text-2xl text-white sm:text-3xl">{rocket.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-platinum/75 sm:text-base">
            {rocket.summary}
          </p>

          <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300 transition-colors group-hover:text-brand-200">
            View Mission Profile
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
