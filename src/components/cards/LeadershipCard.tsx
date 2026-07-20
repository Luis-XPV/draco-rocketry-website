import Image from "next/image";
import { Linkedin } from "lucide-react";
import type { Member } from "@/data/team";
import { InitialsAvatar } from "@/components/PlaceholderImage";

/** Compact leadership row used in the Home leadership preview. */
export function LeadershipCard({ member }: { member: Member }) {
  const { name, position, major, image, linkedin } = member;
  return (
    <div className="group flex items-center gap-4 border-t border-white/10 py-5 transition-colors duration-300 hover:bg-white/[0.02]">
      <div className="relative h-14 w-14 shrink-0 overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={`${name}, ${position}`}
            fill
            sizes="56px"
            className="object-cover object-top transition-all duration-500"
          />
        ) : (
          <InitialsAvatar name={name} />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="display-xl truncate text-base text-white">{name}</h3>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-300">
          {position}
        </p>
        {major && (
          <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
            {major}
          </p>
        )}
      </div>
      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on LinkedIn`}
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-steel transition-colors hover:border-brand-400/50 hover:text-white"
        >
          <Linkedin className="h-4 w-4" strokeWidth={1.75} />
        </a>
      )}
    </div>
  );
}
