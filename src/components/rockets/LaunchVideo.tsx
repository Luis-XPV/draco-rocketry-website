import { Reveal } from "@/components/Reveal";

interface LaunchVideoProps {
  src: string;
  poster?: string;
  rocketName: string;
}

/**
 * Launch video player — sits at the top of the gallery when available.
 * Uses HTML5 video with controls, lazy metadata loading. Not muted: playback
 * here only ever starts from a visitor pressing the native play control
 * (there's no `autoPlay`/`loop`), and browsers only block *unmuted
 * autoplay* — user-initiated playback is exempt, so this can safely play
 * with the launch audio intact. Keep this distinct from the sitewide
 * "muted, autoplay, loop" background-video convention (`VideoBackground`,
 * `LoopVideo`): that rule exists because THOSE videos start themselves.
 * This one doesn't.
 */
export function LaunchVideo({ src, poster, rocketName }: LaunchVideoProps) {
  return (
    <Reveal>
      <div className="relative w-full overflow-hidden border border-white/10 bg-ink-950">
        <video
          className="block aspect-video w-full"
          controls
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={`${rocketName} launch footage, with audio`}
        >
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
