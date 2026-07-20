"use client";

import { useState } from "react";
import Image from "next/image";
import type { ComponentHotspot } from "@/data/rockets";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface Props {
  image: string;
  hotspots: ComponentHotspot[];
  rocketName: string;
}

/**
 * MASA Clementine-inspired internal explorer.
 * Numbered hotspots over the internal/cutaway render; selecting one shows the
 * component card. On mobile the image stacks above the card.
 */
export function InteractiveRocketExplorer({ image, hotspots, rocketName }: Props) {
  const [active, setActive] = useState(hotspots[0]?.index ?? 1);
  const current = hotspots.find((h) => h.index === active) ?? hotspots[0];

  if (!hotspots.length) return null;

  return (
    <section className="section-y border-t border-white/10">
      <div className="container-page">
        <Reveal>
          <p className="label-violet">/ Inside the Vehicle</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 display-hero text-3xl text-white sm:text-4xl lg:text-5xl">
            Component explorer
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-platinum/75">
            Select a numbered callout to see how each subsystem fits inside {rocketName}.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* Internal render with hotspots — borderless */}
          <Reveal>
            <div className="relative aspect-[16/10] w-full sm:aspect-[2/1] lg:aspect-[3/2]">
              <Image
                src={image}
                alt={`Internal cutaway of ${rocketName}`}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-contain drop-shadow-[0_10px_32px_rgba(0,0,0,0.45)]"
              />

              {/* Hotspot overlay */}
              {hotspots.map((h) => {
                const isActive = h.index === active;
                return (
                  <button
                    key={h.index}
                    type="button"
                    aria-label={`Show ${h.label}`}
                    onClick={() => setActive(h.index)}
                    className={cn(
                      "absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-[11px] font-medium transition-all duration-200",
                      "hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300",
                      isActive
                        ? "bg-brand-500 border-brand-300 text-white shadow-[0_0_0_4px_rgba(168,85,247,0.18)]"
                        : "bg-ink-900/80 border-white/30 text-white/80 backdrop-blur-sm hover:border-brand-400 hover:text-white",
                    )}
                    style={{ left: `${h.x}%`, top: `${h.y}%` }}
                  >
                    {h.index}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Component info card */}
          <Reveal delay={0.1}>
            <div className="border border-white/10 bg-white/[0.02] p-6 sm:p-8">
              {current && (
                <>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-300">
                    Component {String(current.index).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 display-xl text-2xl text-white sm:text-3xl">
                    {current.label}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-platinum/85">
                    {current.description}
                  </p>
                  {current.details && current.details.length > 0 && (
                    <ul className="mt-6 space-y-2">
                      {current.details.map((d) => (
                        <li key={d} className="flex items-start gap-3 text-sm text-platinum/75">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-brand-400" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </div>

            {/* Component list (mobile-friendly tap targets) */}
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {hotspots.map((h) => {
                const isActive = h.index === active;
                return (
                  <li key={h.index}>
                    <button
                      type="button"
                      onClick={() => setActive(h.index)}
                      className={cn(
                        "flex w-full items-center gap-3 border px-3 py-2.5 text-left text-xs transition-colors",
                        isActive
                          ? "border-brand-400/60 bg-brand-500/10 text-white"
                          : "border-white/10 bg-transparent text-platinum/75 hover:border-white/25 hover:text-white",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px]",
                          isActive
                            ? "bg-brand-500 text-white"
                            : "bg-white/10 text-platinum/80",
                        )}
                      >
                        {h.index}
                      </span>
                      <span className="truncate">{h.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
