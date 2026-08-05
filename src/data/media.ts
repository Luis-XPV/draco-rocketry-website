/**
 * CENTRALIZED MEDIA CONFIGURATION
 * ───────────────────────────────────────────────────────────────────────────
 * Every cinematic video / image used across the site is referenced from here.
 *
 * Resolution logic (handled by the <VideoBackground /> component):
 *   1. If `video` exists  -> play the muted, looping background video.
 *   2. Else if `image`    -> show the fallback image.
 *   3. Else               -> show a polished dark aerospace placeholder.
 *
 * TO ADD A VIDEO LATER:
 *   • Drop a compressed .mp4 into /public/videos/<section> (see README).
 *   • Set the matching `video` field below to e.g. "/videos/home/hero.mp4".
 *   • Optionally set a `poster` image (shown while the video loads).
 *
 * Leaving a field as `undefined` is intentional — the site stays polished
 * with image fallbacks or placeholders until real footage is added.
 */

export interface MediaSource {
  /** Path to an .mp4 in /public/videos/... (optional). */
  video?: string;
  /** Fallback image in /public/images/... shown if no video (optional). */
  image?: string;
  /** Poster image shown while a video loads (optional). */
  poster?: string;
  /** Accessible alt text for the fallback image (optional; defaults to decorative). */
  alt?: string;
  /** Short label rendered on the placeholder when nothing else exists. */
  placeholderLabel?: string;
  /** Intrinsic pixel width of `image` — required for `<VideoBackground fit="natural">`. */
  width?: number;
  /** Intrinsic pixel height of `image` — required for `<VideoBackground fit="natural">`. */
  height?: number;
}

/** DRACO logo, used as the dependable fallback before real footage exists. */
const LOGO = "/images/logo/draco-logo.jpeg";

export const homeMedia: {
  hero: MediaSource;
  manufacturing: MediaSource;
  mission: MediaSource;
  finalCta: MediaSource;
} = {
  // 1 — Opening cinematic hero (launch / reveal / prep footage).
  hero: {
    video: undefined, // e.g. "/videos/home/hero.mp4"
    image: "/images/home/hero.jpg",
    poster: undefined,
    alt: "DRACO Rocketry Team home page hero photo",
    placeholderLabel: "Hero launch footage",
  },
  // 2 — Mid-page: manufacturing / assembly / testing footage.
  manufacturing: {
    video: undefined, // e.g. "/videos/home/manufacturing.mp4"
    image: undefined, // e.g. "/images/home/manufacturing.jpg"
    placeholderLabel: "Manufacturing & testing footage",
  },
  // 3 — Rocket / mission cinematic section.
  mission: {
    video: undefined, // e.g. "/videos/home/launch.mp4"
    image: undefined, // e.g. "/images/home/launch.jpg"
    placeholderLabel: "Launch day footage",
  },
  // 4 — Final cinematic CTA (recovery / pad / celebration).
  finalCta: {
    video: undefined, // e.g. "/videos/home/final-cta.mp4"
    image: undefined, // e.g. "/images/home/final-cta.jpg"
    placeholderLabel: "Recovery footage",
  },
};

/** Page-hero background media for interior pages. Stills live in
 *  /public/images/heroes (sourced from Hero_section_pictures). */
export const pageMedia: Record<string, MediaSource> = {
  about: { video: undefined, image: "/images/heroes/about.jpg", alt: "The DRACO team posed with the Forest Wyvern rocket, a University of Puerto Rico at Mayagüez sign, and a Puerto Rico flag at the 2025 NASA Student Launch competition venue", placeholderLabel: "Team footage" },
  rockets: { video: undefined, image: "/images/heroes/rockets.jpg", alt: "A DRACO rocket climbing into a clear blue sky as the team watches from below", placeholderLabel: "Rocket footage" },
  divisions: { video: undefined, image: "/images/heroes/divisions.jpg", alt: "The full DRACO Rocketry Team posing together with rocket components at a launch field", placeholderLabel: "Build footage" },
  team: { video: undefined, image: "/images/heroes/team.jpg", alt: "DRACO Rocketry Team group photo at UPRM", placeholderLabel: "Team footage" },
  sponsors: { video: undefined, image: "/images/heroes/sponsors.jpg", alt: "Nighttime satellite view of Puerto Rico's city lights from orbit", placeholderLabel: "Partnership footage" },
  joinUs: { video: undefined, image: "/images/heroes/join-us.jpg", alt: "DRACO Rocketry Team posing together in the field beside a rocket on the launch rail", placeholderLabel: "Workshop footage" },
  contact: { video: undefined, image: "/images/heroes/contact.jpg", alt: "DRACO field operations", placeholderLabel: "DRACO footage" },
};

/** The logo, exported for components that want the brand fallback. */
export const brandFallbackImage = LOGO;
