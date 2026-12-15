import Reveal from "@/components/Reveal";
import { studentVoices } from "@/content/studentVoices";

/* The people I have taught, in their own words, apart from the client reviews. */
export default function StudentVoices() {
  return (
    <section id="taught" className="px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-hand text-2xl text-coral-deep">the other side of the desk</p>
          <h2 className="mt-1 max-w-2xl font-display text-3xl font-semibold leading-[1.15] text-ink sm:text-4xl">
            People I&rsquo;ve taught say it best.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {studentVoices.map((v, i) => (
            <Reveal key={v.name} delay={0.06 * i}>
              <figure className="flex h-full flex-col rounded-3xl border-2 border-ink bg-paper p-6 shadow-[5px_5px_0_var(--ink)]">
                <p aria-label="5 out of 5 stars" className="text-lg tracking-widest text-butter">
                  ★★★★★
                </p>
                <blockquote className="mt-3 flex-1 font-body text-[15px] leading-[1.75] text-ink">
                  &ldquo;{v.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-line pt-3">
                  <p className="font-display text-base font-semibold text-ink">{v.name}</p>
                  <p className="font-body text-[11px] font-semibold uppercase tracking-wider text-ink-soft">{v.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
