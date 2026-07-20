import Image from "next/image";
import { Linkedin, FileText } from "lucide-react";
import type { Member } from "@/data/team";
import { InitialsAvatar } from "@/components/PlaceholderImage";

export function MemberCard({ member }: { member: Member }) {
  const { name, position, major, image, linkedin, resume } = member;

  return (
    <div className="group relative overflow-hidden border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-white/25">
      {/* Photo / avatar */}
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={`${name}, ${position}`}
            fill
            sizes="(max-width: 640px) 50vw, 230px"
            className="object-cover object-top transition-all duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <InitialsAvatar name={name} />
        )}
      </div>

      {/* Name plate below the image */}
      <div className="p-4 border-t border-white/10">
        <h3 className="display-xl text-base text-white">{name}</h3>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-300">
          {position}
        </p>
        {major && (
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
            {major}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-stretch divide-x divide-white/10 border-t border-white/10">
        {linkedin ? (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on LinkedIn`}
            className="flex flex-1 items-center justify-center gap-1.5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-steel transition-colors hover:bg-brand-500/10 hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} />
            LinkedIn
          </a>
        ) : null}
        {resume ? (
          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} resume`}
            className="flex flex-1 items-center justify-center gap-1.5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-steel transition-colors hover:bg-brand-500/10 hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
            Resume
          </a>
        ) : (
          <span className="flex flex-1 items-center justify-center gap-1.5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-steel/40">
            <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
            Resume soon
          </span>
        )}
      </div>
    </div>
  );
}
