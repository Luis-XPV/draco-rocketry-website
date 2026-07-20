import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { MediaSection } from "@/components/media/MediaSection";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { OrganizationalDiagram } from "@/components/OrganizationalDiagram";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { achievements } from "@/data/metrics";
import { pageMedia } from "@/data/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "DRACO is Puerto Rico's first and only high-power rocketry team — developing future engineers and representing the island in NASA's University Student Launch Initiative.",
};

const pillars = [
  {
    num: "01",
    title: "Mission",
    body: "Develop future leaders across STEM fields and immerse students in Puerto Rico's growing aerospace industry — building the technical, communication, and teamwork skills needed to excel.",
  },
  {
    num: "02",
    title: "Vision",
    body: "Become one of the top competitors in NASA's University Student Launch Initiative and inspire a meaningful number of people to pursue careers in the aerospace industry.",
  },
  {
    num: "03",
    title: "Philosophy",
    body: "Learn by building. Real engineering happens through hands-on design, manufacturing, analysis, testing, and launch — supported by a culture of transparency and accountability.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        media={pageMedia.about}
        index="/ Est. 2018"
        eyebrow="About DRACO"
        title="A student-led aerospace team, built in Puerto Rico"
        description="DRACO is not just a student organization. We are a student-led aerospace engineering team developing real rockets, real systems, and real engineering talent."
      />

      {/* Our Story — editorial split */}
      <section className="section-y pt-20">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            index="/ Origin"
            eyebrow="Our Story"
            title="From a student project to Puerto Rico's rocketry team"
          />
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-platinum/75 lg:pt-1">
            <p>
              Founded in 2018, DRACO grew out of the Alpha Astrum student
              organization at the University of Puerto Rico at Mayagüez. What began
              as an ambitious idea became the first Puerto Rican team to represent
              the island and the university on an international stage.
            </p>
            <p>
              Today, DRACO is a non-profit, student-led team of more than 70 members
              across nine divisions. Each year we design, manufacture, and launch
              high-power, solid-propulsion rockets and a competition payload for
              NASA&apos;s University Student Launch Initiative — culminating on launch
              day in Huntsville, Alabama.
            </p>
            <p>
              Along the way the team has earned a Rookie Award, top project-review
              honors, social-media recognition, and consistent top-20 finishes
              against the strongest university programs in the country.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision / Philosophy — hairline columns, not cards */}
      <section className="border-y border-white/10 bg-white/10">
        <div className="container-page grid gap-px bg-white/10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="bg-ink-950 px-2 py-12 sm:px-6">
              <span className="font-mono text-sm text-brand-300/80">{p.num}</span>
              <h3 className="mt-5 display-xl text-2xl text-white">{p.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-steel">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why DRACO exists — cinematic media split */}
      <MediaSection
        media={pageMedia.about}
        index="/ Purpose"
        eyebrow="Why DRACO Exists"
        title="Building engineers, not just rockets."
        body="The rocket is the goal — but the real product is a generation of engineers ready to lead in aerospace. Every launch is a training ground for the people who will shape Puerto Rico's place in the industry."
        bullets={[
          "Hands-on engineering on real flight hardware",
          "A fully student-led program across nine divisions",
          "Representing Puerto Rico on an international stage",
        ]}
        mediaSide="left"
      />

      {/* Org diagram */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader
            index="/ Structure"
            eyebrow="Leadership & Systems Integration"
            title="How DRACO is organized"
            description="DRACO operates through an integrated leadership and division structure. Executive leadership coordinates mission direction, systems engineers align technical work across the vehicle, and each division owns a critical part of the team's engineering, operations, outreach, and support mission."
          />
          <div className="mt-14">
            <OrganizationalDiagram />
          </div>
        </div>
      </section>

      {/* Achievements — timeline rows */}
      <section className="section-y border-t border-white/10">
        <div className="container-page">
          <SectionHeader index="/ Record" eyebrow="Track Record" title="Recognized on a national stage" />
          <RevealGroup className="mt-12 border-b border-white/10">
            {achievements.map((a) => (
              <RevealItem key={`${a.year}-${a.title}`}>
                <div className="group grid grid-cols-[auto_1fr] items-baseline gap-5 border-t border-white/10 py-7 transition-colors hover:bg-white/[0.02] sm:grid-cols-[6rem_1fr] sm:gap-10">
                  <span className="font-mono text-sm text-brand-300/80">{a.year}</span>
                  <div>
                    <h3 className="display-xl text-lg text-white sm:text-xl">{a.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-steel">
                      {a.description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CinematicCTA
        eyebrow="Explore"
        title="From ambition to flight"
        description="See how the team turns engineering ambition into real, launch-ready rockets."
        buttons={[
          { label: "Explore Divisions", href: "/divisions", variant: "primary" },
          { label: "Meet the Team", href: "/team", variant: "secondary" },
        ]}
      />
    </>
  );
}
