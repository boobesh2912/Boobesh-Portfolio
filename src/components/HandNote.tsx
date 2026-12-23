import Image from "next/image";
import Reveal from "@/components/Reveal";

/* A short note in my own voice, taped to the page. */
export default function HandNote() {
  return (
    <section aria-label="A note from Boo" className="px-4 pb-4 pt-14 sm:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-2xl -rotate-1 rounded-sm bg-[#fff3b8] px-6 pb-7 pt-9 text-[#2a2418] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.35)] sm:px-10">
          <span aria-hidden className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-2 bg-white/60 shadow-sm" />
          <p className="font-hand text-[30px] font-bold leading-none">hey, Boo here.</p>
          <p className="mt-4 font-hand text-[23px] leading-[1.35]">
            I once started a 100 day posting challenge, got people to join, and then I stopped. They kept going. So I
            started again, out loud.
          </p>
          <p className="mt-3 font-hand text-[23px] leading-[1.35]">
            That&apos;s the kind of person you&apos;re reading about. If something here sounds like a brochure, tell me
            and I&apos;ll fix it.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <Image src="/shots/boobesh.webp" alt="Boobesh AG" width={48} height={48} className="h-12 w-12 rounded-full border-2 border-[#2a2418] object-cover object-top" />
            <p className="font-hand text-[26px] font-bold">Boo</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
