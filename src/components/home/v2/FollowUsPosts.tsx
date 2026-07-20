"use client";

import { useEffect, useState } from "react";
import { fallbackInstagramPosts, type InstagramPost } from "@/data/instagram";
import { cn } from "@/lib/utils";

/**
 * Renders the two most recent @draco.uprm Instagram posts (newest left).
 * Fetches /api/instagram — live when INSTAGRAM_ACCESS_TOKEN / INSTAGRAM_USER_ID
 * are set, otherwise the static fallback from data/instagram.ts. Each post is
 * rendered with Instagram's official `{permalink}embed/` iframe so the full
 * IG card UI (header, media, like/share row, caption) shows without any
 * scraping or auth required client-side.
 */
export function FollowUsPosts({ className, only }: { className?: string; only?: number }) {
  const [posts, setPosts] = useState<InstagramPost[]>(fallbackInstagramPosts);

  useEffect(() => {
    let active = true;
    fetch("/api/instagram")
      .then((r) => r.json())
      .then((d: { posts?: InstagramPost[] }) => {
        if (active && d.posts?.length) setPosts(d.posts.slice(0, 2));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const shown = typeof only === "number" ? posts.slice(only, only + 1) : posts.slice(0, 2);

  return (
    <div className={cn(typeof only === "number" ? "block" : "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5", className)}>
      {shown.map((p) => (
        <div key={p.id} className="overflow-hidden rounded-xl bg-ink-900 shadow-2xl shadow-black/40">
          <iframe
            src={toEmbedUrl(p.permalink)}
            title={p.caption ?? "DRACO Rocketry Instagram post"}
            className="block h-[58vh] max-h-[32rem] w-full"
            scrolling="no"
            loading="lazy"
            allow="encrypted-media"
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}

/** Convert an Instagram permalink like `…/p/abc123/?…` into the dark-themed
 *  embed URL. `theme=dark` is the same param Instagram's own oEmbed widget
 *  passes when the host page is in dark mode — keeps the card on a dark
 *  background instead of the default white. */
function toEmbedUrl(permalink: string): string {
  try {
    const u = new URL(permalink);
    const path = u.pathname.endsWith("/") ? u.pathname : `${u.pathname}/`;
    return `${u.origin}${path}embed/?cr=1&theme=dark`;
  } catch {
    return permalink;
  }
}
