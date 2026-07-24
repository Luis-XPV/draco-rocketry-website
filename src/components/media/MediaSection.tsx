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

interface MediaSectionProps {
  media: MediaSource;
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  bullets?: string[];
  ctas?: CTA[];
  /** Which side the media sits on (desktop). */
  mediaSide?: "left" | "right";
  /**
   * "cover" (default): fixed-aspect panel, cropped to fill, technical corner
   * ticks. "natural": the photo keeps its own aspect ratio (never cropped),
   * rounded corners, no corner ticks. Requires `media.width`/`media.height`.
   */
  mediaFit?: "cover" | "natural";
  className?: string;
}

/**
 * Editorial split layout: a tall media panel beside a text block.
 * Alternate `mediaSide` between sections to create rhythm and asymmetry.
 */
export function MediaSection({
  media,
  index,
  eyebrow,
  title,
  body,
  bullets,
  ctas,
  mediaSide = "right",
  mediaFit = "cover",
  className,
}: MediaSectionProps) {
  const natural = mediaFit === "natural";

  return (
    <section className={cn("section-y", className)}>
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Media panel */}
          <Reveal
            className={cn(
              "relative w-full overflow-hidden border border-white/10",
              natural ? "rounded-2xl" : "aspect-[4/3] lg:aspect-[5/6]",
              mediaSide === "left" ? "lg:order-1" : "lg:order-2",
            )}
          >
            <VideoBackground source={media} overlay={natural ? "none" : "bottom"} fit={mediaFit} />
            {/* Corner ticks for a technical, instrument-panel feel */}
            {!natural && (
              <>
                <span className="absolute left-3 top-3 z-10 h-4 w-4 border-l border-t border-white/30" />
                <span className="absolute right-3 top-3 z-10 h-4 w-4 border-r border-t border-white/30" />
                <span className="absolute bottom-3 left-3 z-10 h-4 w-4 border-b border-l border-white/30" />
                <span className="absolute bottom-3 right-3 z-10 h-4 w-4 border-b border-r border-white/30" />
              </>
            )}
          </Reveal>

          {/* Text */}
          <div className={cn(mediaSide === "left" ? "lg:order-2" : "lg:order-1")}>
            {(index || eyebrow) && (
              <Reveal>
                <div className="mb-5 flex items-center gap-3">
                  {index && <span className="label-violet">{index}</span>}
                  {index && eyebrow && <span className="h-px w-8 bg-brand-400/60" />}
                  {eyebrow && <span className="label">{eyebrow}</span>}
                </div>
              </Reveal>
            )}
            <Reveal delay={0.05}>
              <h2 className="display-xl text-3xl text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>
            </Reveal>
            {body && (
              <Reveal delay={0.1}>
                <div className="mt-5 text-lg leading-relaxed text-platinum/75">{body}</div>
              </Reveal>
            )}
            {bullets && bullets.length > 0 && (
              <Reveal delay={0.14}>
                <ul className="mt-7 space-y-3">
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
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
      </div>
    </section>
  );
}
