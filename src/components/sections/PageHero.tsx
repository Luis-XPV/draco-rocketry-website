import type { MediaSource } from "@/data/media";
import { VideoBackground } from "@/components/media/VideoBackground";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /** Optional cinematic background media. Falls back to a placeholder field. */
  media?: MediaSource;
  className?: string;
}

/**
 * Cinematic interior-page hero. When `media` is supplied it renders a
 * full-bleed video/image background with a scrim; otherwise a clean dark field.
 */
export function PageHero({
  index,
  eyebrow,
  title,
  description,
  children,
  media,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        // Full-viewport hero — the visitor has to scroll past it before the
        // page body comes into view. svh keeps it exact under mobile browser chrome.
        "relative flex min-h-[100svh] items-end overflow-hidden",
        className,
      )}
    >
      {media ? (
        <VideoBackground source={media} overlay="left" priority showPlaceholderLabel={false} />
      ) : (
        <div aria-hidden className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900 to-ink-950" />
          <div className="absolute inset-0 bg-tech-grid opacity-50 mask-radial" />
          <div className="absolute -top-1/4 left-[10%] h-[420px] w-[520px] rounded-full bg-brand-900/20 blur-[140px]" />
        </div>
      )}

      <div className="container-page relative z-10 w-full pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="max-w-3xl">
          {(index || eyebrow) && (
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                {index && <span className="label-violet">{index}</span>}
                {index && eyebrow && <span className="h-px w-8 bg-brand-400/60" />}
                {eyebrow && <span className="label">{eyebrow}</span>}
              </div>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h1 className="display-hero text-5xl text-white sm:text-6xl lg:text-7xl">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-platinum/80">
                {description}
              </p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.2}>
              <div className="mt-9">{children}</div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
