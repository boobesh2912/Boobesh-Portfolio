import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { PERSON_ID, SITE } from "@/content/entity";
import { BATCH, RAZORPAY_PAGE_LINK, INTERNSHIPS, RECORDED_ANSWER } from "@/content/internship";
import StickyCta from "./StickyCta";
import KitMock from "./KitMock";

const TITLE = "Get Noticed for Internships: Live Batch, 18 Dec 2026";
const DESCRIPTION =
  "A live 2-hour online session on 18 December 2026: fix your resume, write messages that get replies and get shortlisted. 25 seats, ₹299. By Boobesh AG.";
const URL = `${SITE}/internship`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const gets = [
  "A 2-hour live session: how to get noticed and shortlisted",
  "Fix your resume so the useful part is seen first",
  "Application messages and emails that sound like a person",
  "A list of internship openings I've checked",
  "An application tracker",
  "7 days in a WhatsApp group: you apply, I give feedback",
];

const modules = [
  { mins: 15, title: "How internships actually get filled", body: "What a hiring manager sees in the first 10 seconds, and why most applications are never opened." },
  { mins: 20, title: "Fix your resume live", body: "Put the useful part first, cut the filler, and turn \u201cskilled in\u2026\u201d into proof." },
  { mins: 25, title: "The message framework: hook, proof, ask", body: "One specific line about them, one small thing you have done, one easy ask. We write real messages and emails together." },
  { mins: 20, title: "Where to find openings, and which companies to aim at", body: "Startups, agencies, product companies and MNCs: how each one hires interns, and how to reach the person who decides." },
  { mins: 10, title: "Spot internship scams and fake certificates", body: "The red flags, what a real internship offers and what to do if you are asked to pay." },
  { mins: 10, title: "Follow up and track", body: "When to follow up, what to say, and how to use the application tracker so nothing slips." },
  { mins: 20, title: "Questions and live fixes", body: "Bring your resume or a message. We fix some of them on screen." },
];

const testimonials = [
  {
    name: "Tanushree B",
    text: "I started with 0% knowledge in this domain, but by the end, I was able to confidently build a full-fledged website using WordPress and understand the basics of SEO. Huge thanks to the GARI TECH team for providing such a valuable learning opportunity. You truly lived up to your motto, \u201cLet\u2019s grow together.\u201d",
  },
  {
    name: "Swetha S",
    text: "The sessions were clear and practical, and I finally understood how to make a website on my own without using those codes. I used to feel confused sometimes when using code, but now I feel confident to try real projects. Thank you to the team for such a nice experience.",
  },
  { name: "Kevin G P", text: "Excellent and detailed explanation." },
];

const faq = [
  { q: "I have no experience. Can I join?", a: "Yes. We start with what you have." },
  ...(RECORDED_ANSWER ? [{ q: "Is it recorded?", a: RECORDED_ANSWER }] : []),
  { q: "Is an internship guaranteed?", a: "No." },
  {
    q: "Can I get a refund or transfer my seat?",
    a: `No. Once payment is done, it is not refundable and not transferable. The one exception is if I cancel the workshop: if fewer than ${BATCH.minBookings} people book by ${BATCH.cancelDeadline}, I cancel and refund in full.`,
  },
  { q: "Who gets the free kit?", a: `The first ${BATCH.bonusSeats} people who pay. It arrives by ${BATCH.bonusBy}.` },
  { q: "How do I pay?", a: "Pay by UPI or card through Razorpay. The payment page shows Gari Tech as the seller." },
  {
    q: "What if you cancel the workshop?",
    a: `If fewer than ${BATCH.minBookings} people book by ${BATCH.cancelDeadline}, I cancel and refund in full.`,
  },
  { q: "When do I get access?", a: "You'll get the WhatsApp group link within 24 hours of payment." },
];

function Cta({ children, id, className = "" }: { children: React.ReactNode; id?: string; className?: string }) {
  return (
    <a
      id={id}
      href={RAZORPAY_PAGE_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block rounded-full bg-coral-deep px-8 py-4 text-center font-body text-base font-bold text-[#fff8ec] cta-glow ${className}`}
    >
      {children}
    </a>
  );
}

export default function InternshipPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: "Get noticed and shortlisted for internships: live online batch",
          description: DESCRIPTION,
          startDate: BATCH.startISO,
          endDate: BATCH.endISO,
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: { "@type": "VirtualLocation", url: URL },
          maximumAttendeeCapacity: BATCH.seats,
          organizer: { "@id": PERSON_ID },
          performer: { "@id": PERSON_ID },
          offers: { "@type": "Offer", url: URL, price: String(BATCH.price), priceCurrency: "INR" },
        }}
      />
      <JsonLd data={faqSchema(faq)} />

      <header className="px-4 pt-5 sm:px-8">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link href="/" className="font-display text-lg font-semibold text-ink">
            boobesh<span className="text-coral">.</span>
          </Link>
        </div>
      </header>

      <main className="pb-28 md:pb-0">
        {/* hero */}
        <section className="bg-aurora px-4 pb-16 pt-10 sm:px-8 sm:pt-16">
          <div className="mx-auto max-w-3xl">
            <p className="inline-block rounded-full border border-coral-deep/40 bg-coral/10 px-4 py-1.5 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-coral-deep">
              <span aria-hidden className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-[#c4242b] motion-reduce:animate-none" />
              One live batch. {BATCH.date}. No repeat.
            </p>
            <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.05] text-ink sm:text-6xl">
              Sent application after application. Heard nothing back?
            </h1>
            <p className="mt-5 max-w-xl font-body text-[18px] leading-[1.7] text-ink-soft">
              Stop guessing. Learn what gets an intern noticed, from someone who has done {INTERNSHIPS} internships
              and now hires interns.
            </p>
            <div className="mt-8">
              <Cta id="hero-cta" className="w-full sm:w-auto">
                Book my seat for ₹{BATCH.price}
              </Cta>
              <p className="mt-3 font-body text-sm font-semibold text-ink-soft">
                Only {BATCH.seats} seats. Online. {BATCH.time}.
              </p>
              <p className="mt-1 font-body text-[13px] text-ink-soft">
                Pay by UPI or card through Razorpay. First {BATCH.bonusSeats} also get a free Portfolio Website Kit.
              </p>
              <p className="mt-1 font-body text-[12px] text-ink-soft">
                Once paid, seats are non-refundable and non-transferable.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Date", "18 Dec 2026"],
                ["Time", BATCH.time],
                ["Where", "Online, live"],
                ["Seats", `Only ${BATCH.seats}`],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-line bg-paper/80 px-4 py-3">
                  <dt className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-ink-soft">{k}</dt>
                  <dd className="mt-0.5 font-display text-lg font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* problem */}
        <section className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Silence is the worst reply.
            </h2>
            <div className="mt-5 space-y-4 font-body text-[17px] leading-[1.8] text-ink-soft">
              <p>
                You copy a resume template. You type &ldquo;Dear Sir/Madam, I am interested&rdquo;. You hit send.
                Nothing. So you send 20 more of the same.
              </p>
              <p className="font-semibold text-ink">More applications won&rsquo;t fix a message nobody wants to open.</p>
              <p>
                Apply the same way next week and you will get the same silence. The only thing that changes is how
                many weeks you spent on it.
              </p>
            </div>
          </div>
        </section>

        {/* before / after: an example, labelled as one */}
        <section className="px-4 pb-14 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Same person. Two messages.
            </h2>
            <p className="mt-2 font-body text-sm text-ink-soft">An example of the kind of fix we work on. Not a real client.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-coral/50 bg-coral/10 p-5">
                <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-coral-deep">Gets ignored</p>
                <p className="mt-3 font-body text-[15px] leading-[1.7] text-ink">
                  Dear Sir/Madam,
                  <br />
                  I am interested in the internship. Please find my resume attached. I am hardworking and a quick learner.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-ink bg-paper p-5 shadow-[4px_4px_0_var(--ink)]">
                <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-sage-deep">Gets opened</p>
                <p className="mt-3 font-body text-[15px] leading-[1.7] text-ink">
                  Hi [Name], I read your post about [one specific thing]. I built [one small project] for a similar
                  problem. Can I send you a 2-minute summary?
                </p>
              </div>
            </div>
            <p className="mt-4 font-body text-[15px] leading-[1.7] text-ink-soft">
              The difference is not talent. It is one specific line, written for one person.
            </p>
          </div>
        </section>

        {/* why me */}
        <section className="border-y border-line bg-cream-deep/50 px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- static file in /public */}
              <img
                src="/shots/boobesh.webp"
                alt="Boobesh AG, who runs the workshop"
                width={560}
                height={660}
                loading="lazy"
                className="h-24 w-24 shrink-0 rotate-[-3deg] rounded-2xl border-2 border-ink object-cover object-top shadow-[4px_4px_0_var(--ink)] sm:h-32 sm:w-32"
              />
              <div>
                <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-coral-deep">your trainer</p>
                <p className="font-display text-xl font-semibold text-ink">Boobesh AG</p>
                <a
                  href="https://www.linkedin.com/in/boobesh2912"
                  target="_blank"
                  rel="me noopener"
                  className="font-body text-sm font-semibold text-coral-deep underline"
                >
                  See my work on LinkedIn
                </a>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- static file in /public */}
            <img
              src="/internship/linkedin-profile-boobesh.webp"
              alt="Boobesh AG's LinkedIn profile: Content Marketer and founder of Gari Tech, with 5,438 followers and 500+ connections"
              width={1000}
              height={808}
              loading="lazy"
              className="mt-6 w-full rounded-2xl border border-line shadow-[0_10px_30px_rgba(23,20,15,0.12)]"
            />
            <h2 className="mt-8 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              I&rsquo;ve been on both sides of that inbox.
            </h2>
            <ul className="mt-6 space-y-3 font-body text-[17px] leading-[1.7] text-ink">
              <li className="flex gap-3">
                <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral" />
                {INTERNSHIPS} internships in 4 years, including at an MNC
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral" />
                I run my own business,{" "}
                <a href="https://garitech.co.in" className="font-semibold underline">Gari Tech</a>
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral" />
                I have interns working with me, so I know what makes me say yes or skip
              </li>
            </ul>
            <p className="mt-6 font-hand text-2xl text-coral-deep">No theory. What I did, and what I look for.</p>
          </div>
        </section>

        {/* curriculum */}
        <section className="px-4 pb-14 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              What we cover in the 2 hours
            </h2>
            <p className="mt-3 font-body text-[17px] leading-[1.7] text-ink-soft">
              Five steps get an intern from silence to shortlisted. We build every one of them live.
            </p>
            <ol className="mt-5 flex flex-wrap gap-2 font-body text-[13px] font-bold text-ink">
              {["Pick targets", "Fix the resume", "Send a specific message", "Follow up", "Track and repeat"].map((s, i) => (
                <li key={s} className="rounded-full border border-line bg-paper px-3 py-1.5">
                  <span className="mr-1.5 text-coral-deep">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <ol className="mt-8 space-y-3">
              {modules.map((m) => (
                <li key={m.title} className="rounded-2xl border border-line bg-paper p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold leading-snug text-ink">{m.title}</h3>
                    <span className="shrink-0 rounded-full bg-butter px-2.5 py-1 font-body text-[11px] font-bold text-[#241a05]">
                      {m.mins} min
                    </span>
                  </div>
                  <p className="mt-1.5 font-body text-[15px] leading-[1.7] text-ink-soft">{m.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* what you get */}
        <section className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">What you get</h2>
            <ol className="mt-6 space-y-3">
              {gets.map((g, i) => (
                <li
                  key={g}
                  className="flex items-start gap-4 rounded-2xl border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_var(--ink)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-butter font-display text-lg font-bold text-[#241a05]">
                    {i + 1}
                  </span>
                  <span className="pt-1 font-body text-[16px] font-semibold leading-snug text-ink">{g}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Cta className="w-full sm:w-auto">Book my seat for ₹{BATCH.price}</Cta>
            </div>
          </div>
        </section>

        {/* testimonials: real words from people who said they can be posted with their name */}
        <section className="border-y border-line bg-cream-deep/50 px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              People I&rsquo;ve taught say it best
            </h2>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[15px] text-ink-soft">
              <span aria-label="5 out of 5 stars" className="text-xl tracking-widest text-butter">★★★★★</span>
              <span>
                <strong className="text-ink">4.8 out of 5</strong> from 13 attendees of my LinkedIn webinar, January 2026
              </span>
            </p>
            <p className="mt-1 font-body text-sm text-ink-soft">The notes below are shared with the writers&rsquo; permission, with their names.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.name} className="flex flex-col rounded-2xl border-2 border-ink bg-paper p-5 shadow-[4px_4px_0_var(--ink)]">
                  <p aria-label="Rated Excellent, 5 out of 5 stars" className="text-lg tracking-widest text-butter">★★★★★</p>
                  <blockquote className="mt-2 flex-1 font-body text-[15px] leading-[1.75] text-ink">&ldquo;{t.text}&rdquo;</blockquote>
                  <figcaption className="mt-4 border-t border-line pt-3 font-body text-sm font-semibold text-ink">{t.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* bonus */}
        <section className="px-4 pb-14 sm:px-8">
          <div className="relative mx-auto max-w-3xl rounded-3xl border-2 border-dashed border-coral-deep bg-coral/10 p-7 sm:p-9">
            <span className="absolute -top-3 left-6 rotate-[-2deg] rounded-md bg-butter px-3 py-1 font-hand text-xl font-semibold text-[#241a05]">
              bonus
            </span>
            <KitMock />
            <h2 className="mt-6 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              First {BATCH.bonusSeats} get a free Portfolio Website Kit.
            </h2>
            <p className="mt-3 font-body text-[17px] leading-[1.7] text-ink-soft">
              A resume says you can do it. A portfolio shows it.
            </p>
            <ul className="mt-5 space-y-2.5 font-body text-[16px] leading-[1.6] text-ink">
              <li className="flex gap-3"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral-deep" />Ready-to-edit portfolio website template</li>
              <li className="flex gap-3"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral-deep" />AI prompts to make it yours</li>
              <li className="flex gap-3"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral-deep" />Step-by-step guide to put it online for free</li>
            </ul>
            <p className="mt-5 font-body text-[13px] font-semibold text-ink-soft">
              For the first {BATCH.bonusSeats} successful payments. Sent after the live session, by {BATCH.bonusBy}.
            </p>
            <div className="mt-6">
              <Cta className="w-full sm:w-auto">Book my seat for ₹{BATCH.price}</Cta>
            </div>
          </div>
        </section>

        {/* who it's for */}
        <section className="px-4 pb-14 sm:px-8">
          <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-sage/50 bg-sage/10 p-6">
              <h2 className="font-display text-xl font-semibold text-ink">For you if</h2>
              <p className="mt-2 font-body text-[16px] leading-[1.7] text-ink-soft">
                You want an internship and are ready to apply that same week.
              </p>
            </div>
            <div className="rounded-2xl border border-coral/50 bg-coral/10 p-6">
              <h2 className="font-display text-xl font-semibold text-ink">Not for you if</h2>
              <p className="mt-2 font-body text-[16px] leading-[1.7] text-ink-soft">
                You want someone to apply for you, or a guaranteed offer.
              </p>
            </div>
          </div>
        </section>

        {/* what happens next */}
        <section className="px-4 pb-14 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              What happens after you pay
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["Pay in a minute", "UPI or card through Razorpay. The payment page shows Gari Tech as the seller."],
                ["Join the group", "You'll get the WhatsApp group link within 24 hours of payment."],
                [`Be live on ${BATCH.date}`, `${BATCH.time}, online, 2 hours. Then 7 days of feedback while you apply.`],
              ].map(([t, d], i) => (
                <li key={t} className="rounded-2xl border border-line bg-paper p-5">
                  <span className="font-display text-2xl font-semibold text-coral-deep">{i + 1}</span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">{t}</h3>
                  <p className="mt-1 font-body text-[15px] leading-relaxed text-ink-soft">{d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 font-body text-sm text-ink-soft">
              Once payment is done, it is not refundable or transferable. The one exception: if fewer than{" "}
              {BATCH.minBookings} people book by {BATCH.cancelDeadline}, I cancel and refund in full.
            </p>
          </div>
        </section>

        {/* honest line */}
        <section className="px-4 pb-14 sm:px-8">
          <div className="mx-auto max-w-3xl rounded-3xl border-2 border-ink bg-butter p-7 text-[#241a05] shadow-[6px_6px_0_var(--ink)]">
            <p className="font-hand text-3xl">the honest line</p>
            <p className="mt-2 font-display text-xl font-semibold leading-snug sm:text-2xl">
              I won&rsquo;t promise you an internship. Nobody honestly can. I promise you a sharper resume, better
              messages and real feedback while you apply.
            </p>
          </div>
        </section>

        {/* final cta */}
        <section className="theme-ink px-4 py-16 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              First batch. Last batch.
            </h2>
            <p className="mx-auto mt-4 max-w-md font-body text-[17px] leading-[1.8] text-ink-soft">
              I&rsquo;m running this live once, on 18 December. I&rsquo;m not repeating it. {BATCH.seats} seats. When
              they&rsquo;re gone, booking closes.
            </p>
            <p className="mx-auto mt-3 max-w-md font-body text-[15px] font-semibold text-butter">
              The free Portfolio Website Kit goes to the first {BATCH.bonusSeats} who pay.
            </p>
            <div className="mt-8">
              <Cta className="w-full !bg-[#ff9470] !text-[#17140f] sm:w-auto">Take my seat for ₹{BATCH.price}</Cta>
            </div>
          </div>
        </section>

        {/* faq */}
        <section className="px-4 py-16 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">Questions</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {faq.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden className="mt-1 text-coral transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 font-body text-[16px] leading-[1.7] text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-10 font-body text-sm text-ink-soft">
              Run by <Link href="/about" className="font-semibold text-coral-deep underline">Boobesh AG</Link>, founder
              of <a href="https://garitech.co.in" className="font-semibold text-coral-deep underline">Gari Tech</a>.
            </p>
          </div>
        </section>
      </main>

      <StickyCta href={RAZORPAY_PAGE_LINK} price={BATCH.price} />
    </>
  );
}
