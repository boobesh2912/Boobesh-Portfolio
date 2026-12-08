"use client";

import { useEffect, useState } from "react";

/*
  Mobile only. A bar pinned to the bottom with the booking button. It stays
  hidden while the hero button is on screen, so there are never two at once.
*/
export default function StickyCta({ href, price }: { href: string; price: number }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="cta-glow block rounded-full bg-coral-deep py-3.5 text-center font-body text-[15px] font-bold text-[#fff8ec]"
      >
        Book my seat for ₹{price}
      </a>
    </div>
  );
}
