import type { MediaSource } from "@/data/media";
import { VideoBackground } from "@/components/media/VideoBackground";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CTA {
  label: string;
  href: string;
  external?: boolean;
  variant?: "primary" | "secondary" | "outline";
}

interface FullBleedMediaSectionProps {
  media: MediaSource;
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  bullets?: string[];
  ctas?: CTA[];
  align?: "left" | "center";
  /** Vertical size of the band. */
  height?: "tall" | "screen";
  overlay?: "bottom" | "left" | "full";
  /** CSS object-position for the background photo, e.g. "center 70%" to keep more of the bottom visible. */
  mediaPosition?: string;
  /** Vertical position of the text block within the band. "end" (default) matches PageHero; "center" centers it. */
  contentAlign?: "end" | "center";
  className?: string;
}

/**
 * A full-width cinematic media band with text composited over it.
 * Replaces generic "card" sections with immersive, editorial composition.
 */
export function FullBleedMediaSection({
  media,
  index,
  eyebrow,
  title,
  body,
  bullets,
  ctas,
  align = "left",
  height = "tall",
  overlay = "left",
  mediaPosition,
  contentAlign = "end",
  className,
}: FullBleedMediaSectionProps) {
  return (
    <section
      className={cn(
        "relative flex overflow-hidden",
        contentAlign === "center" ? "items-center" : "items-end",
        height === "screen" ? "min-h-screen" : "min-h-[75vh]",
        className,
      )}
    >
      <VideoBackground source={media} overlay={overlay} objectPosition={mediaPosition} />
      {/* Top + bottom fade from black so the section eases in/out of the page's black background, no hard cut. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />

      <div className="container-page relative z-10 w-full py-16 sm:py-24">
        <div
          className={cn(
            "max-w-3xl",
            align === "center" && "mx-auto max-w-4xl text-center",
          )}
        >
          {(index || eyebrow) && (
            <Reveal>
              <div
                className={cn(
                  "mb-6 flex items-center gap-3",
                  align === "center" && "justify-center",
                )}
              >
                {index && <span className="label-violet">{index}</span>}
                {index && eyebrow && <span className="h-px w-8 bg-brand-400/60" />}
                {eyebrow && <span className="label">{eyebrow}</span>}
              </div>
            </Reveal>
          )}

          <Reveal delay={0.05}>
            <h2 className="display-xl text-3xl text-white sm:text-5xl lg:text-6xl">
              {title}
            </h2>
          </Reveal>

          {body && (
            <Reveal delay={0.12}>
              <div
                className={cn(
                  "mt-6 max-w-xl text-lg leading-relaxed text-platinum/80",
                  align === "center" && "mx-auto",
                )}
              >
                {body}
              </div>
            </Reveal>
          )}

          {bullets && bullets.length > 0 && (
            <Reveal delay={0.15}>
              <ul
                className={cn(
                  "mt-7 space-y-3",
                  align === "center" && "mx-auto inline-block text-left",
                )}
              >
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-platinum/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-400" />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {ctas && ctas.length > 0 && (
            <Reveal delay={0.18}>
              <div
                className={cn(
                  "mt-9 flex flex-col gap-3 sm:flex-row",
                  align === "center" && "sm:justify-center",
                )}
              >
                {ctas.map((c, i) => (
                  <Button
                    key={c.label}
                    href={c.href}
                    external={c.external}
                    variant={c.variant ?? (i === 0 ? "primary" : "secondary")}
                    size="lg"
                  >
                    {c.label}
                    {i === 0 && <ArrowRight className="h-4 w-4" />}
                  </Button>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
