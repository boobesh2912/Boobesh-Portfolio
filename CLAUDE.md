@AGENTS.md

# SEO checklist for every new blog post

Follow this every time a post is written or published for boobesh.com.

- **Slug:** short, lowercase, keyword first, no dates.
- **Title:** 50 to 60 characters, main keyword near the start. The site adds " | Boobesh AG" to post titles, so keep the title itself near 45 to 50 characters.
- **Meta description (`excerpt`):** 140 to 160 characters, with a reason to click.
- **One H1** (the title). Use H2s phrased as the questions people search.
- **Main keyword in the first 100 words.**
- **FAQ section:** an H2 called "Frequently asked questions" with 4 to 6 real questions, each as an H3 or as a bold line ending in a question mark. FAQPage schema is generated from it automatically (`src/lib/faq-from-markdown.ts`).
- **Links:** at least 3 internal links to related posts and 1 link to a relevant service page or /gari-tech. Descriptive anchor text, never "click here".
- **Images:** descriptive alt text on every image.
- **No duplicates:** before writing, check the idea does not duplicate an existing post on boobesh.com or on garitech.co.in. How-to guides for businesses belong on garitech.co.in. Personal story and opinion posts belong on boobesh.com.
- **Sitemap:** posts are added automatically. `date` is the publish date; add `updated: "YYYY-MM-DD"` to the front matter whenever a post is meaningfully edited, which sets `dateModified` and the sitemap `lastmod`.
- **Other places to update:** add the post to `public/llms.txt`.
- **Style rules:** no em dashes, no invented facts, no hidden text or keyword stuffing.
