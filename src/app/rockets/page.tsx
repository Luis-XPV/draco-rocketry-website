import type { Metadata } from "next";
import { rockets, getRocketBySlug } from "@/data/rockets";
import { pageMedia } from "@/data/media";
import { PageHero } from "@/components/sections/PageHero";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { RocketTimeline } from "@/components/rockets/RocketTimeline";

export const metadata: Metadata = {
  title: "Rockets",
  description:
    "DRACO's mission history — six high-power rockets designed, built, and launched for NASA's University Student Launch Initiative. Explore each vehicle's full mission profile.",
};

export default function RocketsPage() {
  const koeiaHero = getRocketBySlug("koeia")?.heroImage;
  const koeiaCount = rockets.length;

  return (
    <>
      <PageHero
        media={pageMedia.rockets}
        index={`/ ${String(koeiaCount).padStart(2, "0")} Vehicles`}
        eyebrow="Mission Archive"
        title="Our Rockets"
        description="Every DRACO rocket is a complete engineering cycle — design, analysis, manufacturing, integration, launch, recovery, and the lessons that shape the next vehicle. Follow the fleet from newest to oldest."
      />

      {/* Vertical mission timeline — newest first */}
      <section className="section-y">
        <div className="container-page">
          <RocketTimeline rockets={rockets} />
        </div>
      </section>

      <CinematicCTA
        media={{ image: koeiaHero, placeholderLabel: "Closing footage" }}
        eyebrow="Be Part of the Mission"
        title="Help build the next vehicle"
        description="DRACO's next rocket is already on the drawing board. Back the team or join the engineers behind every launch."
        buttons={[
          { label: "Sponsor Us", href: "/sponsors", variant: "primary" },
          { label: "Join the Team", href: "/join-us", variant: "secondary" },
        ]}
      />
    </>
  );
}
