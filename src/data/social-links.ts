import { Instagram, Linkedin, type LucideIcon } from "lucide-react";

export interface SocialLink {
  name: string;
  href: string;
  icon: LucideIcon;
}

/** A simple TikTok glyph (lucide has no TikTok icon). */
export { Instagram, Linkedin };

export const socialLinks: SocialLink[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/draco.uprm?igsh=MW93aGw1c3V4bXZi",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/dracoupr/",
    icon: Linkedin,
  },
  // TikTok rendered with a custom inline SVG in <SocialLinks />.
];

export const tiktokUrl =
  "https://www.tiktok.com/@draco.uprm2024?_r=1&_t=ZP-96cNIhJHYYJ";
