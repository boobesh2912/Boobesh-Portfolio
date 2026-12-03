import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getBooks } from "@/content/books";
import { services } from "@/content/services";

const BASE_URL = "https://boobesh.com";

/*
  Fixed dates, bumped by hand when a page really changes. A lastModified of
  "now" on every build tells crawlers nothing and teaches them to ignore it.
*/
const UPDATED = new Date("2026-11-30");

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  return [
    { url: BASE_URL, lastModified: UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/gari-tech`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/content-marketer-in-chennai`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/best-content-marketing-expert-in-chennai`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/marketing-expert-in-tamil-nadu`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/work/hiring-platform-social`, lastModified: new Date("2026-12-03"), changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE_URL}/services`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: `${BASE_URL}/services/${s.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE_URL}/contact`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE_URL}/press`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/about`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/personal`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.7 },
    ...getBooks().map((book) => ({
      url: `${BASE_URL}/personal/books/${book.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    // posts whose canonical points to another site are left out: the sitemap lists canonical URLs only
    ...posts.filter((post) => !post.canonical).map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
