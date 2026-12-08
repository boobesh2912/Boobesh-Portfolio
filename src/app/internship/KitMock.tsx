/*
  A clean mockup of what the Portfolio Website Kit is: a template in a browser
  window, with three tags for what comes with it. Placeholder text only.
*/
export default function KitMock() {
  return (
    <div aria-hidden className="relative mx-auto max-w-sm sm:mx-0">
      <div className="rotate-[-2deg] overflow-hidden rounded-2xl border-2 border-ink bg-paper shadow-[6px_6px_0_var(--ink)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-cream-deep px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-coral/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-butter/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-sage/60" />
          <span className="ml-3 truncate rounded bg-paper px-2 py-0.5 font-body text-[10px] text-ink-soft">
            yourname.com
          </span>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold text-ink">Your Name</span>
            <span className="flex gap-2 font-body text-[9px] text-ink-soft">
              <span>Work</span>
              <span>About</span>
              <span>Contact</span>
            </span>
          </div>
          <p className="mt-4 font-display text-xl font-semibold leading-tight text-ink">
            Hi, I build things.
            <br />
            <span className="text-coral-deep">Here is the proof.</span>
          </p>
          <div className="mt-2 h-2 w-3/4 rounded bg-line" />
          <div className="mt-1.5 h-2 w-1/2 rounded bg-line" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-line bg-cream-deep p-2">
                <div className="h-10 rounded bg-gradient-to-br from-butter/60 to-coral/40" />
                <div className="mt-2 h-1.5 w-4/5 rounded bg-line" />
                <div className="mt-1 h-1.5 w-3/5 rounded bg-line" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="absolute -right-2 -top-3 rotate-[5deg] rounded-md bg-butter px-2.5 py-1 font-body text-[11px] font-bold text-[#241a05]">
        Template
      </span>
      <span className="absolute -left-2 bottom-8 rotate-[-4deg] rounded-md bg-coral-deep px-2.5 py-1 font-body text-[11px] font-bold text-[#fff8ec]">
        AI prompts
      </span>
      <span className="absolute -bottom-3 right-6 rotate-[3deg] rounded-md bg-sage-deep px-2.5 py-1 font-body text-[11px] font-bold text-[#f6f1e4]">
        Free hosting guide
      </span>
    </div>
  );
}
