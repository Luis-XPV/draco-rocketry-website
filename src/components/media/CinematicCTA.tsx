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
  /** Force a file download (for same-origin assets like the proposal PDF). */
  download?: boolean;
  variant?: "primary" | "secondary" | "outline";
}

interface CinematicCTAProps {
  media?: MediaSource;
  eyebrow?: string;
  title: React.ReactNode;
  /** Override the title's default text-4xl/sm:text-6xl sizing — for long,
   *  unbreakable strings (e.g. an email address) that don't fit at hero scale. */
  titleClassName?: string;
  description?: React.ReactNode;
  buttons: CTA[];
}

/**
 * Full-bleed cinematic call-to-action band used to close major pages.
 * Falls back to a placeholder field when no media is supplied.
 */
export function CinematicCTA({
  media = { placeholderLabel: "Closing footage" },
  eyebrow,
  title,
  titleClassName,
  description,
  buttons,
}: CinematicCTAProps) {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <VideoBackground source={media} overlay="full" showPlaceholderLabel={false} />
      {/* Top fade from black so the section eases in from the page background above it, no hard cut. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black to-transparent" />

      <div className="container-page relative z-10 w-full py-24 text-center">
        <Reveal>
          {eyebrow && <p className="label-violet mb-6">{eyebrow}</p>}
          <h2
            className={cn(
              "display-hero mx-auto max-w-4xl break-words text-4xl text-white sm:text-6xl",
              titleClassName,
            )}
          >
            {title}
          </h2>
          {description && (
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-platinum/80">
              {description}
            </p>
          )}
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {buttons.map((b, i) => (
              <Button
                key={b.label}
                href={b.href}
                external={b.external}
                {...(b.download ? { download: true } : {})}
                variant={b.variant ?? (i === 0 ? "primary" : "secondary")}
                size="lg"
                className="w-full sm:w-auto"
              >
                {b.label}
                {i === 0 && <ArrowRight className="h-4 w-4" />}
              </Button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
