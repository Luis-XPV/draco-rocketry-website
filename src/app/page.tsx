import type { Metadata } from "next";
import { HomeExperience } from "@/components/home/v2/HomeExperience";

export const metadata: Metadata = {
  description:
    "DRACO Rocketry — Puerto Rico's high-power rocketry team. A scroll-driven mission experience: design, analysis, integration, launch, recovery, and the people behind Koeia.",
  alternates: { canonical: "/" },
};

/**
 * Home — scene-by-scene scroll experience with Koeia fixed at the center
 * throughout. The full sequence lives in <HomeExperience/>; this stays a thin
 * server component so metadata + SSR are preserved.
 */
export default function HomePage() {
  return <HomeExperience />;
}
