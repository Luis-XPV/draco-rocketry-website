"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface LoopVideoProps {
  src: string;
  poster?: string;
  alt?: string;
  className?: string;
}

/**
 * Inline, muted, looping background video for cards and feature blocks.
 *
 * Plays only while visible (IntersectionObserver) to save resources and to make
 * autoplay reliable across browsers that defer offscreen playback. Honors
 * prefers-reduced-motion by leaving the poster frame in place.
 */
export function LoopVideo({ src, poster, alt, className }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={cn("absolute inset-0 h-full w-full object-cover", className)}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      poster={poster}
      aria-label={alt}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
