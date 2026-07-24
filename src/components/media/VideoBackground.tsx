"use client";

import { useState } from "react";
import Image from "next/image";
import type { MediaSource } from "@/data/media";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

type Overlay = "bottom" | "left" | "full" | "none";

const overlayClass: Record<Overlay, string> = {
  bottom: "scrim-b",
  left: "scrim-l",
  full: "scrim-full",
  none: "",
};

interface VideoBackgroundProps {
  source: MediaSource;
  /** Scrim style for text readability over media. */
  overlay?: Overlay;
  /** Mark the image as priority (hero LCP). */
  priority?: boolean;
  className?: string;
  /** Extra classes for the overlay layer. */
  overlayClassName?: string;
  /** Show the small maintainer "footage" hint on the placeholder. */
  showPlaceholderLabel?: boolean;
  /**
   * "cover" (default) absolutely fills the parent, cropping via object-cover.
   * "natural" renders the still image at its own intrinsic aspect ratio —
   * never cropped or stretched. Requires `source.width`/`source.height` and
   * assumes an image (not video/placeholder) is present; falls back to
   * "cover" otherwise.
   */
  fit?: "cover" | "natural";
  /** CSS object-position for the "cover" image, e.g. "center 70%" to keep more of the bottom visible. Defaults to "center". */
  objectPosition?: string;
}

/**
 * Fills its (relative) parent with the best available media:
 *   video -> image -> polished cinematic placeholder.
 * All background videos are muted, looping, inline, and never autoplay sound.
 */
export function VideoBackground({
  source,
  overlay = "bottom",
  priority = false,
  className,
  overlayClassName,
  showPlaceholderLabel = true,
  fit = "cover",
  objectPosition = "center",
}: VideoBackgroundProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const { video, image, poster, alt, placeholderLabel, width, height } = source;

  // Reduced-motion users never get the autoplaying background video — they see
  // the still image (or poster) instead. No motion, and the video is never
  // even downloaded. SSR renders the video once (hook is false on the server),
  // then swaps to the still on hydration for reduced-motion users.
  const stillSrc = image ?? poster;
  const showVideo = Boolean(video) && !videoFailed && !reduceMotion;
  const showImage = !showVideo && Boolean(stillSrc);
  const showPlaceholder = !showVideo && !showImage;
  const natural = fit === "natural" && showImage && Boolean(width) && Boolean(height);

  return (
    <div
      className={cn(
        natural ? "relative w-full overflow-hidden bg-black" : "absolute inset-0 overflow-hidden bg-black",
        className,
      )}
    >
      {showVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster ?? image}
          onError={() => setVideoFailed(true)}
        >
          <source src={video} type="video/mp4" />
        </video>
      )}

      {showImage && natural && (
        <Image
          src={stillSrc as string}
          alt={alt ?? ""}
          width={width}
          height={height}
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="block h-auto w-full"
        />
      )}

      {showImage && !natural && (
        <Image
          src={stillSrc as string}
          alt={alt ?? ""}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition }}
        />
      )}

      {showPlaceholder && (
        <div className="absolute inset-0 grain">
          {/* Layered near-black field with a faint technical grid */}
          <div className="absolute inset-0 bg-gradient-to-br from-ink-800 via-ink-950 to-black" />
          <div className="absolute inset-0 bg-tech-grid opacity-60 mask-radial" />
          {/* Slow vertical scan line — subtle motion, no media required */}
          <div className="absolute inset-x-0 top-0 h-px animate-scan-down bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
          {/* Faint horizon glow */}
          <div className="absolute -bottom-1/3 left-1/2 h-[60%] w-[120%] -translate-x-1/2 rounded-[50%] bg-brand-900/25 blur-[120px]" />
          {/* Maintainer hint — unobtrusive, top-right (away from content) */}
          {placeholderLabel && showPlaceholderLabel && (
            <div className="absolute right-5 top-24 flex items-center gap-2 opacity-40">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              <span className="label">{placeholderLabel}</span>
            </div>
          )}
        </div>
      )}

      {/* Readability scrim */}
      {overlay !== "none" && (
        <div className={cn("absolute inset-0", overlayClass[overlay], overlayClassName)} />
      )}
    </div>
  );
}
