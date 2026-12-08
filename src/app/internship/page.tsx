import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { PERSON_ID, SITE } from "@/content/entity";
import { BATCH, FORM_LINK, INTERNSHIPS, RECORDED_ANSWER } from "@/content/internship";
import StickyCta from "./StickyCta";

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

const faq = [
  { q: "I have no experience. Can I join?", a: "Yes. We start with what you have." },
  ...(RECORDED_ANSWER ? [{ q: "Is it recorded?", a: RECORDED_ANSWER }] : []),
  { q: "Is an internship guaranteed?", a: "No." },
  { q: "How do I pay?", a: "UPI, through the booking form." },
  {
    q: "What if it gets cancelled?",
    a: `If fewer than ${BATCH.minBookings} people book by ${BATCH.cancelDeadline}, I cancel and refund in full.`,
  },
  { q: "When do I get access?", a: "After I verify your payment, within 24 hours." },
];

function Cta({ children, id, className = "" }: { children: React.ReactNode; id?: string; className?: string }) {
  return (
    <a
      id={id}
      href={FORM_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block rounded-full bg-coral-deep px-8 py-4 text-center font-body text-base font-bold text-[#fff8ec] shadow-[0_6px_0_rgba(23,20,15,0.25)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 ${className}`}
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
            </div>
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
            </div>
          </div>
        </section>

        {/* why me */}
        <section className="border-y border-line bg-cream-deep/50 px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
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
            <div className="mt-8">
              <Cta className="w-full sm:w-auto">Take my seat for ₹{BATCH.price}</Cta>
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

      <StickyCta href={FORM_LINK} price={BATCH.price} />
    </>
  );
}
