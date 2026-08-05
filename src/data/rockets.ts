/**
 * ROCKET MISSION DATA
 * ───────────────────────────────────────────────────────────────────────────
 * Each rocket powers both the /rockets overview and its own /rockets/<slug> page.
 * Optional fields are hidden gracefully (or show a "Data pending" placeholder)
 * when left undefined. Do NOT invent technical values — leave them undefined.
 *
 * MEDIA CONVENTIONS:
 *   /public/images/rockets/<slug>/
 *     hero.jpg          → page hero background (Hero_photo_*)
 *     side.png          → side CAD render (overview card + hero accent)
 *     conops.png        → CONOPS (concept of operations) diagram
 *     internal.png      → internal/cutaway render for component explorer
 *     alt-render.png    → alternate external render
 *     gallery/*         → competition + team photos
 *     subsystems/*      → CAD, FEA, manufacturing photos for the engineering grid
 *   /public/videos/rockets/<slug>.mp4  → launch video (gallery hero), H.264,
 *     compressed with ffmpeg (see docs/MEDIA-GUIDE.md). Raw .mov masters are
 *     archived outside the repo in "Information Draco/".
 */

export type RocketStatus = "Flown" | "Competed" | "In Development" | "Archive";

export interface RocketImage {
  src: string;
  alt: string;
  /** Optional stable id — derived from slug + index at render time when absent. */
  id?: string;
  /** Optional short caption shown on hover and in the lightbox. */
  caption?: string;
}

export interface ComponentHotspot {
  /** Display label e.g. "Nose Cone" */
  label: string;
  /** Numbered callout (1-N) */
  index: number;
  /** Coordinates as percentages of the internal image (0-100) */
  x: number;
  y: number;
  /** Short public-facing description */
  description: string;
  /** Optional 1-3 small bullet details */
  details?: string[];
}

export interface SubsystemHighlight {
  name: string;
  /** Short blurb (2-4 sentences). */
  description: string;
  image?: string;
  imageAlt?: string;
  bullets?: string[];
  /** "large" gives the image a wider grid column (60/40 instead of 50/50 —
   *  ~20% bigger at a fixed aspect ratio) for a subsystem whose figure needs
   *  more presence than the default split. Omit for the standard size. */
  imageSize?: "default" | "large";
}

export interface Rocket {
  name: string;
  slug: string;
  year: string;
  status: RocketStatus;
  /** Short summary for the overview cards + home preview. */
  summary: string;
  /** Longer mission narrative for the detail page hero/intro. */
  longSummary?: string;
  /** Marks placeholder pages — pages with very limited information. */
  isPlaceholder?: boolean;

  // Specifications (leave undefined when unknown -> shows "Data pending")
  targetApogee?: string;
  achievedApogee?: string;
  dimensions?: string;
  /** Optional explicit length (e.g. "10.25 ft") — falls back to extracting from dimensions. */
  length?: string;
  /** Optional explicit diameter (e.g. "6 in") — falls back to extracting from dimensions. */
  diameter?: string;
  weight?: string;
  motor?: string;
  /** Airframe material (e.g. "Composite", "G12 Fiberglass"). Falls back to first material. */
  airframe?: string;
  competitionLocation?: string;
  /** Final competition placement (e.g. "#11 of 52") — shown in the hero. */
  competitionResult?: string;

  // Public-facing detail arrays
  materials?: string[];
  designFeatures?: string[];
  payload?: string;
  recovery?: string;
  achievements?: string[];
  curiosities?: string[];
  technicalHighlights?: string[];

  // Media
  heroImage?: string;
  /** Foreground rocket render shown on the MASA-style full-screen hero. */
  heroRender?: string;
  cadRenderSide?: string;
  cadRenderAlt?: string;
  internalRender?: string;
  conopsImage?: string;
  conopsCaption?: string;
  galleryImages?: RocketImage[];
  video?: string;
  videoPoster?: string;

  // Interactive content
  componentHotspots?: ComponentHotspot[];
  subsystemHighlights?: SubsystemHighlight[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Rockets — ordered newest first.
// ─────────────────────────────────────────────────────────────────────────────

export const rockets: Rocket[] = [
  // ── KOEIA · 2025–2026 ──────────────────────────────────────────────────────
  {
    name: "Koeia",
    slug: "koeia",
    year: "2025 – 2026",
    status: "Flown",
    summary:
      "DRACO's most advanced vehicle to date — the team's first with an integrated active-drag (airbrakes) system, flown at the 2026 NASA Student Launch on an AeroTech L2200G.",
    longSummary:
      "Koeia is DRACO's most advanced vehicle yet, and the team's first to integrate an active-drag (airbrakes) system designed to fine-tune apogee in flight. Flown at the 2026 NASA Student Launch in Huntsville, Alabama on an AeroTech L2200G, it completed a successful flight with two clean separation events and was recovered safely and reusably. Finished in DRACO's signature violet, it also carried Monty Mole — an autonomous soil-collection and analysis rover.",
    targetApogee: "4,400 ft",
    achievedApogee: "4,020 ft",
    dimensions: "≈123 in (10.25 ft) long · 6 in diameter",
    length: "10.25 ft",
    diameter: "6 in",
    weight: "58.7 lb",
    motor: "AeroTech L2200G",
    airframe: "Composite",
    competitionLocation: "Huntsville, Alabama · NASA Student Launch",
    competitionResult: "#11",
    materials: [
      "Composite airframe in DRACO's signature violet",
      "Integrated active-drag (airbrakes) module",
      "Dedicated avionics and payload bays",
    ],
    payload:
      "Monty Mole — a mechanically driven autonomous rover designed to deploy after landing, drive clear of the vehicle, excavate soil, and measure soil conductivity for planetary-surface exploration. In testing its conductivity sensing hit ~2% accuracy.",
    recovery:
      "Dual-deployment: drogue one second after apogee and a 144 in Fruity Chutes Iris Ultralight main, with redundant Missile Works RRC3+ and Blue Raven altimeters and GPS tracking.",
    designFeatures: [
      "First DRACO vehicle with an integrated active-drag (airbrakes) system",
      "Dual-deployment recovery with redundant altimeters and GPS",
      "Autonomous soil-analysis rover payload (Monty Mole)",
    ],
    achievements: [
      "Successful competition flight at the 2026 NASA Student Launch in Huntsville, Alabama",
      "DRACO's first vehicle to integrate an active-drag (airbrakes) system",
      "Two clean separation events and a safe, reusable recovery",
      "Monty Mole payload validated its sensing, deployment, and mobility subsystems in testing",
    ],
    curiosities: [
      "Finished in DRACO's signature violet — instantly recognizable on the launch rail.",
      "Monty Mole was built to dig and analyze soil, echoing real planetary-exploration missions.",
      "Carried the Puerto Rico flag to the 2026 competition in Alabama.",
    ],
    technicalHighlights: [
      "Integrated active-drag (airbrakes) system",
      "Redundant altimeters with GPS tracking",
      "Autonomous soil-collection rover payload",
    ],
    heroImage: "/images/rockets/koeia/hero.jpg",
    heroRender: "/images/rockets/koeia/hero-render.png",
    cadRenderSide: "/images/rockets/koeia/side.png",
    cadRenderAlt: "/images/rockets/koeia/alt-render.png",
    internalRender: "/images/rockets/koeia/internal.png",
    conopsImage: "/images/rockets/koeia/conops.png",
    conopsCaption:
      "Concept of Operations — ascent, drogue and main deployment, and Monty Mole post-landing sequence.",
    video: "/videos/rockets/koeia.mp4",
    videoPoster: "/images/rockets/koeia/hero.jpg",
    galleryImages: [
      { src: "/images/rockets/koeia/gallery/team-at-airport.jpg", alt: "DRACO team at the airport on the way to the 2026 NASA Student Launch" },
      { src: "/images/rockets/koeia/gallery/working-on-the-rocket.jpg", alt: "DRACO members working on Koeia during pre-launch preparation" },
      { src: "/images/rockets/koeia/gallery/assembling-motor-mount.jpg", alt: "Assembling Koeia's motor mount into the airframe" },
      { src: "/images/rockets/koeia/gallery/checklist-assembly.jpg", alt: "Running the build checklist while assembling Koeia" },
      { src: "/images/rockets/koeia/gallery/rocket-components-on-table.jpg", alt: "Koeia's components laid out on the prep table before assembly" },
      { src: "/images/rockets/koeia/gallery/carrying-rocket.jpg", alt: "DRACO team carrying Koeia at the launch site" },
      { src: "/images/rockets/koeia/gallery/going-to-launchpad.jpg", alt: "DRACO team carrying Koeia to the launch pad" },
      { src: "/images/rockets/koeia/gallery/lifting-rocket-onto-launchpad.jpg", alt: "Lifting Koeia onto the launch rail" },
      { src: "/images/rockets/koeia/gallery/koeia-on-launchpad.jpg", alt: "Koeia standing on the launch rail at the 2026 NASA Student Launch in Alabama" },
      { src: "/images/rockets/koeia/gallery/looking-at-rocket-on-launchpad.jpg", alt: "DRACO members looking up at Koeia on the launch rail" },
      { src: "/images/rockets/koeia/gallery/nar-inspection.jpg", alt: "Koeia undergoing NAR safety inspection before launch" },
      { src: "/images/rockets/koeia/gallery/group-photo-with-rocket-launchpad.jpg", alt: "Group photo with Koeia at the launch pad" },
      { src: "/images/rockets/koeia/gallery/group-photo-with-rocket.jpg", alt: "Group photo with Koeia after a successful launch" },
      { src: "/images/rockets/koeia/gallery/nasa-stage.jpg", alt: "DRACO representing Puerto Rico on stage at the 2026 NASA Student Launch" },
      { src: "/images/rockets/koeia/gallery/team-before-launch.jpg", alt: "DRACO team together before Koeia's launch" },
    ],
    // Hotspot y < 50 places the (+) marker ABOVE the airframe, y > 50 places it
    // BELOW — kept off the body so the cutaway stays fully visible.
    componentHotspots: [
      {
        index: 1,
        label: "Nose Cone (Von Kármán)",
        x: 7,
        y: 30,
        description:
          "Von Kármán-profile fiberglass nose cone, minimizing drag at transonic speeds and housing the tracker bay.",
      },
      {
        index: 2,
        label: "Payload Bay",
        x: 24,
        y: 80,
        description:
          "Houses the Monty Mole rover and its retention system, designed to survive launch loads and deploy after landing.",
      },
      {
        index: 3,
        label: "Main Parachute",
        x: 40,
        y: 22,
        description:
          "144 in Fruity Chutes Iris Ultralight main — deployed via CO₂ at ~668 ft AGL for a controlled landing.",
        details: ["144 in canopy", "Fruity Chutes Iris Ultralight", "Deployed at ~668 ft AGL"],
      },
      {
        index: 4,
        label: "Avionics Bay",
        x: 54,
        y: 80,
        description:
          "Redundant Missile Works RRC3+ (official scoring) and Blue Raven altimeters with GPS tracking. Drives the ejection charges and logs full flight telemetry.",
      },
      {
        index: 5,
        label: "Drogue Parachute",
        x: 65,
        y: 22,
        description:
          "Drogue stage one second after apogee — slows descent under control before main deployment.",
      },
      {
        index: 6,
        label: "Airbrakes",
        x: 76,
        y: 80,
        description:
          "DRACO's first active-drag system — four deployable fins increase drag mid-flight to fine-tune apogee toward the 4,400 ft target.",
        details: ["4 deployable drag fins", "Closed-loop apogee control", "Integrated into the AFT airframe"],
      },
      {
        index: 7,
        label: "Fins (Clipped Delta)",
        x: 90,
        y: 22,
        description:
          "Composite clipped-delta fins, sized for static stability across the burn profile of the L2200G motor.",
      },
      {
        index: 8,
        label: "Motor Mount + Boat Tail",
        x: 96,
        y: 80,
        description:
          "Aluminum motor mount transferring thrust into the AFT airframe, terminating in a 3D-printed conical boat tail for reduced base drag.",
      },
    ],
    subsystemHighlights: [
      {
        name: "Active-Drag Airbrakes",
        description:
          "Koeia carries DRACO's first airbrakes system — four deployable drag fins driven by an onboard control loop that fine-tunes the rocket's apogee in flight.",
        image: "/images/rockets/koeia/subsystems/airbrakes-assembly-cad.webp",
        imageAlt: "CAD assembly of Koeia's airbrakes module, showing the four deployable drag fins, actuation linkage, control board, and top eyebolt.",
        imageSize: "large",
        bullets: [
          "Four deployable drag fins",
          "Closed-loop apogee control",
          "Integrated into the AFT airframe",
        ],
      },
      {
        name: "Monty Mole Payload",
        description:
          "An autonomous soil-collection rover — power distribution, embedded electronics, conductivity sensing, autonomous mobility, and a wireless control interface all packaged into the payload bay.",
        image: "/images/rockets/koeia/subsystems/payload-cad.png",
        imageAlt: "CAD assembly of the Monty Mole rover payload for Koeia.",
        imageSize: "large",
        bullets: [
          "Soil conductivity sensing (~2% measurement accuracy in testing)",
          "Autonomous wheel actuation with onboard IMU",
          "Centralized battery + voltage-stepping power architecture",
        ],
      },
      {
        name: "Avionics Bay (Recovery)",
        description:
          "Houses the redundant Missile Works RRC3+ (official scoring) and Blue Raven backup altimeters with GPS tracking. Drives the dual-deployment ejection sequence and logs full flight telemetry.",
        image: "/images/rockets/koeia/subsystems/preliminary-full-scale-assembly.webp",
        imageAlt: "CAD section view of Koeia's preliminary full-scale assembly, showing the avionics bay electronics board and surrounding bulkheads and tubes along the airframe.",
        bullets: [
          "Redundant RRC3+ and Blue Raven altimeters",
          "CO₂ ejection charges + GPS tracking",
          "FEA-validated bulkheads",
        ],
      },
    ],
  },

  // ── FOREST WYVERN · 2024–2025 ──────────────────────────────────────────────
  {
    name: "Forest Wyvern",
    slug: "forest-wyvern",
    year: "2024 – 2025",
    status: "Flown",
    summary:
      "DRACO's 2024–2025 vehicle, flown at the NASA Student Launch in Huntsville on an AeroTech L1940X — reaching 4,717 ft, within 8 ft of its own prediction, with a three-stage recovery and a STEMnaut crew-simulation payload.",
    longSummary:
      "Forest Wyvern flew at the 2025 NASA Student Launch in Huntsville, Alabama, and turned in DRACO's most accurate flight to date — a measured 4,717 ft against a 4,725 ft prediction, just 8 feet apart. The vehicle used an advanced three-separation recovery architecture with a dedicated payload parachute, and carried a crew-simulation 'STEMnaut' payload that recorded onboard flight data through descent and landing. It was the first year DRACO's payload flew with the vehicle at competition.",
    targetApogee: "5,410 ft",
    achievedApogee: "4,717 ft",
    dimensions: "126.25 in (10.5 ft) long · 6.15 in diameter",
    weight: "47.8 lb (wet)",
    motor: "AeroTech L1940X",
    competitionLocation: "Huntsville, Alabama · NASA Student Launch",
    competitionResult: "#26",
    materials: [
      "Fiberglass + lighter composite airframe trials (BlueTube)",
      "3D-printed centering rings",
      "Three-separation recovery architecture",
    ],
    payload:
      "A crew-simulation 'STEMnaut' payload with its own parachute and onboard sensors — recording apogee, peak velocity, landing velocity, and landing-site conditions through the flight.",
    recovery:
      "Three-stage recovery: a 28 in drogue at apogee, a 96 in main, and a dedicated 48 in payload parachute, with redundant Missile Works RRC3+ and Blue Raven altimeters, 25 g CO₂ separation, and GPS tracking.",
    designFeatures: [
      "Three-separation recovery with a dedicated payload parachute",
      "Redundant altimeters with GPS tracking",
      "Crew-simulation 'STEMnaut' payload with onboard data logging",
    ],
    achievements: [
      "Successful full-scale flight at the 2025 NASA Student Launch in Huntsville, Alabama",
      "Measured 4,717 ft — within 8 ft of the team's 4,725 ft prediction",
      "Safely recovered in good structural condition, with all sections under the NASA kinetic-energy limit — the competition's cap on how hard each part may hit the ground",
      "First year DRACO's payload flew with the vehicle at competition",
    ],
    curiosities: [
      "Its measured altitude landed within 8 feet of the prediction — a standout result in simulation accuracy.",
      "The team experimented with lighter, lower-cost materials such as BlueTube and 3D-printed centering rings.",
      "Used three separation events instead of the traditional two, placing the drogue in the aft airframe.",
    ],
    technicalHighlights: [
      "Three-stage recovery with dedicated payload parachute",
      "Highly accurate flight prediction (within 8 ft)",
      "Crew-simulation payload with onboard flight-data logging",
    ],
    heroImage: "/images/rockets/forest-wyvern/hero.jpg",
    heroRender: "/images/rockets/forest-wyvern/hero-render.png",
    video: "/videos/rockets/forest-wyvern.mp4",
    videoPoster: "/images/rockets/forest-wyvern/hero.jpg",
    cadRenderSide: "/images/rockets/forest-wyvern/side.png",
    cadRenderAlt: "/images/rockets/forest-wyvern/alt-render.png",
    internalRender: "/images/rockets/forest-wyvern/internal.png",
    conopsImage: "/images/rockets/forest-wyvern/conops.png",
    conopsCaption:
      "Concept of Operations — ascent, three-separation recovery, and STEMnaut payload deployment.",
    galleryImages: [
      { src: "/images/rockets/forest-wyvern/gallery/team-at-rocket-fair.jpg", alt: "DRACO team at the rocket fair with Forest Wyvern" },
      { src: "/images/rockets/forest-wyvern/gallery/payload-at-rocket-fair.jpg", alt: "Forest Wyvern's STEMnaut payload on display at the rocket fair" },
      { src: "/images/rockets/forest-wyvern/gallery/assembling-rocket.jpg", alt: "Assembling Forest Wyvern before launch" },
      { src: "/images/rockets/forest-wyvern/gallery/aesthetic-rocket.jpg", alt: "Detail shot of Forest Wyvern before the mission" },
      { src: "/images/rockets/forest-wyvern/gallery/carrying-rocket-to-launchpad.jpg", alt: "DRACO team carrying Forest Wyvern to the launch pad" },
      { src: "/images/rockets/forest-wyvern/gallery/going-to-launchpad.jpg", alt: "DRACO team heading to the launch pad with Forest Wyvern" },
      { src: "/images/rockets/forest-wyvern/gallery/forest-wyvern-on-launchpad.jpg", alt: "Forest Wyvern on the launch rail at the 2025 NASA Student Launch in Alabama" },
      { src: "/images/rockets/forest-wyvern/gallery/going-to-nar-inspection.jpg", alt: "Taking Forest Wyvern to the NAR safety inspection" },
      { src: "/images/rockets/forest-wyvern/gallery/returning-from-launchpad.jpg", alt: "DRACO team returning after setting up Forest Wyvern on the pad" },
      { src: "/images/rockets/forest-wyvern/gallery/happy-after-launch.jpg", alt: "DRACO members celebrating after Forest Wyvern's successful launch" },
      { src: "/images/rockets/forest-wyvern/gallery/happy-after-launch-2.jpg", alt: "DRACO team celebrating a successful Forest Wyvern flight" },
      { src: "/images/rockets/forest-wyvern/gallery/team-photo-with-rocket.jpg", alt: "DRACO team photo with Forest Wyvern" },
      { src: "/images/rockets/forest-wyvern/gallery/group-photo-after-launch.jpg", alt: "Group photo after Forest Wyvern's launch" },
    ],

    // Hotspot y < 50 places the (+) marker ABOVE the airframe, y > 50 places it
    // BELOW — kept off the body so the cutaway stays fully visible.
    componentHotspots: [
      {
        index: 1,
        label: "Nose Cone",
        x: 8,
        y: 30,
        description:
          "Fiberglass nose cone with an integrated tracker bay — separates from the forward airframe to deploy the STEMnaut payload.",
      },
      {
        index: 2,
        label: "STEMnaut Payload + Payload Parachute",
        x: 24,
        y: 80,
        description:
          "Crew-simulation payload with a 48 in dedicated parachute — records onboard apogee, peak velocity, landing velocity, and landing-site temperature.",
        details: ["48 in dedicated payload chute", "Onboard flight data logging"],
      },
      {
        index: 3,
        label: "GPS Tracker",
        x: 37,
        y: 22,
        description:
          "Featherweight GPS tracker — guides post-landing recovery and verifies the official scoring altimeter.",
      },
      {
        index: 4,
        label: "Avionics Bay",
        x: 51,
        y: 80,
        description:
          "Redundant Missile Works RRC3+ (official scoring) and Blue Raven altimeters with 25 g CO₂ ejection charges.",
      },
      {
        index: 5,
        label: "Main Parachute",
        x: 64,
        y: 22,
        description:
          "96 in main parachute — deployed at the lower altitude after the drogue stage for a controlled descent.",
      },
      {
        index: 6,
        label: "Drogue Parachute (Aft)",
        x: 77,
        y: 80,
        description:
          "28 in drogue at apogee, placed in the aft airframe as part of the three-separation architecture.",
      },
      {
        index: 7,
        label: "Fins + Motor Mount",
        x: 92,
        y: 24,
        description:
          "Composite fins and motor mount sized for the L1940X — paired with a conical boat tail to reduce base drag.",
      },
    ],
    subsystemHighlights: [
      {
        name: "STEMnaut Payload",
        description:
          "Crew-simulation payload — a transparent section view of the nose showing the integrated avionics board, batteries, and chassis that recorded flight conditions and landing-site temperature.",
        image: "/images/rockets/forest-wyvern/subsystems/stemnaut-payload-section.jpg",
        imageAlt: "Transparent CAD cutaway of Forest Wyvern's nose section, showing the STEMnaut payload's electronics board, battery, and bulkheads inside the airframe.",
      },
      {
        name: "Three-Stage Recovery",
        description:
          "Forest Wyvern was DRACO's first vehicle to use three separation events — drogue, main, and a dedicated payload parachute — giving each section its own controlled descent.",
        image: "/images/rockets/forest-wyvern/subsystems/three-stage-separation.jpg",
        imageAlt: "Forest Wyvern's three recovery sections descending separately under the drogue, main, and payload parachutes against a clear sky.",
        bullets: [
          "28 in drogue at apogee",
          "96 in main parachute",
          "48 in dedicated payload parachute",
        ],
      },
      {
        name: "3D-Printed Motor Mount",
        description:
          "Forest Wyvern's motor mount was the first at DRACO built with 3D-printed center rings — all printed in ABS. Its success gave the team confidence to take 3D-printed plastic more seriously for structural components across the vehicle, not just brackets and covers.",
        image: "/images/rockets/forest-wyvern/subsystems/motor-mount-3d-printed.jpg",
        imageAlt: "The motor mount tube with white 3D-printed ABS center rings, shown bare and with the fins installed.",
        bullets: [
          "First DRACO motor mount with 3D-printed center rings",
          "Printed entirely in ABS",
          "Opened the door to more structural 3D-printed parts on later vehicles",
        ],
      },
    ],
  },

  // ── STARFIRE · 2023–2024 ──────────────────────────────────────────────────
  {
    name: "Starfire",
    slug: "starfire",
    year: "2023 – 2024",
    status: "Flown",
    summary:
      "DRACO's 2023–2024 vehicle, flown at the NASA Student Launch on an AeroTech L2200 — reaching 5,102 ft, within ~200 ft of target, and built around a lighter all-composite airframe.",
    longSummary:
      "Starfire was DRACO's second competition vehicle and marked a major engineering step: the team moved to a mostly fiberglass, all-composite airframe and flew on a powerful AeroTech L2200 Mojave Green motor. At the 2024 NASA Student Launch in Huntsville, Alabama, the rocket reached an official scoring altitude of 5,102 ft — within roughly 200 feet of its 5,300 ft target — and was recovered safely. The vehicle was designed to carry C.H.I.L.D., a coaxial-helicopter payload built to deploy and autonomously land a set of 'STEMnauts.'",
    targetApogee: "5,300 ft",
    achievedApogee: "5,102 ft",
    dimensions: "135 in (11.25 ft) long · 6.17 in diameter",
    weight: "50.7 lb (wet)",
    motor: "AeroTech L2200 Mojave Green",
    competitionLocation: "Huntsville, Alabama · NASA Student Launch",
    competitionResult: "#17",
    materials: [
      "G12 fiberglass airframes (all-composite structure)",
      "Von Kármán / Haack-series fiberglass nose cone",
      "Fiberglass parallelogram fins",
      "Fiberglass and ABS motor mount",
      "3D-printed ABS conical boattail",
    ],
    payload:
      "C.H.I.L.D. (Controlled Helicopter for Interplanetary Landing Deployment) — an aerial-deployable coaxial helicopter with carbon-fiber rotors and a Raspberry Pi flight computer, designed to deploy in flight and autonomously land a set of 'STEMnauts.'",
    recovery:
      "Dual-deployment: a 15 in drogue at apogee and a 120 in main, with redundant Missile Works RRC3 (official scoring) and Blue Raven altimeters, CO₂ separation, and GPS tracking.",
    designFeatures: [
      "Lighter all-composite fiberglass airframe",
      "Dual-deployment recovery with redundant altimeters",
      "Coaxial-helicopter 'STEMnaut' payload concept",
    ],
    achievements: [
      "Successful competition flight at the 2024 NASA Student Launch in Huntsville, Alabama",
      "Reached 5,102 ft on the official scoring altimeter — within ~200 ft of the 5,300 ft target",
      "Safely recovered with landing energy under the NASA kinetic-energy limit — the competition's cap on landing impact energy",
      "Advanced to a lighter, mostly fiberglass composite airframe",
    ],
    curiosities: [
      "A painted outer surface measurably cut the vehicle's drag — about 15% lower than the unpainted demonstration flight.",
      "Its C.H.I.L.D. payload carried 'STEMnauts' — a playful nod to NASA's crew-simulation tradition.",
    ],
    technicalHighlights: [
      "All-composite fiberglass airframe",
      "AeroTech L2200 Mojave Green propulsion",
      "Dual-deployment recovery with redundant altimeters and GPS tracking",
    ],
    heroImage: "/images/rockets/starfire/hero.jpg",
    heroRender: "/images/rockets/starfire/hero-render.png",
    video: "/videos/rockets/starfire.mp4",
    videoPoster: "/images/rockets/starfire/hero.jpg",
    cadRenderSide: "/images/rockets/starfire/side.png",
    cadRenderAlt: "/images/rockets/starfire/alt-render.png",
    // Internal-components cutaway shown (non-interactive) in Vehicle Overview.
    // TODO: map componentHotspots once positions are confirmed.
    internalRender: "/images/rockets/starfire/internal.png",
    conopsImage: "/images/rockets/starfire/conops.jpg",
    conopsCaption:
      "Concept of Operations — Starfire's dual-deployment recovery and C.H.I.L.D. payload deployment.",
    galleryImages: [
      { src: "/images/rockets/starfire/gallery/rocket-liftoff.jpg", alt: "Starfire lifting off at the 2024 NASA Student Launch" },
      { src: "/images/rockets/starfire/gallery/rocket-liftoff-1.jpg", alt: "Starfire moments after ignition" },
      { src: "/images/rockets/starfire/gallery/rocket-on-launchpad.jpg", alt: "Starfire standing on the launch rail" },
      { src: "/images/rockets/starfire/gallery/rocket-to-launchpad.jpg", alt: "Moving Starfire to the launch pad" },
      { src: "/images/rockets/starfire/gallery/going-to-launchpad.jpg", alt: "DRACO team taking Starfire to the launch pad" },
      { src: "/images/rockets/starfire/gallery/nar-inspection.jpg", alt: "Starfire undergoing NAR safety inspection" },
      { src: "/images/rockets/starfire/gallery/team-photo-with-rocket.jpg", alt: "DRACO team photo with Starfire" },
      { src: "/images/rockets/starfire/gallery/team-at-rocket-fair.jpg", alt: "DRACO team at the rocket fair" },
      { src: "/images/rockets/starfire/gallery/team-photo-going-to-alabama.jpg", alt: "DRACO team photo on the way to Alabama" },
      { src: "/images/rockets/starfire/gallery/team-photo-in-social-event.jpg", alt: "DRACO team at a social event during the 2024 competition" },
    ],
    // Key Subsystems for this vehicle covers only the C.H.I.L.D. payload —
    // two entries (full breakdown, then assembled/ground-tested) rather than
    // one, so each of the two supplied photos gets its own figure and
    // caption instead of competing for a single image slot.
    subsystemHighlights: [
      {
        name: "C.H.I.L.D. Coaxial-Helicopter Payload",
        description:
          "An aerial-deployable coaxial helicopter with carbon-fiber rotors and a Raspberry Pi flight computer, built to autonomously land a set of 'STEMnauts.' The exploded view shows everything that had to fit inside the airframe: the counter-rotating rotor gearing, ultrasonic altitude sensing, battery packs, and the 3D-printed housing.",
        image: "/images/rockets/starfire/subsystems/child-payload-exploded-view.jpg",
        imageAlt: "Exploded parts view of the C.H.I.L.D. coaxial-helicopter payload, showing the counter-rotating rotor blades and gearing, an ultrasonic sensor, battery packs, and the 3D-printed orange housing.",
        bullets: [
          "Carbon-fiber, counter-rotating rotors",
          "Raspberry Pi flight computer",
          "Autonomous 'STEMnaut' landing sequence",
        ],
      },
      {
        name: "Assembled & Ground-Tested",
        description:
          "The same payload assembled and standing on its own — tested outdoors ahead of flight, the last check before C.H.I.L.D. was cleared to fly inside Starfire.",
        image: "/images/rockets/starfire/subsystems/child-payload-ground-test.jpg",
        imageAlt: "The assembled C.H.I.L.D. coaxial-helicopter payload standing upright on its orange housing during an outdoor ground test.",
      },
    ],
  },

  // ── DRACO · 2022–2023 ─────────────────────────────────────────────────────
  {
    name: "Draco",
    slug: "draco",
    year: "2022 – 2023",
    status: "Flown",
    summary:
      "DRACO's first full-scale competition vehicle for the 2022–2023 NASA Student Launch, flown in Huntsville with a dual-deployment recovery system and an autonomous 3D-printed rover payload.",
    longSummary:
      "Draco was DRACO's first full competition campaign in the NASA Student Launch. The 125-inch vehicle launched on a Cesaroni L2375 White Thunder motor, reached apogee, deployed its dual-deployment recovery system, and was recovered safely with no major damage — carrying a fully 3D-printed autonomous rover and laying the engineering foundation every DRACO rocket has built on since.",
    targetApogee: "5,690 ft",
    achievedApogee: "4,823 ft",
    dimensions: "125 in (10.4 ft) long · 6 in diameter",
    weight: "44.6 lb (wet)",
    motor: "Cesaroni L2375 White Thunder",
    competitionLocation: "Huntsville, Alabama · NASA Student Launch",
    competitionResult: "#15",
    materials: [
      "G12 fiberglass airframes",
      "Haack / Von Kármán fiberglass nose cone with aluminum tip",
      "Four elliptical Aluminum 6061-T6 fins",
      "3D-printed ABS boattail",
      "Aluminum 6061-T6 motor mount",
    ],
    payload:
      "A fully 3D-printed autonomous rover — onboard microcomputer, gyroscope, accelerometer, camera, and RF/APRS communication with a servo self-leveling system — designed to deploy after landing and capture surveillance imagery.",
    recovery:
      "Dual-deployment: a 24 in elliptical drogue at apogee and a 144 in Fruity Chutes Iris Ultra main, with redundant Missile Works RRC3 and Featherweight Raven 4 altimeters, Peregrine CO₂ separation, and Featherweight GPS tracking.",
    designFeatures: [
      "Dual-deployment recovery with redundant altimeters",
      "Four-fin aluminum design for flight stability",
      "Fully 3D-printed autonomous rover payload",
    ],
    achievements: [
      "Successful competition flight at the 2023 NASA Student Launch in Huntsville, Alabama",
      "Safely recovered with no major post-flight damage",
      "Reached 4,823 ft at 607 ft/s on a Cesaroni L2375 White Thunder motor",
      "Rover payload demonstrated its full deploy, self-level, and imaging sequence in testing",
    ],
    curiosities: [
      "Engineered across two climates — the team field-adapted the vehicle for Alabama's cooler launch-day conditions, a hands-on lesson in real-world thermal effects.",
      "Its rover payload was manufactured almost entirely with 3D printing for design flexibility.",
    ],
    technicalHighlights: [
      "Dual-deployment recovery with redundant altimeters",
      "Four-fin aluminum stability design",
      "3D-printed rover payload with servo self-leveling",
    ],
    heroImage: "/images/rockets/draco/hero.jpg",
    heroRender: "/images/rockets/draco/hero-render.png",
    video: "/videos/rockets/draco.mp4",
    videoPoster: "/images/rockets/draco/hero.jpg",
    cadRenderSide: "/images/rockets/draco/side.png",
    cadRenderAlt: "/images/rockets/draco/alt-render.png",
    // Internal-components cutaway shown (non-interactive) in Vehicle Overview.
    // TODO: map componentHotspots once positions are confirmed.
    internalRender: "/images/rockets/draco/internal.png",
    conopsImage: "/images/rockets/draco/conops.png",
    conopsCaption:
      "Concept of Operations — ascent, dual-deployment recovery, and rover post-landing sequence.",
    galleryImages: [
      { src: "/images/rockets/draco/gallery/rocket-on-launchpad.jpg", alt: "Draco on the launch rail at the 2023 NASA Student Launch" },
      { src: "/images/rockets/draco/gallery/going-to-launchpad.jpg", alt: "DRACO team carrying Draco to the launch pad" },
      { src: "/images/rockets/draco/gallery/rocket-assembly.jpg", alt: "Draco laid out during pre-launch preparation" },
      { src: "/images/rockets/draco/gallery/team-at-rocket-fair.jpg", alt: "DRACO team at the rocket fair display" },
      { src: "/images/rockets/draco/gallery/table-at-rocket-fair.jpg", alt: "DRACO display table at the rocket fair" },
      { src: "/images/rockets/draco/gallery/team-photo.jpg", alt: "DRACO group team photo at the 2023 competition" },
      { src: "/images/rockets/draco/gallery/team-photo-in-airport-going-to-alabama.jpg", alt: "DRACO team at the airport on the way to Alabama" },
    ],
    subsystemHighlights: [
      {
        name: "3D-Printed Rover Payload",
        description:
          "DRACO's first autonomous payload — exploded view of the rover, with a microcomputer, IMU, camera, and self-levelling actuators.",
        image: "/images/rockets/draco/subsystems/payload-exploded.png",
        imageAlt: "Exploded CAD view of the Draco rover payload.",
      },
      {
        name: "Payload Section View",
        description:
          "Section view of the payload bay, showing how the rover integrates with the launch vehicle's retention system.",
        image: "/images/rockets/draco/subsystems/payload-section.png",
        imageAlt: "Section view of the Draco payload bay.",
      },
      {
        name: "Rover Mechanical Design",
        description:
          "Hands-on rover assembly — fully 3D-printed for design flexibility, balancing structural rigidity with a low payload mass.",
        image: "/images/rockets/draco/subsystems/rover-design.jpg",
        imageAlt: "Hands-on view of the Draco rover during assembly.",
      },
    ],
  },

  // ── ROCKET II · 2021–2022 ─────────────────────────────────────────────────
  {
    name: "Rocket II",
    slug: "rocket-ii",
    year: "2021 – 2022",
    status: "Archive",
    summary:
      "DRACO's 2021–2022 vehicle — a transitional rocket from the team's early years. Recovered mission photos are up; flight and specification data is still being restored.",
    longSummary:
      "Rocket II was part of DRACO's early competition history. Recovered mission photos — subscale test launches, avionics and payload integration, and the team on launch day — are preserved here alongside the CONOPS diagram and a payload bay design that informed later DRACO vehicles. Detailed flight data and vehicle specifications are still being restored from the team's archives.",
    isPlaceholder: true,
    competitionLocation: "Huntsville, Alabama · NASA Student Launch",
    // TODO: motor, apogee, weight, and dimensions are still being recovered
    // from the team archives — leave undefined (shows "Data pending") rather
    // than estimating.
    heroImage: "/images/rockets/rocket-ii/hero.jpg",
    conopsImage: "/images/rockets/rocket-ii/conops.webp",
    conopsCaption: "Recovered 2021–2022 Concept of Operations diagram.",
    subsystemHighlights: [
      {
        name: "Payload Bay (2021–2022)",
        description:
          "Recovered CAD render of the 2021–2022 payload bay — an early reference for DRACO's later rover payloads.",
        image: "/images/rockets/rocket-ii/subsystems/payload-render.png",
        imageAlt: "CAD render of the 2021–2022 payload bay.",
      },
      {
        name: "Payload Electronics Bay",
        description:
          "Recovered render of the payload electronics bay used by the 2021–2022 vehicle.",
        image: "/images/rockets/rocket-ii/subsystems/payload-electronics.png",
        imageAlt: "CAD render of the 2021–2022 payload electronics bay.",
      },
    ],
    galleryImages: [
      { src: "/images/rockets/rocket-ii/gallery/PDR_presentation.jpg", alt: "The team presenting Rocket II's Preliminary Design Review to NASA reviewers" },
      { src: "/images/rockets/rocket-ii/gallery/using_openrocket.jpg", alt: "Reviewing flight data on a laptop while holding an avionics board" },
      { src: "/images/rockets/rocket-ii/gallery/assemblying_subscale.jpg", alt: "Team members assembling Rocket II's subscale airframe at the launch site" },
      { src: "/images/rockets/rocket-ii/gallery/avionics_bay.jpg", alt: "Installing an electronics board into Rocket II's avionics bay" },
      { src: "/images/rockets/rocket-ii/gallery/payload_preparation.jpg", alt: "Payload department members preparing a camera payload before flight" },
      { src: "/images/rockets/rocket-ii/gallery/rocket_to_launchpad.jpg", alt: "Team members securing the rocket onto the launch rail" },
      { src: "/images/rockets/rocket-ii/gallery/subscale_launch.jpg", alt: "The team with Rocket II's subscale vehicle in the field before launch" },
      { src: "/images/rockets/rocket-ii/gallery/subscale_launch_2.jpg", alt: "Team members preparing the launch rail and igniter" },
      { src: "/images/rockets/rocket-ii/gallery/subscale_launch_3.jpg", alt: "Team members kneeling to install the subscale vehicle on the rail" },
      { src: "/images/rockets/rocket-ii/gallery/subscale_launch_4.jpg", alt: "Posing beside the subscale rocket on the launch rail before flight" },
      { src: "/images/rockets/rocket-ii/gallery/test_launch.jpg", alt: "The DRACO team together at a subscale test launch" },
      { src: "/images/rockets/rocket-ii/gallery/test_launch_1.jpg", alt: "Close-up of the rocket's nose cone and fin can during final checks" },
      { src: "/images/rockets/rocket-ii/gallery/test_launch_2.jpg", alt: "Close-up of the motor nozzle mounted on the launch stand" },
      { src: "/images/rockets/rocket-ii/gallery/test_launch_3.jpg", alt: "Carrying the rocket to the launch pad" },
      { src: "/images/rockets/rocket-ii/gallery/test_launch_4.jpg", alt: "A team member signing the rocket's nose cone before launch" },
      { src: "/images/rockets/rocket-ii/gallery/recovery.jpg", alt: "Drogue and main parachutes deployed against a blue sky during descent" },
    ],
  },

  // ── ROCKET I · 2020–2021 ──────────────────────────────────────────────────
  {
    name: "Rocket I",
    slug: "rocket-i",
    year: "2020 – 2021",
    status: "Archive",
    summary:
      "The first DRACO competition rocket — preserved here as the foundation of every mission since. Recovered mission photos are up; full flight documentation is still being restored.",
    longSummary:
      "Rocket I was DRACO's first NASA Student Launch competition vehicle. Recovered mission photos — design reviews, manufacturing, subscale test launches, and the team's media appearances — are preserved here alongside the original CAD renders. Additional flight data and vehicle specifications are still being restored from the team's archives.",
    isPlaceholder: true,
    competitionLocation: "Huntsville, Alabama · NASA Student Launch",
    // TODO: motor, apogee, weight, and dimensions are still being recovered
    // from the team archives — leave undefined (shows "Data pending") rather
    // than estimating.
    heroImage: "/images/rockets/rocket-i/hero.jpg",
    heroRender: "/images/rockets/rocket-i/hero-render.png",
    cadRenderSide: "/images/rockets/rocket-i/side.png",
    cadRenderAlt: "/images/rockets/rocket-i/alt-render.png",
    // Internal-components cutaway shown (non-interactive) in the archive page.
    // TODO: map componentHotspots once positions are confirmed.
    internalRender: "/images/rockets/rocket-i/internal.png",
    conopsImage: "/images/rockets/rocket-i/conops.png",
    conopsCaption: "Preserved 2020–2021 Concept of Operations diagram.",
    galleryImages: [
      { src: "/images/rockets/rocket-i/gallery/CDR_presentation.jpg", alt: "The team presenting Rocket I's Critical Design Review to NASA reviewers" },
      { src: "/images/rockets/rocket-i/gallery/poster_presentation.jpg", alt: "Team members with a research poster and the fullscale airframe at a symposium" },
      { src: "/images/rockets/rocket-i/gallery/graphic_design.jpg", alt: "Promotional artwork for Rocket I with the DRACO acronym and mission branding" },
      { src: "/images/rockets/rocket-i/gallery/fullscale_rocket.jpeg", alt: "Rocket I's finished fullscale airframe resting on its transport stands" },
      { src: "/images/rockets/rocket-i/gallery/subscale_boattail_fins.jpg", alt: "Close-up of the subscale vehicle's boattail and fin assembly" },
      { src: "/images/rockets/rocket-i/gallery/subscale_launch_1.jpg", alt: "Close-up of the subscale vehicle's fin can during final assembly" },
      { src: "/images/rockets/rocket-i/gallery/subscale_launch_2.jpg", alt: "Connecting the igniter leads on the launch rail before a test flight" },
      { src: "/images/rockets/rocket-i/gallery/team.jpg", alt: "The team at an outreach event with Rocket I on display" },
      { src: "/images/rockets/rocket-i/gallery/team_1.jpg", alt: "Team members presenting Rocket I at a showcase event" },
      { src: "/images/rockets/rocket-i/gallery/team_picture.jpg", alt: "The full team with Rocket I at the UPRM campus" },
      { src: "/images/rockets/rocket-i/gallery/team_with_rocket.jpg", alt: "Team members holding the fullscale rocket together indoors" },
      { src: "/images/rockets/rocket-i/gallery/team_with_rockets.jpg", alt: "A candid group photo with two rocket sections held overhead" },
      { src: "/images/rockets/rocket-i/gallery/draco_in_tv.jpg", alt: "Team members on a local television segment with Rocket I" },
      { src: "/images/rockets/rocket-i/gallery/draco_in_tv_1.jpg", alt: "Team members on a holiday-themed television segment with rocket sections and the Puerto Rico flag" },
      { src: "/images/rockets/rocket-i/gallery/fullscale_rocket_in_tv.jpg", alt: "Rocket I on set during a television interview" },
    ],
  },
];

export function getRocketBySlug(slug: string): Rocket | undefined {
  return rockets.find((r) => r.slug === slug);
}
