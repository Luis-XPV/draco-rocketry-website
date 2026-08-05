import { socialLinks, tiktokUrl } from "@/data/social-links";
import { IconGlow } from "@/components/ui/IconGlow";
import { cn } from "@/lib/utils";

/** TikTok glyph (lucide-react has no official TikTok icon). */
export function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.39-2.46V7.3a5.66 5.66 0 0 0-.8-.06A5.68 5.68 0 0 0 4.2 12.9a5.68 5.68 0 0 0 11.36 0V9.01a7.35 7.35 0 0 0 4.29 1.37V7.3a4.28 4.28 0 0 1-3.25-1.48Z" />
    </svg>
  );
}

export function SocialLinks({
  className,
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
}) {
  const itemClass =
    "group/icon relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-steel transition-colors duration-200 hover:border-brand-400/50 hover:bg-brand-500/10 hover:text-white";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {socialLinks.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className={itemClass}
        >
          <IconGlow />
          <Icon className={cn("h-[18px] w-[18px]", iconClassName)} strokeWidth={1.75} />
        </a>
      ))}
      <a
        href={tiktokUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
        className={itemClass}
      >
        <IconGlow />
        <TikTokIcon className={cn("h-[17px] w-[17px]", iconClassName)} />
      </a>
    </div>
  );
}
