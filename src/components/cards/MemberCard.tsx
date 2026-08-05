import Image from "next/image";
import { Linkedin, Mail } from "lucide-react";
import type { Member } from "@/data/team";
import { InitialsAvatar } from "@/components/PlaceholderImage";
import { site } from "@/data/site";

/**
 * Plain photo caption — no card frame. LinkedIn greys out (non-interactive)
 * until a member's profile is set; email always works, falling back to the
 * general DRACO inbox until an individual address is set.
 */
export function MemberCard({ member }: { member: Member }) {
  const { name, position, major, image, linkedin, email } = member;

  return (
    <div>
      {/* Photo / avatar */}
      <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-lg">
        {image ? (
          <Image
            src={image}
            alt={`${name}, ${position}`}
            fill
            sizes="(max-width: 640px) 50vw, 270px"
            className="object-cover object-top transition-all duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <InitialsAvatar name={name} />
        )}
      </div>

      {/* Name plate — plain text, no box */}
      <div className="mt-3.5">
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

      {/* Contact icons */}
      <div className="mt-3 flex items-center gap-4">
        {linkedin ? (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on LinkedIn`}
            className="text-steel transition-colors hover:text-white"
          >
            <Linkedin className="h-4 w-4" strokeWidth={1.75} />
          </a>
        ) : (
          <span aria-hidden className="text-steel/25">
            <Linkedin className="h-4 w-4" strokeWidth={1.75} />
          </span>
        )}
        <a
          href={`mailto:${email ?? site.email}`}
          aria-label={`Email ${name}`}
          className="text-steel transition-colors hover:text-white"
        >
          <Mail className="h-4 w-4" strokeWidth={1.75} />
        </a>
      </div>
    </div>
  );
}
