import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import readingTime from "reading-time";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  /* optional search-result title and description; the visible title and excerpt stay as written */
  seoTitle?: string;
  seoDescription?: string;
  /* set when the same article lives on another site and that URL should get the credit */
  canonical?: string;
  date: string;
  /* last real edit, from `updated` in the front matter; falls back to date */
  updated: string;
  tags: string[];
  readingTime: string;
  thumbnail: string;
  thumbnailAlt: string;
};

export type Post = PostMeta & {
  html: string;
  markdown: string;
  video?: { src: string; poster: string; label: string };
};

function readSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getAllPosts(): PostMeta[] {
  const slugs = readSlugs();

  const posts = slugs.map((slug) => {
    const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.md`), "utf8");
    const { data, content } = matter(raw);
    return {
      slug,
      title: data.title as string,
      excerpt: data.excerpt as string,
      seoTitle: data.seoTitle as string | undefined,
      seoDescription: data.seoDescription as string | undefined,
      canonical: data.canonical as string | undefined,
      date: data.date as string,
      updated: ((data.updated as string) ?? (data.date as string)),
      tags: (data.tags as string[]) ?? [],
      readingTime: readingTime(content).text,
      thumbnail: (data.thumbnail as string) ?? "",
      thumbnailAlt: (data.thumbnailAlt as string) ?? (data.title as string),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(remarkHtml).process(content);

  return {
    slug,
    title: data.title as string,
    excerpt: data.excerpt as string,
    seoTitle: data.seoTitle as string | undefined,
    seoDescription: data.seoDescription as string | undefined,
    canonical: data.canonical as string | undefined,
    date: data.date as string,
    updated: ((data.updated as string) ?? (data.date as string)),
    tags: (data.tags as string[]) ?? [],
    readingTime: readingTime(content).text,
    thumbnail: (data.thumbnail as string) ?? "",
    thumbnailAlt: (data.thumbnailAlt as string) ?? (data.title as string),
    markdown: content,
    html: processed.toString(),
    ...(data.video
      ? {
          video: {
            src: data.video as string,
            poster: (data.videoPoster as string) ?? "",
            label: (data.videoLabel as string) ?? "Video",
          },
        }
      : {}),
  };
}

export function getAllSlugs(): string[] {
  return readSlugs();
}
