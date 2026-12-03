"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import AskAI from "@/components/AskAI";
import ImageSlot from "@/components/ImageSlot";
import Magnetic from "@/components/Magnetic";
import Galaxy, { warp } from "@/components/Galaxy";
import HeroStickers from "@/components/HeroStickers";

const ticker = [
  "LED MARKETING AT TRIBE FORTIS, JUN TO SEP 2026",
  "MARKETING MANAGER AT YOUR COLLEGE SENIOR",
  "MARKETING FOR PROOF",
  "CONTENT AT STORYIT",
  "FOUNDER OF GARI TECH",
  "NOMINATED: BEST STUDENT FREELANCER 2026",
  "BUILT A FOCUS APP. CANNOT FOCUS.",
  "STARTED RESELLING AT 15",
  "FIRST 1,00,000 BEFORE 21",
];

export default function HeroSection() {
  const panel = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const bgY = useTransform(scrollYProgress, [0, 0.3], [0, 60]);
  const bgScale = useTransform(scrollYProgress, [0, 0.3], [1.06, 1.14]);

  // the star field warps by itself the moment someone starts to scroll away from the top
  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const now = performance.now();
      if (window.scrollY > 8 && window.scrollY < 500 && now - last > 4000) {
        last = now;
        warp();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // a soft light that follows the pointer across the panel
  const glow = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = panel.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${e.clientX - r.left}px`);
    el.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };

  return (
    <section className="hero px-3 pt-3 sm:px-5">
      <div
        ref={panel}
        onMouseMove={glow}
        className="group relative overflow-hidden rounded-[1.75rem] px-6 pb-14 pt-20 sm:px-12 sm:pb-20 sm:pt-28"
      >
        {/* the gradient plate */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 -z-10"
        >
          <ImageSlot
            src="/shots/hero-bg.webp"
            alt=""
            label="hero background"
            priority
            className="h-full w-full"
            rounded="rounded-none"
          />
        </motion.div>

        {/* legibility scrim, warm rather than flat black */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(10,9,14,0.9)_0%,rgba(10,9,14,0.72)_42%,rgba(10,9,14,0.35)_100%)]" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_260px_at_var(--gx,70%)_var(--gy,30%),rgba(255,236,206,0.16),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-30" />
        <Galaxy />
        <HeroStickers />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-7 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8fe3c4]" />
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                Boobesh AG · entrepreneur · content marketer · Chennai
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="max-w-3xl font-display text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.2rem]"
            >
              Jack of all trades.
              <br />
              Master of none.
              <br />
              <span className="italic text-[#ffd9a8]">Building anyway.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16 }}
              className="mt-7 max-w-xl space-y-3 font-body text-base leading-[1.75] text-white/70 sm:text-[17px]"
            >
              <p>
                I&apos;m Boobesh, aka Boo. A college student in Chennai who
                started reselling online at 15 and has been starting things
                ever since.
              </p>
              <p>
                Right now: content at{" "}
                <span className="font-semibold text-white">Your College Senior</span>{" "}
                and <span className="font-semibold text-white">StoryIt</span>,
                marketing for <span className="font-semibold text-white">Proof</span>,
                my studio <span className="font-semibold text-white">Gari Tech</span>,
                and the Start The Up community. I led marketing at Tribe Fortis
                until September, and{" "}
                <Link
                  href="/blog/tribe-fortis-marketing-case-study"
                  className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  wrote up how that went
                </Link>
                .
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <Link
                  href="/#work"
                  className="block rounded-full bg-white px-7 py-3.5 font-body text-sm font-semibold text-[#17140f]"
                >
                  see the work
                </Link>
              </Magnetic>
              <Magnetic>
              <Link
                href="/blog"
                className="block rounded-full border border-white/35 px-7 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#17140f]"
              >
                read what I write
              </Link>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.34 }}
              className="[&_p]:text-white/60"
            >
              <AskAI />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mx-auto hidden w-full max-w-[17rem] lg:block"
          >
            <div className="rounded-[1.4rem] border border-white/15 bg-white/10 p-2.5 backdrop-blur">
              <ImageSlot
                src="/shots/boobesh.webp"
                alt="Boobesh AG"
                label="your photo goes here"
                priority
                className="h-[20rem] w-full"
                rounded="rounded-[1rem]"
              />
              <p className="pb-1 pt-3 text-center font-hand text-lg text-white/70">
                probably mid sentence about something
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden border-y border-line py-4">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="font-body text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-soft"
            >
              {t}
              <span className="ml-10 text-coral">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
