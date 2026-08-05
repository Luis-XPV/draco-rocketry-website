import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { MediaSection } from "@/components/media/MediaSection";
import { divisionGroups, divisions, type Division } from "@/data/divisions";
import { pageMedia } from "@/data/media";
import { cn } from "@/lib/utils";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";

export const metadata: Metadata = {
  title: "Divisions",
  description:
    "DRACO's nine divisions span the full lifecycle of a rocket — from structural design and flight analysis to business, safety, outreach, and communications.",
};

// Preserve numbering continuity across both groups.
const indexOf = (slug: string) => divisions.findIndex((d) => d.slug === slug) + 1;

function DivisionFeature({ division, isLast }: { division: Division; isLast: boolean }) {
  const num = indexOf(division.slug);
  const photo = division.indexPhoto;

  return (
    <MediaSection
      media={
        photo
          ? {
              image: photo.src,
              width: photo.width,
              height: photo.height,
              alt: `${division.name} — DRACO Rocketry Team`,
              placeholderLabel: `${division.name} footage`,
            }
          : {
              video: division.video,
              image: division.image ?? division.fallbackImage,
              placeholderLabel: `${division.name} footage`,
            }
      }
      index={`/ ${String(num).padStart(2, "0")}`}
      title={division.name}
      body={division.whatWeDo}
      ctas={[{ label: "Learn More", href: `/divisions/${division.slug}`, variant: "primary" }]}
      mediaSide={num % 2 === 1 ? "right" : "left"}
      mediaFit={photo ? "natural" : "cover"}
      className={cn("border-t border-white/10 py-14 sm:py-20", isLast && "border-b")}
    />
  );
}

export default function DivisionsPage() {
  return (
    <>
      <PageHero
        media={pageMedia.divisions}
        index="/ 9 Divisions"
        eyebrow="Specialized Teams. Integrated Mission."
        title="Divisions"
        description="Technical divisions design, analyze, and build the rocket; our operations, outreach, and support divisions secure the resources, keep the team safe, and tell the story that carries the mission forward."
        bottomFade
        scrollCover
      />

      {/* Technical divisions */}
      <section className={cn("section-y pb-0 pt-20", heroScrollCoverContentClassName)}>
        <div className="container-page">
          <SectionHeader
            index="/ 01–05"
            eyebrow="Technical Divisions"
            title="Designing, analyzing, and building the rocket"
            description="Launch Vehicle, Flight Performance, Payload, Recovery, and Airbrakes & Apogee Control carry the rocket from structural design through simulation, mission electronics, and safe recovery — the five divisions responsible for the vehicle that leaves the rail."
          />
        </div>
      </section>
      {divisionGroups.technical.map((d, i) => (
        <DivisionFeature
          key={d.slug}
          division={d}
          isLast={i === divisionGroups.technical.length - 1}
        />
      ))}

      {/* Communications divisions */}
      <section className="section-y border-t border-white/10 pb-0 pt-20">
        <div className="container-page">
          <SectionHeader
            index="/ 06–09"
            eyebrow="Operations, Outreach & Support Divisions"
            title="Powering, protecting, and sharing the mission"
            description="Business, Safety, Outreach, and Social Media keep the mission funded, safe, and known — securing sponsor support, managing risk and launch readiness, and telling DRACO's story to students, sponsors, and the public."
          />
        </div>
      </section>
      {divisionGroups.communications.map((d) => (
        // No bottom divider on the last row — it butts straight into the CTA band.
        <DivisionFeature key={d.slug} division={d} isLast={false} />
      ))}

      <CinematicCTA
        media={{
          image: "/images/CTA_sections/draco_constellation.jpg",
          alt: "The Draco constellation against a night sky",
        }}
        eyebrow="Find Your Division"
        title="Find where you fit on the team"
        buttons={[
          { label: "View the Team", href: "/team", variant: "primary" },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
