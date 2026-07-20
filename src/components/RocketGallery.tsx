import Image from "next/image";
import type { RocketImage } from "@/data/rockets";
import { Reveal } from "@/components/Reveal";

/** Responsive, premium photo grid for a rocket's mission gallery. */
export function RocketGallery({ images }: { images: RocketImage[] }) {
  if (images.length === 0) return null;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((img, i) => (
        <Reveal key={img.src} delay={Math.min(i * 0.06, 0.24)}>
          <figure className="group relative overflow-hidden border border-white/10 bg-ink-900">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 scrim-b opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-platinum/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {img.alt}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
