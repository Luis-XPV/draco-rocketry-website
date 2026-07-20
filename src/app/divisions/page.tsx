import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { DivisionRow } from "@/components/cards/DivisionCard";
import { Reveal } from "@/components/Reveal";
import { divisionGroups, divisions } from "@/data/divisions";
import { pageMedia } from "@/data/media";

export const metadata: Metadata = {
  title: "Divisions",
  description:
    "DRACO's nine divisions span the full lifecycle of a rocket — from structural design and flight analysis to business, safety, outreach, and communications.",
};

export default function DivisionsPage() {
  // Preserve numbering continuity across both groups.
  const indexOf = (slug: string) => divisions.findIndex((d) => d.slug === slug) + 1;

  return (
    <>
      <PageHero
        media={pageMedia.divisions}
        index="/ 9 Divisions"
        eyebrow="Specialized Teams. Integrated Mission."
        title="Divisions"
        description="Technical divisions design, analyze, and build the rocket; our operations, outreach, and support divisions secure the resources, keep the team safe, and tell the story that carries the mission forward."
      />

      {/* Technical divisions */}
      <section className="section-y pt-20">
        <div className="container-page">
          <SectionHeader
            index="/ 01–05"
            eyebrow="Technical Divisions"
            title="Designing, analyzing, and building the rocket"
          />
          <div className="mt-12 border-b border-white/10">
            {divisionGroups.technical.map((d, i) => (
              <Reveal key={d.slug} delay={Math.min(i * 0.04, 0.2)}>
                <DivisionRow division={d} index={indexOf(d.slug)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Communications divisions */}
      <section className="section-y border-t border-white/10 pt-20">
        <div className="container-page">
          <SectionHeader
            index="/ 06–09"
            eyebrow="Operations, Outreach & Support Divisions"
            title="Powering, protecting, and sharing the mission"
          />
          <div className="mt-12 border-b border-white/10">
            {divisionGroups.communications.map((d) => (
              <Reveal key={d.slug}>
                <DivisionRow division={d} index={indexOf(d.slug)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CinematicCTA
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
