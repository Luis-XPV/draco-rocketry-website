import Image from "next/image";
import type { SubsystemHighlight } from "@/data/rockets";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

/**
 * SASA Minerva II-inspired subsystem grid.
 * Alternating layout: image left/text right, then text left/image right.
 */
export function SubsystemHighlights({ subsystems }: { subsystems: SubsystemHighlight[] }) {
  if (!subsystems.length) return null;

  return (
    <section className="section-y border-t border-white/10">
      <div className="container-page">
        <Reveal>
          <p className="label-violet">/ Engineering Highlights</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 display-hero text-3xl text-white sm:text-4xl lg:text-5xl">
            Key subsystems
          </h2>
        </Reveal>

        <div className="mt-16 space-y-20 sm:space-y-28">
          {subsystems.map((s, i) => {
            const left = i % 2 === 0;
            // "large" trades the default 50/50 split for 60/40 — the image
            // column is 20% wider than default, and since the image box
            // keeps a fixed aspect-[4/3], its height grows the same 20%,
            // so it reads as a uniformly bigger figure, not just wider.
            const large = s.imageSize === "large";
            return (
              <div
                key={s.name}
                className={cn(
                  "grid items-center gap-8 lg:gap-16",
                  large
                    ? left
                      ? "lg:grid-cols-[3fr_2fr]"
                      : "lg:grid-cols-[2fr_3fr]"
                    : "lg:grid-cols-2",
                )}
              >
                {/* Image — borderless */}
                <Reveal
                  className={cn(
                    "relative aspect-[4/3] w-full",
                    left ? "lg:order-1" : "lg:order-2",
                  )}
                >
                  {s.image ? (
                    <Image
                      src={s.image}
                      alt={s.imageAlt ?? s.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain drop-shadow-[0_10px_32px_rgba(0,0,0,0.5)]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-steel">
                        Photo coming soon
                      </span>
                    </div>
                  )}
                </Reveal>

                {/* Text */}
                <Reveal delay={0.05} className={cn(left ? "lg:order-2" : "lg:order-1")}>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-300">
                    Subsystem {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 display-xl text-2xl text-white sm:text-3xl">{s.name}</h3>
                  <p className="mt-4 text-base leading-relaxed text-platinum/85">
                    {s.description}
                  </p>
                  {s.bullets && s.bullets.length > 0 && (
                    <ul className="mt-6 space-y-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-sm text-platinum/75">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-brand-400" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
