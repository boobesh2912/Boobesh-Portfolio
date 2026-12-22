import { format } from "date-fns";
import Reveal from "@/components/Reveal";
import { getLatestLinkedInPosts } from "@/lib/linkedin";
import { LINKEDIN } from "@/content/entity";

function excerpt(text: string, max = 230) {
  const clean = text.replace(/#\w+/g, "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

/* My four latest LinkedIn posts, refreshed on their own. */
export default async function LinkedInPosts() {
  const { posts, live } = await getLatestLinkedInPosts(4);
  return (
    <section id="linkedin" className="bg-halftone px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-hand text-2xl text-coral-deep">fresh off LinkedIn</p>
          <h2 className="mt-1 max-w-2xl font-display text-3xl font-semibold leading-[1.15] text-ink sm:text-4xl">
            What I posted lately.
          </h2>
          <p className="mt-3 max-w-xl font-body text-[16px] leading-[1.7] text-ink-soft">
            {live ? "My last four posts, straight from LinkedIn. This list updates itself as I post." : "Four of my recent posts from LinkedIn."}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p, i) => (
            <Reveal key={p.url} delay={0.06 * i}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border-2 border-ink bg-paper p-5 shadow-[4px_4px_0_var(--ink)] transition-all hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[7px_7px_0_var(--coral)]"
              >
                <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                  {format(new Date(p.postedAt), "d MMM yyyy")}
                </p>
                <p className="mt-3 flex-1 font-body text-[14.5px] leading-[1.7] text-ink">{excerpt(p.text)}</p>
                <p className="mt-4 flex items-center justify-between font-body text-[13px] font-bold text-coral-deep">
                  <span>
                    read on LinkedIn <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                  {p.reactions > 0 && <span className="text-ink-soft">{p.reactions} reactions</span>}
                </p>
              </a>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 font-body text-sm text-ink-soft">
          <a href={LINKEDIN} target="_blank" rel="me noopener noreferrer" className="font-semibold text-coral-deep underline">
            Follow Boobesh AG on LinkedIn
          </a>{" "}
          for the rest.
        </p>
      </div>
    </section>
  );
}
