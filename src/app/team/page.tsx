import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CinematicCTA } from "@/components/media/CinematicCTA";
import { TeamTabs } from "@/components/TeamTabs";
import { pageMedia } from "@/data/media";
import { heroScrollCoverContentClassName } from "@/lib/heroScrollCover";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the students behind DRACO — executive leadership, systems engineers, and the leads and members of all nine divisions.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        media={pageMedia.team}
        index="/ 70+ Members"
        eyebrow="The Team"
        title="The people who make DRACO fly"
        description="More than 70 students across nine divisions design, build, test, and launch real aerospace systems. Browse by leadership or by division."
        bottomFade
        scrollCover
      />

      <section className={cn("section-y pt-4", heroScrollCoverContentClassName)}>
        <div className="container-page">
          <TeamTabs />
        </div>
      </section>

      <CinematicCTA
        media={{
          image: "/images/CTA_sections/ISS_earth.en.jpg",
          alt: "Earth seen from the International Space Station",
        }}
        eyebrow="Open Recruitment"
        title="There's a seat for you on this team"
        description="No experience required — what matters most is commitment and curiosity."
        buttons={[
          { label: "Join the Team", href: "/join-us", variant: "primary" },
          { label: "Explore Divisions", href: "/divisions", variant: "secondary" },
        ]}
      />
    </>
  );
}
