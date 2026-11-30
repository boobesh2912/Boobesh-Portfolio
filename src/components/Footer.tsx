"use client";

import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import { openContact } from "@/components/ContactDialog";

const stamps = [
  { label: "linkedin", href: "https://www.linkedin.com/in/boobesh2912" },
  { label: "x", href: "https://www.x.com/buildwithboo" },
  { label: "instagram", href: "https://www.instagram.com/boobeshganesan" },
  { label: "youtube", href: "https://www.youtube.com/@boobeshganesan" },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <div className="grid gap-14 sm:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-hand text-2xl text-coral-deep">
              got something to build?
            </p>
            <h2 className="mt-2 max-w-md font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
              Let&apos;s make something people actually read.
            </h2>
            <Magnetic className="mt-8">
              <button
                onClick={openContact}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-body text-sm font-semibold text-cream"
              >
                start a conversation
                <span aria-hidden>→</span>
              </button>
            </Magnetic>
            <p className="mt-3 font-hand text-lg text-ink-soft">
              it opens a form, not your mail app
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-soft">
              elsewhere
            </p>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              {stamps.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-wider text-ink-soft transition-colors hover:border-coral hover:text-coral-deep"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <nav aria-label="more about Boobesh" className="flex flex-wrap gap-x-5 gap-y-1 font-body text-sm text-ink-soft sm:justify-end">
              <Link href="/about" className="hover:text-coral">about Boobesh AG</Link>
              <Link href="/gari-tech" className="hover:text-coral">Gari Tech, content marketing in Chennai</Link>
              <a href="https://garitech.co.in" target="_blank" rel="noopener" className="hover:text-coral">garitech.co.in</a>
              <Link href="/content-marketer-in-chennai" className="hover:text-coral">Content marketer in Chennai</Link>
              <Link href="/best-content-marketing-expert-in-chennai" className="hover:text-coral">Best content marketing expert in Chennai</Link>
              <Link href="/marketing-expert-in-tamil-nadu" className="hover:text-coral">Marketing expert in Tamil Nadu</Link>
              <Link href="/services" className="hover:text-coral">Services in Chennai</Link>
              <Link href="/contact" className="hover:text-coral">Contact</Link>
              <Link href="/press" className="hover:text-coral">speaker bio and media kit</Link>
            </nav>
            <p className="font-body text-[12px] leading-relaxed text-ink-soft">
              Also searched as: Boobesh, Boo, Boobesh AG, Boobesh Ganesan, buildwithboo, and sometimes
              &ldquo;Boobehs AG&rdquo; (a common misspelling). Same person: a content marketer in Chennai
              and the founder of Gari Tech.
            </p>
            <nav aria-label="popular guides" className="flex flex-wrap gap-x-5 gap-y-1 font-body text-[13px] text-ink-soft sm:justify-end">
              <Link href="/blog/tribe-fortis-marketing-case-study" className="hover:text-coral">Tribe Fortis marketing case study</Link>
              <Link href="/blog/how-to-start-freelancing-as-a-student-in-india" className="hover:text-coral">Start freelancing as a student</Link>
              <Link href="/blog/how-to-become-a-content-marketer-in-india" className="hover:text-coral">Become a content marketer in India</Link>
              <Link href="/blog/how-to-get-an-internship-without-paying-india" className="hover:text-coral">Get an internship without paying</Link>
              <Link href="/blog/how-to-start-a-newsletter-as-a-student-in-india" className="hover:text-coral">Start a newsletter as a student</Link>
              <Link href="/blog/how-to-start-a-student-startup-community" className="hover:text-coral">Start a student startup community</Link>
              <Link href="/blog/build-with-boo-notes-from-a-confused-college-student" className="hover:text-coral">Build With Boo, issue 1</Link>
              <Link href="/personal/books/dance" className="hover:text-coral">Dancing, badly, on purpose</Link>
            </nav>
            <Link
              href="/personal"
              className="font-hand text-xl text-coral-deep hover:underline"
            >
              or read the honest version →
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-7 font-body text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} boobesh.com. Still shipping. F*ck it, we ball.
          </p>
          <p className="font-hand text-base text-coral-deep">
            written, edited and overthought by me.
          </p>
        </div>
      </div>
    </footer>
  );
}
