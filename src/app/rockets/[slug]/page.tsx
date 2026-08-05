import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { rockets, getRocketBySlug } from "@/data/rockets";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Reveal } from "@/components/Reveal";
import { RocketHero } from "@/components/rockets/RocketHero";
import { VehicleOverviewMasa } from "@/components/rockets/VehicleOverviewMasa";
import { ConopsSection } from "@/components/rockets/ConopsSection";
import { SubsystemHighlights } from "@/components/rockets/SubsystemHighlights";
import { LaunchVideo } from "@/components/rockets/LaunchVideo";
import { SharedElementGallery, type GalleryImageItem } from "@/components/ui/shared-element-gallery";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";

export function generateStaticParams() {
  return rockets.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const rocket = getRocketBySlug(params.slug);
  if (!rocket) return { title: "Rocket" };
  return { title: rocket.name, description: rocket.summary };
}

export default function RocketPage({ params }: { params: { slug: string } }) {
  const rocket = getRocketBySlug(params.slug);
  if (!rocket) notFound();

  // Stable, non-random ids derived from the rocket slug + index for photos
  // that don't already specify one in the data file.
  const galleryItems: GalleryImageItem[] = (rocket.galleryImages ?? []).map((img, i) => ({
    id: img.id ?? `${rocket.slug}-gallery-${i}`,
    src: img.src,
    alt: img.alt,
    caption: img.caption,
  }));

  return (
    <>
      {/* A. Hero — full-viewport MASA-style */}
      <RocketHero rocket={rocket} />

      {/* Wrapping div (not applied to a specific section) because which
          section renders first here varies per rocket — isPlaceholder vs.
          not, and `longSummary` is optional — so the scroll-cover class
          needs to land on something that's always present right after the
          hero, not on a conditionally-rendered child. */}
      <div className={heroScrollCoverContentClassName}>
      {rocket.isPlaceholder ? (
        // ── PLACEHOLDER PAGE (Rocket I / II) ────────────────────────────────
        <>
          <section className="section-y">
            <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
              <div>
                <SectionHeader index="/ Overview" eyebrow="Mission Profile" title={rocket.name} />
                <Reveal delay={0.1} className="mt-6 text-lg leading-relaxed text-platinum/80">
                  <p>{rocket.longSummary ?? rocket.summary}</p>
                </Reveal>
              </div>

              {rocket.cadRenderSide && (
                <Reveal delay={0.05}>
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={rocket.cadRenderSide}
                      alt={`${rocket.name} side render`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-contain drop-shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
                    />
                  </div>
                </Reveal>
              )}
            </div>
          </section>

          {/* Internal-components overview (non-interactive) */}
          {rocket.internalRender && (
            <section className="section-y border-t border-white/10">
              <div className="container-page">
                <SectionHeader
                  index="/ Vehicle Overview"
                  eyebrow="Inside the Vehicle"
                  title={`Inside ${rocket.name}`}
                />
                <Reveal delay={0.1}>
                  <div className="relative mt-10 aspect-[31/5] w-full">
                    <Image
                      src={rocket.internalRender}
                      alt={`Internal components of ${rocket.name}`}
                      fill
                      sizes="100vw"
                      className="object-contain drop-shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
                    />
                  </div>
                </Reveal>
                <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
                  Internal-components overview · interactive labels coming soon
                </p>
              </div>
            </section>
          )}

          {rocket.conopsImage && (
            <ConopsSection
              image={rocket.conopsImage}
              caption={rocket.conopsCaption}
              rocketName={rocket.name}
            />
          )}

          {rocket.subsystemHighlights && rocket.subsystemHighlights.length > 0 && (
            <SubsystemHighlights subsystems={rocket.subsystemHighlights} />
          )}

          {/* Recovered mission photos — same gallery used on the full rocket
              pages. Only renders once photos actually exist for this
              archive vehicle; until then the closing "Archive Mission" note
              below is the only placeholder shown. */}
          {galleryItems.length > 0 && (
            <section className="section-y border-t border-white/10">
              <div className="container-page">
                <SectionHeader
                  index="/ Gallery"
                  eyebrow="Recovered Photos"
                  title={`${rocket.name} in Alabama`}
                  description="Design reviews, manufacturing, subscale test launches, and the team behind the mission — recovered from the archives."
                />
                {rocket.video && (
                  <div className="mt-12">
                    <LaunchVideo
                      src={rocket.video}
                      poster={rocket.videoPoster ?? rocket.heroImage}
                      rocketName={rocket.name}
                    />
                  </div>
                )}
                <div className="mt-12">
                  <SharedElementGallery images={galleryItems} />
                </div>
              </div>
            </section>
          )}

          <section className="section-y border-t border-white/10">
            <div className="container-page">
              <Reveal>
                <div className="border border-white/10 bg-white/[0.02] p-10 text-center sm:p-14">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-300">
                    Archive Mission
                  </span>
                  <h3 className="mt-4 display-xl text-2xl text-white sm:text-3xl">
                    Full flight data coming soon
                  </h3>
                  <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-platinum/75">
                    The DRACO team is recovering full flight data and vehicle specifications for
                    this mission from the team archives. Check back as we restore the record.
                  </p>
                </div>
              </Reveal>
            </div>
          </section>
        </>
      ) : (
        // ── FULL ROCKET PAGE ────────────────────────────────────────────────
        <>
          {/* B. Overview — Mission Profile */}
          {rocket.longSummary && (
            <section className="section-y">
              <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <div>
                  <SectionHeader
                    index="/ Overview"
                    eyebrow="Mission Profile"
                    title={`Inside ${rocket.name}`}
                  />
                </div>
                <Reveal delay={0.1} className="text-lg leading-relaxed text-platinum/80">
                  <p>{rocket.longSummary}</p>
                </Reveal>
              </div>
            </section>
          )}

          {/* C. CONOPS */}
          {rocket.conopsImage && (
            <ConopsSection
              image={rocket.conopsImage}
              caption={rocket.conopsCaption}
              rocketName={rocket.name}
            />
          )}

          {/* D. Vehicle Overview — internal-components explorer (MASA-style) + specs */}
          <VehicleOverviewMasa rocket={rocket} />

          {/* E. Key Subsystems */}
          {rocket.subsystemHighlights && rocket.subsystemHighlights.length > 0 && (
            <SubsystemHighlights subsystems={rocket.subsystemHighlights} />
          )}

          {/* F. Gallery */}
          <section className="section-y border-t border-white/10">
            <div className="container-page">
              <SectionHeader
                index="/ Gallery"
                eyebrow={rocket.heroImage ? "Mission Photos" : "Coming Soon"}
                title={`${rocket.name} in Alabama`}
                description="Launch footage, manufacturing, integration, and the team behind the mission."
              />
              {rocket.video && (
                <div className="mt-12">
                  <LaunchVideo
                    src={rocket.video}
                    poster={rocket.videoPoster ?? rocket.heroImage}
                    rocketName={rocket.name}
                  />
                </div>
              )}
              <div className="mt-12">
                {galleryItems.length > 0 ? (
                  <SharedElementGallery images={galleryItems} />
                ) : (
                  <Reveal className="relative h-72 overflow-hidden">
                    <PlaceholderImage label="Photo coming soon" />
                  </Reveal>
                )}
              </div>
            </div>
          </section>
        </>
      )}
      </div>

      <CinematicCTA
        media={{ image: rocket.heroImage, placeholderLabel: "Closing footage" }}
        eyebrow="Be Part of the Mission"
        title="Powered by people who believe in the mission"
        description="Explore the rest of the fleet, support the team, or join the next launch campaign."
        buttons={[
          { label: "All Rockets", href: "/rockets", variant: "primary" },
          { label: "Sponsor Us", href: "/sponsors", variant: "secondary" },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
