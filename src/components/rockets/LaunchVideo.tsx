import { Reveal } from "@/components/Reveal";

interface LaunchVideoProps {
  src: string;
  poster?: string;
  rocketName: string;
}

/**
 * Launch video player — sits at the top of the gallery when available.
 * Uses HTML5 video with controls, lazy metadata loading, no autoplay sound.
 */
export function LaunchVideo({ src, poster, rocketName }: LaunchVideoProps) {
  return (
    <Reveal>
      <div className="relative w-full overflow-hidden border border-white/10 bg-ink-950">
        <video
          className="block aspect-video w-full"
          controls
          muted
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={`${rocketName} launch footage`}
        >
          <source src={src} type="video/quicktime" />
          <source src={src} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        <span className="absolute left-4 top-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/85 mix-blend-difference">
          Launch footage
        </span>
      </div>
    </Reveal>
  );
}
