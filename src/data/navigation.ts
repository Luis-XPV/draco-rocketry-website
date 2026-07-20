/** Primary navigation links shown in the navbar and footer. */
export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Rockets", href: "/rockets" },
  { label: "Divisions", href: "/divisions" },
  { label: "Team", href: "/team" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Join Us", href: "/join-us" },
  { label: "Contact", href: "/contact" },
];

/** Highlighted CTA buttons in the navbar. */
export const navCtas = {
  sponsor: { label: "Sponsor Us", href: "/sponsors" },
  join: { label: "Join the Team", href: "/join-us" },
};
