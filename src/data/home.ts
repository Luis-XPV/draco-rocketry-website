/**
 * HOME PAGE — SCENE-BY-SCENE SCROLL EXPERIENCE
 * ───────────────────────────────────────────────────────────────────────────
 * Centralized, editable content + asset map for the scroll-driven home page
 * (<HomeExperience/> → HeroScene → CentralStage Scenes 1–6 → FinalCTAScene).
 *
 * To re-word any scene, edit the strings here — components read from this file.
 */

export const heroCopy = {
  eyebrow: "Puerto Rico · High-Power Rocketry",
  title: ["Engineering Puerto Rico's", "Future in Aerospace"],
  subtitle:
    "We are Puerto Rico's high-power rocketry team, designing, analyzing, integrating, and flying real aerospace systems.",
  footnote: "NASA Student Launch · Est. 2018 · UPRM · Vehicle: Koeia",
} as const;

/**
 * Assets for the scroll experience where Koeia stays vertical + centered
 * across Scenes 1–6.
 */
export const homeV2Assets = {
  shadow: "/images/home/scene2/shadow.png",
  wireframe: "/images/home/scene2/wireframe-interior.png",
  constellation: "/images/home/scene1/constellation.png",
  /** Pre-composed Scene 4 wireframe — single 1560×3120 (1:2) image that
   *  already includes the rocket wireframe plus all 9 division leader labels
   *  in their final positions, so it just needs to be centered in wire-wrap. */
  divisionsWireframe: "/images/home/scene4/wireframe-rocket.png",
  teamPhoto: "/images/home/scene7/team-cta.jpg",
  /** 25 transparent rotation frames, 0°→360° (already web-optimized). */
  rotationFrames: Array.from(
    { length: 25 },
    (_, i) => `/images/home/scene3/frame-${String(i).padStart(2, "0")}.png`,
  ),
  /** frame-00 = 0° front render, used for the static "full render" moments. */
  render: "/images/home/scene3/frame-00.png",
} as const;

export const teamMetrics = [
  { value: 70, suffix: "+", label: "Team Members" },
  { value: 9, suffix: "", label: "Divisions" },
  { value: 6, suffix: "", label: "Rockets Developed" },
  { value: 1, suffix: "", label: "Mission" },
] as const;

export const sponsorLogos = [
  { name: "L3Harris", src: "/images/home/sponsors/L3Harris_Technologies_logo.png" },
  { name: "Lockheed Martin", src: "/images/home/sponsors/Lockheed_Martin_logo.png" },
  { name: "Blue Origin", src: "/images/home/sponsors/Blue_Origin_new_logo.svg.png" },
  { name: "Honeywell", src: "/images/home/sponsors/Honeywell_logo.svg.png" },
  { name: "Boeing", src: "/images/home/sponsors/boeing-logo-png-transparent.png" },
  { name: "PR Science, Technology & Research Trust", src: "/images/home/sponsors/Puerto_Rico_Science_technology_research_trust_logo.webp" },
] as const;

/** Scene 5.1 column ordering — left flank at 1/4 page width, right at 3/4. */
export const sponsorLogoColumns = {
  left: [
    sponsorLogos[0], // L3Harris
    sponsorLogos[1], // Lockheed Martin
    sponsorLogos[4], // Boeing
  ],
  right: [
    sponsorLogos[2], // Blue Origin
    sponsorLogos[3], // Honeywell
    sponsorLogos[5], // PR Science, Technology & Research Trust
  ],
} as const;

export const homeV2Copy = {
  hero: { title: "DRACO ROCKETRY TEAM" },
  about: {
    eyebrow: "Puerto Rico · High-Power Rocketry",
    title: "Engineering Puerto Rico's Future in Aerospace",
    body: "DRACO is UPRM's high-power rocketry team, where students design, analyze, manufacture, test, and launch real aerospace systems for NASA Student Launch.",
    button: { label: "About Us", href: "/about" },
  },
  team: { eyebrow: "The Team", title: "One integrated team." },
  rockets: {
    label: "Our Rockets",
    title: "A History of DRACO Flight Vehicles",
    body: "Each rocket reflects a new stage in the team's growth, engineering, and mission capability.",
    button: { label: "Rockets", href: "/rockets" },
  },
  divisions: {
    eyebrow: "System Architecture",
    title: "Nine divisions. One vehicle.",
    body: "Each division owns a critical part of the mission, from vehicle design and flight prediction to safety, outreach, and sponsor operations.",
    buttons: [
      { label: "Divisions", href: "/divisions" },
      { label: "Leadership Team", href: "/team" },
    ],
  },
  sponsorsIntro: {
    title: "Powered by industry and community support",
    body: "Sponsors help Puerto Rican students design, build, and launch real aerospace systems.",
    button: { label: "Sponsor Us", href: "/sponsors" },
  },
  followUs: { title: "Follow Us" },
  finalCta: {
    eyebrow: "Be Part of the Mission",
    title: "Help power the next mission.",
    body: "Support the team building Puerto Rico's future in aerospace — or join the next generation of DRACO engineers.",
  },
} as const;
