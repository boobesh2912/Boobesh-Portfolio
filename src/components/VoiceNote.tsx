"use client";

import { useEffect, useRef, useState } from "react";

/*
  A short hello in my own voice. It only appears once the audio file exists
  (public/audio/hello-boo.mp3), so nothing half built shows up on the page.
*/
const SRC = "/audio/hello-boo.mp3";

export default function VoiceNote() {
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    let live = true;
    fetch(SRC, { method: "HEAD" })
      .then((r) => live && r.ok && setReady(true))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  if (!ready) return null;

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      void a.play();
    } else {
      a.pause();
    }
  };

  return (
    <div className="mx-auto mt-12 flex max-w-md items-center gap-4 rounded-2xl border-2 border-ink bg-butter p-4 text-[#241a05] shadow-[5px_5px_0_var(--ink)]">
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "pause the voice note" : "play the voice note"}
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#241a05] text-xl text-[#f6c85f]"
      >
        {playing ? "❚❚" : "▶"}
      </button>
      <div>
        <p className="font-display text-lg font-semibold leading-tight">Hear it from me</p>
        <p className="font-body text-[13px] leading-snug opacity-80">A short voice note. Press play.</p>
      </div>
      <audio
        ref={audio}
        src={SRC}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </div>
  );
}
