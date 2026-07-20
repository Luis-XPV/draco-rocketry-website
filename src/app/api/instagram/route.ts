import { NextResponse } from "next/server";
import { fallbackInstagramPosts, type InstagramPost } from "@/data/instagram";

// Cache the upstream response for 1 hour to avoid hammering the Graph API.
export const revalidate = 3600;

interface IgMedia {
  id: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp?: string;
}

/**
 * Returns the two most recent @draco.uprm Instagram posts (newest first).
 * Falls back to static data when credentials are absent or the call fails —
 * never scrapes Instagram. See src/data/instagram.ts for setup.
 */
export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;

  if (!token || !userId) {
    return NextResponse.json({ source: "fallback", posts: fallbackInstagramPosts });
  }

  try {
    const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
    const url = `https://graph.instagram.com/${userId}/media?fields=${fields}&limit=2&access_token=${token}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`Instagram API ${res.status}`);

    const data = (await res.json()) as { data?: IgMedia[] };
    const posts: InstagramPost[] = (data.data ?? []).slice(0, 2).map((m) => ({
      id: m.id,
      mediaUrl: m.media_type === "VIDEO" ? m.thumbnail_url ?? m.media_url ?? "" : m.media_url ?? "",
      permalink: m.permalink,
      caption: m.caption,
      timestamp: m.timestamp,
    }));

    if (!posts.length) {
      return NextResponse.json({ source: "fallback", posts: fallbackInstagramPosts });
    }
    return NextResponse.json({ source: "live", posts });
  } catch (error) {
    return NextResponse.json({
      source: "fallback",
      posts: fallbackInstagramPosts,
      error: error instanceof Error ? error.message : "unknown",
    });
  }
}
