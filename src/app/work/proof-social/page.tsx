import type { Metadata } from "next";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ContactButton from "@/components/ContactButton";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import { AGENCY_ID, PERSON_ID, SITE } from "@/content/entity";

const H1 = "128 posts in 88 days: building a social voice for Proof, a hiring platform";
const TITLE = "128 Posts in 88 Days: A Social Voice for Proof";
const DESCRIPTION =
  "How I wrote and designed 128 LinkedIn and X posts for Proof, a hiring platform's two brands, in 88 days, and what the numbers taught me about content.";
const URL = `${SITE}/work/proof-social`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "article" },
};

const glance = [
  ["128", "posts across four accounts"],
  ["106", "custom images"],
  ["16,131", "impressions and views from my posts"],
  ["262", "LinkedIn clicks on the company brand (4.4% of impressions)"],
  ["429 → 800", "followers on Proof's LinkedIn page while I was posting"],
];

const approach = [
  ["One reader per post.", "Each post spoke to either a fresher trying to get hired or a founder trying to hire. Never both."],
  ["A real problem in the first line.", "I opened with a specific pain: a GitHub profile that shows code but not thinking, a résumé line that says “skilled in…”, an internship that never becomes an offer."],
  ["Proof over advice.", "Wherever I could, I used the platform's own milestones and numbers instead of generic career tips."],
  ["Two voices.", "The company brand spoke to both sides of hiring. The community brand spoke peer to peer, fresher to fresher."],
  ["A custom visual on almost every post.", "106 of the 128 posts had one."],
];

const learned = [
  ["Specific beats clever.", "The posts that earned the most clicks named one concrete student problem. One GitHub post alone drove 35 clicks. Broad takes on AI and careers got reach but few clicks."],
  ["Real numbers are the strongest content.", "A post sharing Proof's actual milestones was its best performer."],
  ["More volume didn't mean more clicks.", "September had the fewest posts but the most clicks per post: 15.6, against about 5 later."],
  ["A small account needs conversation, not just posts.", "An X account with 10 followers can't build reach by posting alone. Replies and reposts from bigger accounts have to come first."],
  ["Set up tracking before the first post.", "No links carried a tracking tag, so I couldn't tie signups to posts. I now set that up first on every project."],
];

const rows = [
  ["Posts", "71", "57"],
  ["Reach of my posts", "11,284", "4,847"],
  ["LinkedIn clicks", "262 (4.4% of impressions)", "37"],
  ["LinkedIn followers", "429 → 800", "137 → 148"],
  ["X followers", "163 → 239", "8 → 10"],
];

export default function CaseStudyPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${URL}#article`,
          headline: H1,
          description: DESCRIPTION,
          url: URL,
          mainEntityOfPage: URL,
          inLanguage: "en-IN",
          image: `${SITE}/opengraph-image`,
          datePublished: "2026-12-03T09:00:00+05:30",
          dateModified: "2026-12-03T09:00:00+05:30",
          author: { "@id": PERSON_ID },
          publisher: { "@id": PERSON_ID },
          about: { "@id": AGENCY_ID },
          keywords: "Proof, LinkedIn, X, content strategy, startups, case study",
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Boobesh AG", url: SITE },
          { name: "Gari Tech", url: `${SITE}/gari-tech` },
          { name: "Proof social media case study", url: URL },
        ])}
      />
      <NavBar />
      <main className="flex-1">
        <article className="px-4 pb-24 pt-16 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="font-hand text-2xl text-coral-deep">case study</p>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">{H1}</h1>

            <dl className="mt-8 grid gap-x-6 gap-y-3 rounded-2xl border border-line bg-paper p-6 font-body text-[15px] sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold text-ink-soft">Client</dt>
              <dd className="text-ink">Proof, a hiring platform for freshers and startups</dd>
              <dt className="font-semibold text-ink-soft">My role</dt>
              <dd className="text-ink">Content strategy, writing and design, run through Gari Tech</dd>
              <dt className="font-semibold text-ink-soft">Channels</dt>
              <dd className="text-ink">LinkedIn and X, for the company brand and its community brand</dd>
              <dt className="font-semibold text-ink-soft">Period</dt>
              <dd className="text-ink">4 September to 30 November 2026</dd>
              <dt className="font-semibold text-ink-soft">Tags</dt>
              <dd className="text-ink">LinkedIn, X, Content strategy, Startups</dd>
            </dl>

            <figure className="mt-8 rounded-3xl border-2 border-ink bg-butter p-6 text-[#241a05] shadow-[6px_6px_0_var(--ink)] sm:p-8">
              <p aria-hidden className="font-display text-5xl leading-none">&ldquo;</p>
              <blockquote className="-mt-2 font-display text-xl font-semibold leading-snug sm:text-2xl">
                Boobesh managed our content across LinkedIn and X, and the content he created for our LinkedIn page
                drove real engagement. He&rsquo;s genuinely good with ideas.
              </blockquote>
              <figcaption className="mt-4 font-body text-sm font-bold">
                Radhakrishnan Selvaraj (RK), Founder, Proof
              </figcaption>
            </figure>

            <h2 className="mt-14 font-display text-2xl font-semibold text-ink">At a glance</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {glance.map(([n, l]) => (
                <li key={n} className="rounded-2xl border border-line bg-paper p-5">
                  <p className="font-display text-3xl font-semibold text-ink">{n}</p>
                  <p className="mt-1 font-body text-[14px] leading-relaxed text-ink-soft">{l}</p>
                </li>
              ))}
            </ul>

            <h2 className="mt-14 font-display text-2xl font-semibold text-ink">The challenge</h2>
            <p className="mt-4 font-body text-[16px] leading-[1.8] text-ink-soft">
              Proof&rsquo;s founder was writing most of the posts himself, alongside a small team. The Proof page posted
              often, but each post reached few people. The X account had about 160 followers, and the community
              brand&rsquo;s X account had 7 posts.
            </p>
            <p className="mt-4 font-body text-[16px] leading-[1.8] text-ink-soft">
              The brief was to give both brands a steady voice that students and freshers would stop for, and to
              turn that attention into visits to the platform. The posts also had to speak to the founders and
              hiring managers on the other side of the marketplace.
            </p>

            <h2 className="mt-14 font-display text-2xl font-semibold text-ink">My approach</h2>
            <ul className="mt-5 space-y-3 font-body text-[16px] leading-[1.7] text-ink-soft">
              {approach.map(([b, t]) => (
                <li key={b} className="border-l-2 border-line pl-4">
                  <strong className="text-ink">{b}</strong> {t}
                </li>
              ))}
            </ul>

            <h2 className="mt-14 font-display text-2xl font-semibold text-ink">What I did</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 font-body text-[16px] leading-[1.7] text-ink-soft">
              <li>
                Wrote, designed and posted 128 posts: 71 for the company brand (39 LinkedIn, 32 X) and 57 for the
                community brand (27 LinkedIn, 30 X).
              </li>
              <li>
                Started on Proof&rsquo;s LinkedIn page alone. Added both X accounts and the community LinkedIn
                page in October, then ran all four in parallel.
              </li>
              <li>Logged every post and checked the analytics to see what worked.</li>
              <li>Took one two-week pause in late October and early November, then resumed on all four accounts.</li>
            </ul>

            <h2 className="mt-14 font-display text-2xl font-semibold text-ink">Results</h2>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[30rem] border-collapse text-left font-body text-[15px]">
                <caption className="sr-only">Results for the company brand and the community brand</caption>
                <thead className="bg-cream-deep text-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold"><span className="sr-only">Measure</span></th>
                    <th scope="col" className="px-4 py-3 font-semibold">Company brand</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Community brand</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  {rows.map(([a, b, c]) => (
                    <tr key={a} className="border-t border-line">
                      <th scope="row" className="px-4 py-3 font-semibold text-ink">{a}</th>
                      <td className="px-4 py-3">{b}</td>
                      <td className="px-4 py-3">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-6 list-disc space-y-2 pl-5 font-body text-[16px] leading-[1.7] text-ink-soft">
              <li><strong className="text-ink">7.7% engagement rate</strong> on Proof&rsquo;s LinkedIn posts.</li>
              <li>
                <strong className="text-ink">The best single post reached 1,489 people.</strong> It was a text-only
                post about a frustration every fresher shared.
              </li>
              <li>
                <strong className="text-ink">The Proof page&rsquo;s best post (612 impressions)</strong> shared the
                platform&rsquo;s real milestones.
              </li>
              <li>Follower counts are for the whole page, so they include growth from the team&rsquo;s own posts too.</li>
              <li>
                Over the same months Proof grew from about 2,660 accounts to about 3,480. Content was one of
                several channels.
              </li>
            </ul>

            <h2 className="mt-14 font-display text-2xl font-semibold text-ink">What I learned</h2>
            <ol className="mt-5 space-y-4 font-body text-[16px] leading-[1.7] text-ink-soft">
              {learned.map(([b, t], i) => (
                <li key={b} className="flex gap-4">
                  <span className="font-display text-xl font-semibold text-coral-deep">{i + 1}</span>
                  <span>
                    <strong className="text-ink">{b}</strong> {t}
                  </span>
                </li>
              ))}
            </ol>

            <h2 className="mt-14 font-display text-2xl font-semibold text-ink">Work with me</h2>
            <p className="mt-4 font-body text-[16px] leading-[1.8] text-ink-soft">
              I plan, write and design LinkedIn and X content for founders and startups through{" "}
              <Link href="/gari-tech" className="text-coral-deep underline">Gari Tech</Link>. See the{" "}
              <Link href="/services/personal-branding-for-founders-in-chennai" className="text-coral-deep underline">
                personal branding and LinkedIn service
              </Link>{" "}
              or <a href="https://garitech.co.in" className="text-coral-deep underline">get in touch</a>.
            </p>
            <div className="mt-6">
              <ContactButton className="rounded-full bg-ink px-7 py-3.5 font-body text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5">
                start a conversation
              </ContactButton>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
