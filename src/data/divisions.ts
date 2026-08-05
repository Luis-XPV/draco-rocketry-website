import {
  Wrench,
  LineChart,
  Cpu,
  Umbrella,
  Gauge,
  ShieldCheck,
  GraduationCap,
  Megaphone,
  Handshake,
  type LucideIcon,
} from "lucide-react";

/**
 * Divisions fall into two groups:
 *  - "technical"      → Launch Vehicle, Flight Performance, Payload, Recovery, Airbrakes
 *  - "communications" → Operations, Outreach & Support: Business, Outreach, Safety, Social Media
 */
export type DivisionCategory = "technical" | "communications";

export interface Division {
  name: string;
  slug: string;
  /** Short, punchy phrase used in heroes. */
  tagline: string;
  /** One-sentence summary for cards. */
  summary: string;
  category: DivisionCategory;
  icon: LucideIcon;
  /** Optional cinematic clip for the division hero (/videos/divisions/...). */
  video?: string;
  /** Optional hero/still image (/images/divisions/...). */
  image?: string;
  /** Optional explicit fallback image. */
  fallbackImage?: string;
  /**
   * Full, uncropped photo for the /divisions index page — rendered at its
   * own intrinsic aspect ratio (never cropped/stretched), rounded corners.
   * Independent of `image`/`fallbackImage`, which stay on the detail page.
   */
  indexPhoto?: { src: string; width: number; height: number };
  /** 3-4 short focus areas shown on cards. */
  focusAreas: string[];
  /** Longer "What We Do" paragraph. */
  whatWeDo: string;
  /** Bulleted core responsibilities. */
  coreResponsibilities: string[];
  /** Tools, software, and skills used. */
  tools: string[];
  /** Impact on the wider team. */
  impact: string;
}

export const divisions: Division[] = [
  {
    name: "Launch Vehicle",
    slug: "launch-vehicle",
    tagline:
      "Designing, manufacturing, assembling, and integrating the rocket into a flight-ready vehicle.",
    summary:
      "Designs, manufactures, and integrates the rocket into a complete, flight-ready vehicle.",
    category: "technical",
    icon: Wrench,
    image: "/images/divisions/launch-vehicle/hero.png",
    indexPhoto: {
      src: "/images/divisions/launch-vehicle/launch_vehicle.jpg",
      width: 2771,
      height: 3464,
    },
    focusAreas: ["Structural design", "Manufacturing", "Full rocket integration", "Airframe & fins"],
    whatWeDo:
      "Launch Vehicle is responsible for designing, manufacturing, assembling, and integrating the rocket into a flight-ready vehicle. This division ensures that all major rocket systems fit together physically and structurally, turning analysis and subsystem work into a real, launch-ready airframe.",
    coreResponsibilities: [
      "Structural design of the airframe and load-bearing components",
      "Manufacturing and machining of rocket structures",
      "Assembly and full vehicle integration",
      "Motor mount, bulkheads, fins, and couplers",
      "Physical integration of all subsystems into one cohesive rocket",
    ],
    tools: [
      "SolidWorks / CAD",
      "Composite & metal fabrication",
      "Machining & tooling",
      "Structural integration",
      "Design for manufacturing",
    ],
    impact:
      "Every subsystem — recovery, payload, airbrakes, avionics — ultimately lives inside the structure Launch Vehicle builds. This division is where the rocket physically comes together.",
  },
  {
    name: "Flight Performance",
    slug: "flight-performance",
    tagline:
      "Simulating, predicting, and analyzing DRACO's rockets before they ever leave the launch rail.",
    summary:
      "Simulates, predicts, and analyzes how DRACO's rockets will behave before launch.",
    category: "technical",
    icon: LineChart,
    image: "/images/divisions/flight-performance/cfd-streamlines.jpg",
    indexPhoto: {
      src: "/images/divisions/flight-performance/cfd-streamlines.jpg",
      width: 1588,
      height: 893,
    },
    focusAreas: ["Flight simulation", "Aerodynamics", "Trajectory & apogee", "Stability analysis"],
    whatWeDo:
      "Flight Performance simulates, predicts, and analyzes how DRACO's rockets will behave before launch. This division helps the team make informed design and launch decisions using flight simulation, aerodynamic analysis, and performance modeling — and leads all major simulation work across the team.",
    coreResponsibilities: [
      "Trajectory, apogee, and stability prediction",
      "Aerodynamic analysis and computational fluid dynamics (CFD) — simulating the airflow around the rocket",
      "Monte Carlo analysis — running many randomized launch conditions to gauge the range of likely outcomes — and sensitivity studies",
      "Performance modeling for design and launch decisions",
      "Simulation support and validation for the Airbrakes division",
    ],
    tools: [
      "OpenRocket",
      "RASAero II",
      "RocketPy",
      "CFD tools",
      "Monte Carlo analysis",
      "Python",
    ],
    impact:
      "Flight Performance gives the team confidence before flight — translating designs into predicted behavior so every launch decision is backed by analysis.",
  },
  {
    name: "Recovery",
    slug: "recovery",
    tagline:
      "Bringing the rocket back safely through reliable parachute deployment, avionics, and recovery systems.",
    summary:
      "Designs and verifies the systems that slow, separate, track, and recover the rocket safely.",
    category: "technical",
    icon: Umbrella,
    image: "/images/divisions/recovery/hero-poster.jpg",
    indexPhoto: {
      src: "/images/divisions/recovery/descent.jpeg",
      width: 900,
      height: 1125,
    },
    focusAreas: ["Parachute systems", "Deployment sequence", "Avionics", "Tracking & retrieval"],
    whatWeDo:
      "Recovery designs and verifies the systems that slow, separate, track, and recover the rocket safely after flight. From drogue to main deployment, this division ensures the vehicle returns intact and recoverable.",
    coreResponsibilities: [
      "Parachute and descent-control system design",
      "Deployment sequence and separation events",
      "Avionics integration for recovery",
      "Tracking and recovery reliability",
      "Safe landing and retrieval of the vehicle",
    ],
    tools: [
      "Redundant altimeters (RRC3 / Blue Raven)",
      "Parachute sizing & analysis (Fruity Chutes)",
      "GPS tracking systems",
      "CO₂ ejection systems",
      "Ground & flight testing",
    ],
    impact:
      "A successful flight is only complete when the rocket comes home. Recovery has brought every DRACO vehicle back safely and reusably — protecting the rocket, the data, and the team's investment on every launch.",
  },
  {
    name: "Airbrakes & Apogee Control",
    slug: "airbrakes-apogee-control",
    tagline: "Developing active drag control to help DRACO reach its target apogee more accurately.",
    summary:
      "Develops the active drag control system that helps DRACO hit its target apogee.",
    category: "technical",
    icon: Gauge,
    video: "/videos/divisions/airbrakes-testing.mp4",
    image: "/images/divisions/airbrakes-apogee-control/airbrakes-testing-poster.jpg",
    indexPhoto: {
      src: "/images/divisions/airbrakes-apogee-control/airbrakes-side.png",
      width: 1773,
      height: 1414,
    },
    focusAreas: ["Active drag control", "Control logic", "Actuation & sensors", "Hardware/software integration"],
    whatWeDo:
      "Airbrakes & Apogee Control develops the active drag control system that helps DRACO improve apogee accuracy. The division focuses on the mechanical mechanism, control logic, sensors, actuation, and testing, while collaborating with Flight Performance for simulation and aerodynamic validation.",
    coreResponsibilities: [
      "Active drag control system and airbrake mechanism",
      "Actuation system and servo control",
      "Onboard control logic and hardware",
      "Sensors and software/hardware integration",
      "Testing, and collaboration with Flight Performance for aerodynamic validation",
    ],
    tools: [
      "Control systems",
      "Servo actuation",
      "Embedded electronics & sensors",
      "Mechanical design",
      "Software/hardware integration",
    ],
    impact:
      "Airbrakes lets DRACO actively control its flight, closing the gap between predicted and achieved apogee — a defining capability for competitive performance, first integrated on the 2026 vehicle, Koeia.",
  },
  {
    name: "Payload",
    slug: "payload",
    tagline: "Building the mission system that gives each rocket a purpose beyond flight.",
    summary:
      "Builds the mission system that gives each rocket a purpose beyond flight.",
    category: "technical",
    icon: Cpu,
    image: "/images/divisions/payload/mission-25-26.jpg",
    indexPhoto: {
      src: "/images/divisions/payload/payload-remodeled.webp",
      width: 2400,
      height: 1920,
    },
    focusAreas: ["Electronics & sensors", "Embedded programming", "Mechanical integration", "Mission logic"],
    whatWeDo:
      "Payload builds the mission system that gives each rocket a purpose beyond flight, combining mechanical design, electronics, programming, and testing to complete each year's mission objective set by the competition.",
    coreResponsibilities: [
      "Electronics and sensor system design",
      "Embedded systems and programming",
      "Mechanical design and integration of the payload",
      "Mission logic and data handling",
      "Testing and verification of the payload system",
    ],
    tools: [
      "Embedded systems",
      "Microcontrollers & sensors",
      "C / C++ / Python",
      "PCB & circuit design",
      "CAD & mechanical integration",
    ],
    impact:
      "Payload turns each flight into a mission — from autonomous rovers and a coaxial-helicopter 'STEMnaut' lander to a soil-analysis rover. It is where mechanical, electrical, and software engineering converge to achieve a real objective in the air.",
  },
  {
    name: "Business",
    slug: "business",
    tagline:
      "Building the partnerships, funding strategy, and operational foundation that allow DRACO's engineering work to move forward.",
    summary:
      "Manages fundraising, sponsorship relationships, budgeting support, resource planning, and industry-facing communication.",
    category: "communications",
    icon: Handshake,
    image: "/images/divisions/business/award-space-summit.jpg",
    indexPhoto: {
      src: "/images/divisions/business/business.jpg",
      width: 1437,
      height: 1415,
    },
    focusAreas: ["Sponsorship & partnerships", "Fundraising", "Budget & resources", "Sponsor relations"],
    whatWeDo:
      "The Business division supports DRACO by managing sponsor relations, fundraising initiatives, budget coordination, and external partnership efforts. This division helps connect the team's technical ambitions with the resources needed to design, build, test, and launch high-power rockets.",
    coreResponsibilities: [
      "Sponsorship outreach and communication",
      "Fundraising planning",
      "Budget and resource coordination",
      "Partnership development",
      "Support for sponsor-facing materials",
      "Event and logistics support",
      "Long-term team sustainability",
    ],
    tools: [
      "Communication & sponsor relations",
      "Budgeting",
      "Proposal writing",
      "Public speaking",
      "Project coordination",
      "Event planning & networking",
    ],
    impact:
      "Business helps transform technical goals into executable projects by securing resources, strengthening industry relationships, and supporting the team's financial and operational planning.",
  },
  {
    name: "Outreach",
    slug: "outreach",
    tagline:
      "Inspiring the next generation of STEM students through rocketry, education, and community engagement.",
    summary:
      "Promotes STEM education and connects DRACO with communities across Puerto Rico.",
    category: "communications",
    icon: GraduationCap,
    image: "/images/divisions/outreach/hero.jpg",
    indexPhoto: {
      src: "/images/divisions/outreach/outreach.jpeg",
      width: 1421,
      height: 1066,
    },
    focusAreas: ["STEM outreach", "School visits", "Educational events", "Community engagement"],
    whatWeDo:
      "Outreach represents DRACO beyond the rocket by promoting STEM education, connecting with the community, and inspiring students across Puerto Rico. The division builds the next generation of STEM professionals and represents Puerto Rico's aerospace future.",
    coreResponsibilities: [
      "STEM outreach and educational programming",
      "School visits and community events",
      "Public engagement and recruitment support",
      "Representing Puerto Rico's aerospace talent",
      "Building relationships across the STEM community",
    ],
    tools: [
      "Event planning",
      "Public speaking",
      "STEM education",
      "Community partnerships",
      "Recruitment support",
    ],
    impact:
      "Outreach extends DRACO's mission beyond the launch rail — inspiring students who may one day join the team or the aerospace industry itself.",
  },
  {
    name: "Safety",
    slug: "safety",
    tagline: "Protecting the team, the rocket, and the mission through disciplined risk management.",
    summary:
      "Protects the team, the rocket, and the mission through disciplined risk management.",
    category: "communications",
    icon: ShieldCheck,
    image: "/images/divisions/safety/field-crew.jpg",
    indexPhoto: {
      src: "/images/divisions/safety/checklist-assembly.jpg",
      width: 1600,
      height: 1200,
    },
    focusAreas: ["Risk management", "Hazard analysis", "Launch readiness", "Safety culture"],
    whatWeDo:
      "Safety protects the team, the rocket, and the mission through disciplined risk management, procedures, and launch-readiness practices. This division builds the culture and documentation that keep every operation controlled and accountable.",
    coreResponsibilities: [
      "Risk management and mitigation",
      "Hazard analysis and FMEA (Failure Mode and Effects Analysis — a structured review of what could fail and how to prevent it)",
      "Operating and testing procedures",
      "Launch-readiness reviews",
      "Safety documentation and team safety culture",
    ],
    tools: [
      "FMEA",
      "Hazard analysis",
      "Procedure development",
      "Risk assessment",
      "Safety documentation",
    ],
    impact:
      "Safety is what makes ambitious engineering possible. By managing risk early and rigorously, the division protects people and hardware on every test and launch.",
  },
  {
    name: "Social Media",
    slug: "social-media",
    tagline: "Telling DRACO's story through media, branding, and digital communication.",
    summary:
      "Documents DRACO's progress and communicates the team's story to the world.",
    category: "communications",
    icon: Megaphone,
    image: "/images/divisions/social-media/photographer.jpg",
    indexPhoto: {
      src: "/images/divisions/social-media/photographer.jpg",
      width: 2400,
      height: 1800,
    },
    focusAreas: ["Content creation", "Photography & video", "Branding", "Sponsor recognition"],
    whatWeDo:
      "Social Media documents DRACO's progress and communicates the team's story to students, sponsors, alumni, industry partners, and the public. The division shapes how DRACO is seen — and recognizes the partners who make the work possible.",
    coreResponsibilities: [
      "Content creation, photography, and video",
      "Branding and visual identity",
      "Sponsor recognition and public communication",
      "Recruitment content",
      "Launch and testing documentation",
    ],
    tools: [
      "Photography & videography",
      "Graphic design",
      "Content strategy",
      "Branding",
      "Social platforms",
    ],
    impact:
      "Social Media is DRACO's voice. Its work drives recruitment, sponsor visibility, and the public credibility that a serious aerospace team depends on.",
  },
];

export const divisionGroups = {
  technical: divisions.filter((d) => d.category === "technical"),
  communications: divisions.filter((d) => d.category === "communications"),
};

export function getDivisionBySlug(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug);
}
