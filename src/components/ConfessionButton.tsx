"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

/*
  A red button that says not to press it. Pressing it opens a list of things
  I got wrong, all of them true. Curiosity does the selling.
*/
const confessions = [
  "I told a client I knew WordPress before I had opened it once. I learned it that week.",
  "My first website paid 1,500 rupees. That was too little, and I did not agree a scope.",
  "I spent my first reselling money on five pairs of sunglasses. Five colours. No plan.",
  "I broke my second hand computer in about a year and a half by installing too much software.",
  "At Tribe Fortis I never set up a KPI tracker. It is the main thing I would do differently.",
  "My student community, Start The Up, ran four webinars and then ran out of momentum.",
  "I paused Vizhva on purpose. Good idea, wrong time.",
  "At the National Entrepreneurship Challenge we did not make the top 15.",
  "I sacrificed sleep for a startup and was down with fever for two weeks.",
  "I used to tap my foot on stage. Tejasvi coached me out of it.",
];

export default function ConfessionButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="block rounded-full bg-[#c4242b] px-6 py-3.5 font-body text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_0_3px_rgba(196,36,43,0.3)] transition-transform hover:scale-105"
      >
        do not press
      </button>
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Things I got wrong"
                className="fixed inset-0 z-[400] flex items-center justify-center bg-black/80 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-[#c4242b] bg-[#17140f] p-7 text-[#f5f1e8] shadow-2xl sm:p-9"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p className="font-hand text-3xl text-[#ffd9a8]">I told you not to press it.</p>
                  <h2 className="mt-1 font-display text-3xl font-semibold leading-tight">Things I got wrong</h2>
                  <ol className="mt-6 space-y-3 font-body text-[15px] leading-[1.7] text-[#d9d2c3]">
                    {confessions.map((c, i) => (
                      <li key={c} className="flex gap-3">
                        <span className="font-display text-lg font-semibold text-[#ff9470]">{i + 1}</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 font-body text-sm text-[#b3a995]">
                    Still here, still building. The longer versions are on{" "}
                    <a href="/personal" className="font-semibold text-[#ffd9a8] underline">the real me page</a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="mt-6 rounded-full bg-[#f5f1e8] px-6 py-2.5 font-body text-sm font-semibold text-[#17140f]"
                  >
                    ok, I will stop
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
