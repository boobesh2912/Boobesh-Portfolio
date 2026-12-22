import snapshot from "../../content/linkedin-posts.json";

/*
  The latest four LinkedIn posts. When APIFY_TOKEN is set on Vercel, the page
  asks Apify's LinkedIn posts scraper for the newest four and caches the answer
  for six hours. If the token is missing or the call fails for any reason, the
  committed snapshot in content/linkedin-posts.json is shown instead, so the
  section never breaks.
*/
export type LinkedInPost = { url: string; text: string; postedAt: string; reactions: number };

const PROFILE = "https://www.linkedin.com/in/boobesh2912/";
const ACTOR = "harvestapi~linkedin-profile-posts";

type Item = Record<string, unknown>;

function pick(o: Item, ...keys: string[]) {
  for (const k of keys) if (o[k] != null) return o[k];
  return undefined;
}

function toPost(it: Item): LinkedInPost | null {
  const text = String(pick(it, "content", "text", "postText") ?? "").trim();
  const url = String(pick(it, "linkedinUrl", "url", "postUrl") ?? "");
  if (!text || !url.includes("linkedin.com")) return null;
  const posted = pick(it, "postedAt", "postedAtISO", "date") as unknown;
  let iso = "";
  if (posted && typeof posted === "object") {
    const p = posted as Item;
    iso = String(p.date ?? p.timestamp ?? "");
  } else if (posted != null) iso = String(posted);
  const d = new Date(/^\d+$/.test(iso) ? Number(iso) : iso);
  const eng = (pick(it, "engagement") ?? {}) as Item;
  const reactions = Number(eng.likes ?? pick(it, "likes", "numLikes", "reactions") ?? 0) || 0;
  return {
    url: url.split("?")[0],
    text,
    postedAt: Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString(),
    reactions,
  };
}

export async function getLatestLinkedInPosts(count = 4): Promise<{ posts: LinkedInPost[]; live: boolean }> {
  const fallback = (snapshot.posts as LinkedInPost[]).slice(0, count);
  const token = process.env.APIFY_TOKEN;
  if (!token) return { posts: fallback, live: false };
  try {
    const res = await fetch(
      `https://api.apify.com/v2/acts/${ACTOR}/run-sync-get-dataset-items?timeout=60`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ targetUrls: [PROFILE], maxPosts: count + 2, includeReposts: false, includeQuotePosts: false }),
        next: { revalidate: 21600 },
      }
    );
    if (!res.ok) return { posts: fallback, live: false };
    const items = (await res.json()) as Item[];
    const posts = items
      .map(toPost)
      .filter((p): p is LinkedInPost => p !== null)
      .sort((a, b) => (a.postedAt < b.postedAt ? 1 : -1))
      .slice(0, count);
    return posts.length === count ? { posts, live: true } : { posts: fallback, live: false };
  } catch {
    return { posts: fallback, live: false };
  }
}
