"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import type { Rocket } from "@/data/rockets";

const PENDING = "Data pending";

function extractLength(dimensions?: string): string | undefined {
  if (!dimensions) return undefined;
  const ft = dimensions.match(/(\d+(?:\.\d+)?)\s*ft/);
  if (ft) return `${ft[1]} ft`;
  const inMatch = dimensions.match(/(\d+(?:\.\d+)?)\s*in/);
  return inMatch ? `${inMatch[1]} in` : undefined;
}

function extractDiameter(dimensions?: string): string | undefined {
  if (!dimensions) return undefined;
  const m = dimensions.match(/(\d+(?:\.\d+)?)\s*in\s*diameter/i);
  return m ? `${m[1]} in` : undefined;
}

/**
 * MASA Clementine-style vehicle overview.
 *
 * Top: the internal-components render of the rocket, laid out HORIZONTALLY, with
 * (+) hotspots. Selecting a marker reveals the component/subsystem it points to
 * (tooltip on the marker + a detail panel below). When no internal render is
 * available, a polished "coming soon" placeholder is shown instead.
 *
 * Below: a stat list (Apogee, Weight, Length, Diameter, Motor, Airframe).
 */
export function VehicleOverviewMasa({ rocket }: { rocket: Rocket }) {
  const length = rocket.length ?? extractLength(rocket.dimensions);
  const diameter = rocket.diameter ?? extractDiameter(rocket.dimensions);
  const airframe = rocket.airframe ?? rocket.materials?.[0];
  const apogee = rocket.achievedApogee ?? rocket.targetApogee;

  const rows: { label: string; value?: string }[] = [
    { label: "Apogee", value: apogee },
    { label: "Weight", value: rocket.weight },
    { label: "Length", value: length },
    { label: "Diameter", value: diameter },
    { label: "Motor", value: rocket.motor },
    { label: "Airframe", value: airframe },
  ];

  const internal = rocket.internalRender;
  const hotspots = rocket.componentHotspots ?? [];
  const hasInternal = Boolean(internal);
  const hasHotspots = hasInternal && hotspots.length > 0;

  const [active, setActive] = useState<number | null>(null);
  const current = hotspots.find((h) => h.index === active) ?? null;

  return (
    <section className="relative section-y border-t border-white/10 overflow-hidden">
      {/* Subtle background tone */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(40,30,70,0.18)_0%,_rgba(8,8,12,0)_70%)]"
      />

      <div className="container-page">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-platinum/60">
            {rocket.name}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-3 display-hero text-3xl text-white sm:text-4xl lg:text-5xl">
            Vehicle Overview
          </h2>
        </Reveal>

        {/* ── Internal-components rocket, laid horizontally, with (+) hotspots ── */}
        <Reveal delay={0.1}>
          <div className="mt-12">
            {hasInternal ? (
              <InternalExplorer
                image={internal!}
                hotspots={hotspots}
                rocketName={rocket.name}
                active={active}
                setActive={setActive}
              />
            ) : (
              <div className="relative flex aspect-[16/6] w-full items-center justify-center overflow-hidden border border-dashed border-white/12 bg-white/[0.02]">
                <div className="absolute inset-0 bg-tech-grid opacity-30 mask-radial" />
                <div className="relative flex flex-col items-center gap-2 text-center">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-300">
                    Internal View
                  </span>
                  <p className="text-sm text-platinum/70">
                    Internal-components render coming soon
                  </p>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        {/* Active-component detail panel (only when hotspots are mapped) */}
        {hasHotspots && (
          <Reveal delay={0.05}>
            <div className="mt-6 min-h-[92px] border-t border-white/10 pt-6">
              {current ? (
                <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-8">
                  <div className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 font-mono text-[11px] text-white">
                      {current.index}
                    </span>
                    <h3 className="display-xl text-xl text-white sm:text-2xl">
                      {current.label}
                    </h3>
                  </div>
                  <div>
                    <p className="text-base leading-relaxed text-platinum/85">
                      {current.description}
                    </p>
                    {current.details && current.details.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                        {current.details.map((d) => (
                          <li
                            key={d}
                            className="flex items-center gap-2 text-sm text-platinum/70"
                          >
                            <span className="h-1 w-1 shrink-0 bg-brand-400" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-platinum/55">
                  Select a{" "}
                  <span className="inline-flex h-4 w-4 translate-y-0.5 items-center justify-center rounded-full bg-brand-500/80 text-white">
                    <Plus className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>{" "}
                  marker to explore each subsystem inside {rocket.name}.
                </p>
              )}
            </div>
          </Reveal>
        )}

        {/* Static internal overview — interactive hotspots not yet mapped */}
        {hasInternal && !hasHotspots && (
          <Reveal delay={0.05}>
            <p className="mt-6 border-t border-white/10 pt-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
              Internal-components overview · interactive labels coming soon
            </p>
          </Reveal>
        )}

        {/* ── Specifications ── */}
        <Reveal delay={0.1}>
          <dl className="mt-12 grid border-t border-white/10 sm:grid-cols-2 sm:gap-x-16">
            {rows.map((r) => {
              const pending = !r.value;
              return (
                <div
                  key={r.label}
                  className="flex items-baseline justify-between gap-6 border-b border-white/10 py-5"
                >
                  <dt className="text-[15px] uppercase tracking-[0.18em] text-platinum/70 sm:text-sm">
                    {r.label}
                  </dt>
                  <dd
                    className={
                      pending
                        ? "font-mono text-sm text-steel/50"
                        : "display-xl text-lg text-white sm:text-xl"
                    }
                  >
                    {r.value ?? PENDING}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */

interface ExplorerProps {
  image: string;
  hotspots: NonNullable<Rocket["componentHotspots"]>;
  rocketName: string;
  active: number | null;
  setActive: (i: number | null) => void;
}

function InternalExplorer({
  image,
  hotspots,
  rocketName,
  active,
  setActive,
}: ExplorerProps) {
  return (
    <div className="relative aspect-[31/5] w-full">
      <Image
        src={image}
        alt={`Internal components of ${rocketName}`}
        fill
        sizes="100vw"
        className="object-contain drop-shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
        priority={false}
      />

      {hotspots.map((h) => {
        const isActive = h.index === active;
        // Markers sit OFF the airframe: above it (y < 50) or below it (y > 50).
        // The connector points back toward the body and the tooltip opens
        // outward (away from the rocket) so nothing covers the cutaway.
        const above = h.y < 50;
        const tooltipTx = h.x > 78 ? "-92%" : h.x < 14 ? "-8%" : "-50%";
        return (
          <div
            key={h.index}
            className="absolute z-10"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
          >
            {/* Connector from the marker toward the airframe */}
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute left-1/2 w-px -translate-x-1/2 transition-colors duration-200",
                isActive ? "bg-brand-400/70" : "bg-white/20",
                above ? "top-1/2 h-7" : "bottom-1/2 h-7",
              )}
            />

            <button
              type="button"
              aria-label={`Show ${h.label}`}
              aria-pressed={isActive}
              onClick={() => setActive(isActive ? null : h.index)}
              onMouseEnter={() => setActive(h.index)}
              onFocus={() => setActive(h.index)}
              className={cn(
                "group relative flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-200",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300",
                isActive
                  ? "scale-110 border-brand-300 bg-brand-500 text-white shadow-[0_0_0_5px_rgba(168,85,247,0.18)]"
                  : "border-white/40 bg-ink-900/75 text-white/85 backdrop-blur-sm hover:border-brand-400 hover:bg-brand-500 hover:text-white",
              )}
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            </button>

            {/* Marker tooltip — component name (opens away from the body) */}
            <span
              role="tooltip"
              style={{ transform: `translateX(${tooltipTx})` }}
              className={cn(
                "pointer-events-none absolute left-0 z-20 whitespace-nowrap rounded-sm border border-white/15 bg-ink-950/95 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-white shadow-lg backdrop-blur-sm transition-opacity duration-150",
                isActive ? "opacity-100" : "opacity-0",
                above ? "bottom-5" : "top-5",
              )}
            >
              <span className="text-brand-300">{String(h.index).padStart(2, "0")}</span>{" "}
              {h.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
