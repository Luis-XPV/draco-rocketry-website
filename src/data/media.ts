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
}

/** DRACO logo, used as the dependable fallback before real footage exists. */
const LOGO = "/images/logo/draco-logo.jpeg";

import { koeiaAssets } from "@/data/home";

/**
 * Cinematic home-page scene slots. These are the drop-in targets for the
 * Higgsfield-generated motion clips. Until a `video` is added, every scene
 * falls back gracefully to its still render (`image`/`poster`) or, where a
 * scene is fully code-driven, ignores the slot entirely.
 *
 * Fidelity rule: any generated clip MUST preserve Koeia's identity (DRACO
 * lettering, purple gradient, Taíno glyphs, fins, boat tail) or it is rejected.
 */
export const homeSceneMedia: {
  /** Scene 1 — atmospheric shadow-reveal backdrop (optional Veo 3.1 clip). */
  heroShadow: MediaSource;
  /** Scene 5 — exploded → assembled signature clip (Veo 3.1 / Kling 3.0 test). */
  assembly: MediaSource;
  /** Scene 6 — launch / ascent (Veo 3.1, primary cinematic moment). */
  launch: MediaSource;
} = {
  heroShadow: {
    video: undefined, // e.g. "/videos/home/koeia-shadow-reveal.mp4"
    image: koeiaAssets.shadow,
    poster: koeiaAssets.shadow,
    alt: "Koeia high-power rocket emerging from shadow",
    placeholderLabel: "Shadow reveal (Veo 3.1)",
  },
  assembly: {
    video: undefined, // e.g. "/videos/home/koeia-exploded-to-assembled.mp4"
    image: koeiaAssets.assembled,
    poster: koeiaAssets.assembled,
    alt: "Koeia rocket assembling from an exploded view into a flight-ready vehicle",
    placeholderLabel: "Exploded → assembled (Veo 3.1 / Kling 3.0)",
  },
  launch: {
    video: undefined, // e.g. "/videos/home/koeia-launch.mp4"
    image: koeiaAssets.render,
    poster: koeiaAssets.render,
    alt: "Koeia rocket in a vertical, launch-ready configuration",
    placeholderLabel: "Launch / ascent (Veo 3.1)",
  },
};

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
 *  /public/images/heroes (sourced from Hero_section_pictures). Divisions has
 *  no still yet — keeps the cinematic placeholder until one is supplied. */
export const pageMedia: Record<string, MediaSource> = {
  about: { video: undefined, image: "/images/heroes/about.jpg", alt: "DRACO Rocketry Team", placeholderLabel: "Team footage" },
  rockets: { video: undefined, image: "/images/heroes/rockets.jpg", alt: "DRACO rocket on the launch rail", placeholderLabel: "Rocket footage" },
  divisions: { video: undefined, image: undefined, placeholderLabel: "Build footage" },
  team: { video: undefined, image: "/images/heroes/team.jpg", alt: "DRACO Rocketry Team group photo at UPRM", placeholderLabel: "Team footage" },
  sponsors: { video: undefined, image: "/images/heroes/sponsors.jpg", alt: "DRACO mission moment for sponsors", placeholderLabel: "Partnership footage" },
  joinUs: { video: undefined, image: "/images/heroes/join-us.jpg", alt: "DRACO students building together", placeholderLabel: "Workshop footage" },
  contact: { video: undefined, image: "/images/heroes/contact.jpg", alt: "DRACO field operations", placeholderLabel: "DRACO footage" },
};

/** The logo, exported for components that want the brand fallback. */
export const brandFallbackImage = LOGO;
