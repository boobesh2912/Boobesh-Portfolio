"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";

/*
  The home page door to the personal side. It used to be a small floating
  button; this is the full room: flip cards with the small true facts, and two
  doors into the longer stories.
*/
const cards = [
  { q: "Why is it called Gari?", a: "GA for Ganesan, my father. RI for Bhuvaneshwari, my mother. The agency has their names in it.", tilt: -2 },
  { q: "What was my first business?", a: "Kitchen containers, oil dispensers and nut organisers on ShareChat, at 15.", tilt: 1.5 },
  { q: "What did I spend the first money on?", a: "Five pairs of sunglasses. Five colours. I still do not know why.", tilt: -1 },
  { q: "How many times do I say okay?", a: "1,775 times in about 106,000 words of my own recorded calls.", tilt: 2 },
  { q: "Who is on my advisory board?", a: "An imaginary AI board, with chairs for Naval, Hormozi, Dan Koe, Gary Vee and Seth Godin. I hold meetings before big decisions.", tilt: -1.5 },
  { q: "Did I have stage fright?", a: "I used to tap my foot on stage. Tejasvi coached me through it. Now I sit on panels.", tilt: 1 },
];

function FlipCard({ q, a, tilt }: { q: string; a: string; tilt: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      whileHover={{ y: -8, rotate: 0 }}
      style={{ rotate: tilt }}
      className="group relative h-52 w-full text-left [perspective:1000px]"
    >
      <span
        className="absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
        style={flipped ? { transform: "rotateY(180deg)" } : undefined}
      >
        <span className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-ink bg-butter p-5 text-[#241a05] shadow-[5px_5px_0_var(--ink)] [backface-visibility:hidden]">
          <span className="font-body text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">tap or hover</span>
          <span className="font-display text-2xl font-semibold leading-tight">{q}</span>
        </span>
        <span className="absolute inset-0 flex items-center rounded-2xl border-2 border-ink bg-paper p-5 shadow-[5px_5px_0_var(--coral)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-body text-[15px] leading-[1.7] text-ink">{a}</span>
        </span>
      </span>
    </motion.button>
  );
}

export default function RealMeSection() {
  return (
    <section id="real-me" className="theme-ink relative overflow-x-clip px-4 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-hand text-3xl text-butter">okay, that was the CV</p>
          <h2 className="mt-2 max-w-3xl font-display text-5xl font-semibold leading-[1.05] text-ink sm:text-7xl">
            Now meet the <span className="italic text-coral-deep">real me.</span>
          </h2>
          <p className="mt-6 max-w-xl font-body text-[17px] leading-[1.8] text-ink-soft">
            Failures, five pairs of sunglasses, a dancing disaster and a train to Bombay. The parts that are not on a
            résumé, and probably the most useful ones.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <FlipCard key={c.q} {...c} />
          ))}
        </div>

        <Reveal>
          <div className="mt-16 grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr]">
            <Link
              href="/personal"
              className="group flex min-h-48 flex-col justify-between rounded-3xl border-2 border-coral bg-coral/10 p-7 transition-colors hover:bg-coral hover:text-[#fff8ec]"
            >
              <span className="font-body text-[11px] font-bold uppercase tracking-[0.25em] text-coral-deep group-hover:text-[#fff8ec]">
                the whole story
              </span>
              <span className="font-display text-3xl font-semibold leading-tight text-ink group-hover:text-[#fff8ec]">
                Open the real me <span className="inline-block transition-transform group-hover:translate-x-2">→</span>
              </span>
            </Link>
            <Link
              href="/personal/books/bombay"
              className="group flex min-h-48 flex-col justify-between rounded-3xl border border-line bg-paper p-7 transition-transform hover:-translate-y-1"
            >
              <span className="font-body text-[11px] font-bold uppercase tracking-[0.25em] text-ink-soft">read as a book</span>
              <span className="font-display text-2xl font-semibold leading-tight text-ink">We went to Bombay to win</span>
            </Link>
            <Link
              href="/personal/books/dance"
              className="group flex min-h-48 flex-col justify-between rounded-3xl border border-line bg-paper p-7 transition-transform hover:-translate-y-1"
            >
              <span className="font-body text-[11px] font-bold uppercase tracking-[0.25em] text-ink-soft">read as a book</span>
              <span className="font-display text-2xl font-semibold leading-tight text-ink">Dancing, badly, on purpose</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
