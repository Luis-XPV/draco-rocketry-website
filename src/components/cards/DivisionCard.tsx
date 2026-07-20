import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Division } from "@/data/divisions";

/**
 * Editorial index row for a division — numbered, full-width, with a hover
 * violet accent. Designed to be stacked in a bordered list, not a card grid.
 */
export function DivisionRow({
  division,
  index,
}: {
  division: Division;
  index: number;
}) {
  const { name, slug, summary, focusAreas, icon: Icon } = division;
  const num = String(index).padStart(2, "0");

  return (
    <Link
      href={`/divisions/${slug}`}
      className="group relative grid grid-cols-[auto_1fr] items-center gap-5 border-t border-white/10 py-7 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-[3rem_1fr_auto] md:gap-8 md:py-9"
    >
      {/* Hover accent bar */}
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-brand-400 transition-transform duration-300 group-hover:scale-y-100"
      />

      {/* Index */}
      <span className="font-mono text-xs text-steel transition-colors group-hover:text-brand-300 md:text-sm">
        {num}
      </span>

      {/* Title + summary */}
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 shrink-0 text-brand-300/80" strokeWidth={1.5} />
          <h3 className="display-xl text-xl text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
            {name}
          </h3>
        </div>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-steel">{summary}</p>
      </div>

      {/* Focus areas + arrow */}
      <div className="col-span-2 flex items-center justify-between gap-6 md:col-span-1 md:justify-end">
        <ul className="hidden flex-wrap justify-end gap-x-4 gap-y-1 lg:flex">
          {focusAreas.slice(0, 3).map((area) => (
            <li key={area} className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel/70">
              {area}
            </li>
          ))}
        </ul>
        <span className="flex h-10 w-10 items-center justify-center border border-white/15 text-steel transition-all duration-300 group-hover:border-brand-400/60 group-hover:text-white">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
