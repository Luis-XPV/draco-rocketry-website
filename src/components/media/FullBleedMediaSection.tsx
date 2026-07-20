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
  ctas?: CTA[];
  align?: "left" | "center";
  /** Vertical size of the band. */
  height?: "tall" | "screen";
  overlay?: "bottom" | "left" | "full";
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
  ctas,
  align = "left",
  height = "tall",
  overlay = "left",
  className,
}: FullBleedMediaSectionProps) {
  return (
    <section
      className={cn(
        "relative flex items-end overflow-hidden",
        height === "screen" ? "min-h-screen" : "min-h-[75vh]",
        className,
      )}
    >
      <VideoBackground source={media} overlay={overlay} />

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
