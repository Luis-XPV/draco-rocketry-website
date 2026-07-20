import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/utils";

/**
 * Premium dark aerospace placeholder used when a real image is missing.
 * Cinematic, restrained — reads as intentional, not "broken image".
 */
export function PlaceholderImage({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-ink-800 via-ink-950 to-black grain",
        className,
      )}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={!label}
    >
      <div className="absolute inset-0 bg-tech-grid opacity-50 mask-radial" />
      <div className="absolute -bottom-1/4 left-1/2 h-[55%] w-[120%] -translate-x-1/2 rounded-[50%] bg-brand-900/25 blur-[90px]" />
      {label && (
        <div className="absolute bottom-4 left-4 z-[2] flex items-center gap-2 opacity-60">
          <span className="h-1.5 w-1.5 bg-brand-400" />
          <span className="label">{label}</span>
        </div>
      )}
    </div>
  );
}

/** Avatar placeholder showing member initials over a DRACO-themed field. */
export function InitialsAvatar({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-ink-800 via-ink-900 to-black",
        className,
      )}
      role="img"
      aria-label={name}
    >
      <div className="absolute inset-0 bg-tech-grid opacity-40" />
      <div className="absolute -bottom-8 left-1/2 h-24 w-32 -translate-x-1/2 rounded-[50%] bg-brand-900/30 blur-2xl" />
      <span className="relative font-display text-3xl font-normal tracking-[0.06em] text-white/80">
        {getInitials(name)}
      </span>
    </div>
  );
}
