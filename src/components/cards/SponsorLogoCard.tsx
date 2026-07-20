import Image from "next/image";
import type { Sponsor } from "@/data/sponsors";

/**
 * A single floating sponsor logo — no card, no plate, no background. The logo
 * (a transparent PNG/WebP designed for dark surfaces) sits inside a fixed-size
 * bounding box so every sponsor renders at a consistent visual height
 * regardless of its native aspect ratio. Subtle opacity + lift on hover.
 */
export function SponsorLogoCard({ sponsor }: { sponsor: Sponsor }) {
  const { name, logo, url } = sponsor;

  const inner = logo ? (
    <div className="flex h-16 w-full items-center justify-center sm:h-20 lg:h-24">
      <Image
        src={logo}
        alt={`${name} logo`}
        width={260}
        height={110}
        className="max-h-full w-auto max-w-full object-contain opacity-90 transition-all duration-300 group-hover:scale-[1.04] group-hover:opacity-100"
      />
    </div>
  ) : (
    <div className="flex h-16 w-full items-center justify-center sm:h-20 lg:h-24">
      <span className="text-center font-mono text-xs uppercase tracking-[0.18em] text-steel">
        {name}
      </span>
    </div>
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        title={name}
        className="group block"
      >
        {inner}
      </a>
    );
  }
  return (
    <div className="group" title={name}>
      {inner}
    </div>
  );
}
