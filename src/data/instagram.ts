/**
 * Instagram "Follow Us" data (Scene 6).
 *
 * Live data is served by /api/instagram via the Instagram Graph API. When
 * credentials are not configured, the route returns this static fallback so the
 * scene never looks broken.
 *
 * TODO (connect live Instagram):
 *   1. Create a Meta app + connect the @draco.uprm Instagram account.
 *   2. Set env vars in Vercel (and .env.local):
 *        INSTAGRAM_ACCESS_TOKEN=<long-lived token>
 *        INSTAGRAM_USER_ID=<ig business/creator user id>
 *   3. /api/instagram will then return the 2 most recent posts automatically
 *      (newest first → rendered left, second → right), cached for 1 hour.
 */
export interface InstagramPost {
  id: string;
  mediaUrl: string;
  permalink: string;
  caption?: string;
  timestamp?: string;
}

export const INSTAGRAM_PROFILE =
  "https://www.instagram.com/draco.uprm?igsh=MW93aGw1c3V4bXZi";

/** Shown when INSTAGRAM_ACCESS_TOKEN / INSTAGRAM_USER_ID are not set.
 *  Both permalinks point at real @draco.uprm posts — Instagram's official
 *  `{permalink}embed/` endpoint renders the full post card client-side, no
 *  scraping or token needed. Once credentials are configured the API route
 *  overrides these with the two most recent posts automatically. */
export const fallbackInstagramPosts: InstagramPost[] = [
  {
    id: "fallback-newest",
    mediaUrl: "",
    permalink: "https://www.instagram.com/p/DZLNAugmbDj/",
    caption: "DRACO's Internships & Co-op 2026",
  },
  {
    id: "fallback-second",
    mediaUrl: "",
    permalink: "https://www.instagram.com/p/DYsF5Q_DneA/",
    caption: "We are recruiting — 2026-27",
  },
];
