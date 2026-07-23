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

/** Competition track record (used on About / Sponsors pages). */
export interface Achievement {
  year: string;
  title: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    year: "2020",
    title: "Rookie Award — 1st Place",
    description:
      "Recognized for exceeding expectations as a rookie team in the NASA Student Launch competition.",
  },
  {
    year: "2020",
    title: "Project Review — 1st Place",
    description:
      "Awarded first place for the quality and rigor of our competition reports.",
  },
  {
    year: "2021",
    title: "Social Media — 2nd Place",
    description:
      "Honored for an outstanding social media presence throughout the competition year.",
  },
  {
    year: "2023",
    title: "15th Place Overall",
    description:
      "Placed 15th of 52 competing universities with a successful flight and completed mission.",
  },
  {
    year: "2024",
    title: "17th Place Overall",
    description:
      "Placed 17th of 54 competing universities with a successful flight and functional payload vehicle.",
  },
];
