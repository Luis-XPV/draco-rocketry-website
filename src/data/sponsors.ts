/**
 * Industry supporters & partners.
 * To add a sponsor: place the logo in /public/images/sponsors and add an entry here.
 * `logo` is optional — a clean placeholder card renders when it is missing.
 */
export interface Sponsor {
  name: string;
  logo?: string;
  url?: string;
}

export const sponsors: Sponsor[] = [
  {
    name: "L3Harris Technologies",
    logo: "/images/sponsors/l3harris.png",
    url: "https://www.l3harris.com/",
  },
  {
    name: "Lockheed Martin",
    logo: "/images/sponsors/lockheed-martin.png",
    url: "https://www.lockheedmartin.com/",
  },
  {
    name: "Blue Origin",
    logo: "/images/sponsors/blue-origin.png",
    url: "https://www.blueorigin.com/",
  },
  {
    name: "Boeing",
    logo: "/images/sponsors/boeing.png",
    url: "https://www.boeing.com/",
  },
  {
    name: "Honeywell",
    logo: "/images/sponsors/honeywell.png",
    url: "https://www.honeywell.com/",
  },
  {
    name: "Puerto Rico Science, Technology & Research Trust",
    logo: "/images/sponsors/prstrt.webp",
    url: "https://prsciencetrust.org/",
  },
];

/** Where sponsor contributions go (from the Sponsorship Proposal). */
export interface SupportArea {
  title: string;
  description: string;
}

export const supportAreas: SupportArea[] = [
  {
    title: "Technical Expenses",
    description:
      "Design and analysis software, raw materials, tooling and machinery, electronics and hardware, and advanced manufacturing such as 3D printing, water-jet cutting, CNC machining, and welding.",
  },
  {
    title: "Controlled Materials Transportation",
    description:
      "Permitted transport of regulated materials such as rocket motors and energetics to and from Puerto Rico — a recurring, elevated cost essential to competing.",
  },
  {
    title: "Travel & Competition",
    description:
      "Transporting the rocket and equipment for launches across Puerto Rico and on to the NASA Student Launch competition in Huntsville, Alabama.",
  },
];

export const sponsorBenefits: string[] = [
  "Logo and name featured on the rocket body",
  "Recognition on the official team website and reports",
  "Social media exposure and a dedicated sponsor feature",
  "Placement on official launch-day apparel",
  "Transparent reports on how your support is used",
  "Certificate of Partnership",
];
