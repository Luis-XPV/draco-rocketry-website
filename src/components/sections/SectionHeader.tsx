import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {(index || eyebrow) && (
        <div
          className={cn(
            "mb-5 flex items-center gap-3",
            align === "center" && "justify-center",
          )}
        >
          {index && <span className="label-violet">{index}</span>}
          {index && eyebrow && <span className="h-px w-8 bg-brand-400/50" />}
          {eyebrow && <span className="label">{eyebrow}</span>}
        </div>
      )}
      <h2 className="display-xl text-3xl text-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-platinum/75 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
