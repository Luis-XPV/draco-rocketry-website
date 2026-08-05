import {
  Users,
  Layers,
  Rocket,
  Award,
  MapPin,
  Building2,
  type LucideIcon,
} from "lucide-react";

export interface Metric {
  value: string;
  label: string;
  icon: LucideIcon;
}

/** Headline credibility metrics shown on the Home page. */
export const metrics: Metric[] = [
  { value: "70+", label: "Student Members", icon: Users },
  { value: "8", label: "Active Divisions", icon: Layers },
  { value: "4", label: "Rockets Developed", icon: Rocket },
  { value: "NASA", label: "Student Launch Competitor", icon: Award },
  { value: "1st", label: "Puerto Rico's First High-Power Rocketry Team", icon: MapPin },
  { value: "★", label: "Supported by Industry Leaders", icon: Building2 },
];

/**
 * Competition track record, one entry per NASA Student Launch cycle.
 *
 * Rendered by `<RaceRecord/>` on the About page as an interlaced zig-zag of
 * team photos and results.
 *
 * Two shapes of data live here and the component treats them differently:
 *   • `placement`  — the overall finish, rendered as the large numeral.
 *   • `awards`     — named honors for that year, rendered as chips.
 * A cycle may have either, both, or (for a year with no recorded finish)
 * only awards. Never invent a value — omit the field and the UI adapts.
 *
 * `fieldSize` is the number of competing universities that year. It is
 * omitted where the reports don't record it, and the "of N" suffix simply
 * doesn't render.
 *
 * `rocket`/`rocketSlug` are only set where the vehicle maps unambiguously to
 * the competition year in `rockets.ts`. The 2020 and 2021 entries deliberately
 * carry no vehicle attribution — see CONTENT-BACKLOG.
 */
export interface RaceYear {
  /** Competition year, used as the entry's anchor label. */
  year: string;
  /** Full academic cycle, e.g. "2025 – 2026". Optional. */
  cycle?: string;
  /** Vehicle flown that year, when it maps unambiguously. Optional. */
  rocket?: string;
  /** Slug for linking to /rockets/<slug>. Requires `rocket`. */
  rocketSlug?: string;
  /** Overall finish as a bare number, e.g. "11". Optional. */
  placement?: string;
  /** Number of competing universities, e.g. "54". Optional. */
  fieldSize?: string;
  /** Named awards earned that year. */
  awards?: string[];
  /** One line of context shown under the result. */
  note?: string;
  /** Marks the best finish on record — styled as the standout entry. */
  best?: boolean;
  photo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

/** Newest first — the order the About page renders them in. */
export const raceRecord: RaceYear[] = [
  {
    year: "2026",
    cycle: "2025 – 2026",
    rocket: "Koeia",
    rocketSlug: "koeia",
    placement: "11",
    best: true,
    note: "Best finish on record, and the first vehicle to fly DRACO's active-drag airbrakes system.",
    photo: {
      src: "/images/rockets/koeia/gallery/group-photo-with-rocket.jpg",
      alt: "The 2026 DRACO team gathered under a canopy at the launch field, holding the purple Koeia airframe and a Puerto Rico flag",
      width: 1800,
      height: 1200,
    },
  },
  {
    year: "2025",
    cycle: "2024 – 2025",
    rocket: "Forest Wyvern",
    rocketSlug: "forest-wyvern",
    placement: "26",
    awards: ["Social Media Presence — 1st Place"],
    note: "First-place recognition for the team's social media presence across the competition year.",
    photo: {
      src: "/images/rockets/forest-wyvern/gallery/team-photo-with-rocket.jpg",
      alt: "The 2025 DRACO team at the competition venue holding the Forest Wyvern airframe, a University of Puerto Rico at Mayagüez sign, and a Puerto Rico flag",
      width: 2048,
      height: 1366,
    },
  },
  {
    year: "2024",
    cycle: "2023 – 2024",
    rocket: "Starfire",
    rocketSlug: "starfire",
    placement: "17",
    fieldSize: "54",
    note: "A successful flight with a functional payload vehicle.",
    photo: {
      src: "/images/rockets/starfire/gallery/team-photo-with-rocket.jpg",
      alt: "The 2024 DRACO team standing in a field beside the blue Starfire rocket on its launch rail, holding a Puerto Rico flag under a clear sky",
      width: 1600,
      height: 1067,
    },
  },
  {
    year: "2023",
    cycle: "2022 – 2023",
    rocket: "Draco",
    rocketSlug: "draco",
    placement: "15",
    fieldSize: "52",
    note: "A successful flight and a completed mission objective.",
    photo: {
      src: "/images/rockets/draco/gallery/team-alabama-2023.jpg",
      alt: "The 2023 DRACO team walking the range at competition, carrying the rocket overhead and holding a Puerto Rico flag",
      width: 2692,
      height: 1705,
    },
  },
  {
    year: "2021",
    awards: ["Social Media — 2nd Place"],
    note: "Recognized for an outstanding social media presence throughout the competition year.",
    photo: {
      src: "/images/rockets/rocket-ii/gallery/test_launch.jpg",
      alt: "The DRACO team gathered outdoors in masks around the rocket during a test launch campaign",
      width: 2048,
      height: 1414,
    },
  },
  {
    year: "2020",
    awards: ["Rookie Award — 1st Place", "Project Review — 1st Place"],
    note: "DRACO's first year in NASA Student Launch: first place for exceeding rookie-team expectations, and first place for the rigor of the competition reports.",
    photo: {
      src: "/images/rockets/rocket-i/gallery/team_picture.jpg",
      alt: "The early DRACO team posed on the steps of a monument on the UPRM campus with their rockets and launch rails laid out in front",
      width: 1600,
      height: 1200,
    },
  },
];
