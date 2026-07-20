import Image from "next/image";
import { Reveal } from "@/components/Reveal";

interface ConopsSectionProps {
  image?: string;
  caption?: string;
  rocketName: string;
}

/**
 * CONOPS (Concept of Operations) section.
 * Clean, full-bleed diagram with a short caption.
 */
export function ConopsSection({ image, caption, rocketName }: ConopsSectionProps) {
  return (
    <section className="section-y border-t border-white/10">
      <div className="container-page">
        <Reveal>
          <p className="label-violet">/ Mission Sequence</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 display-hero text-3xl text-white sm:text-4xl lg:text-5xl">
            Concept of Operations
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-platinum/75">
            {caption ??
              `Mission timeline for ${rocketName} — from rail departure through recovery and post-landing payload operations.`}
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="relative mt-12 aspect-[16/10] w-full sm:aspect-[2/1]">
            {image ? (
              <Image
                src={image}
                alt={`Concept of Operations diagram for ${rocketName}`}
                fill
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-contain drop-shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-steel">
                  CONOPS coming soon
                </span>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
