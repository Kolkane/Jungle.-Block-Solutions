"use client";

import { useEffect, useState } from "react";

/* Barre d'appel à l'action sur mobile : elle apparaît quand les boutons du héros sortent de l'écran
   et s'efface devant le ticket et le contact, qui portent déjà les mêmes actions. */
export default function StickyCta({ phoneHref, phoneLabel }: { phoneHref: string; phoneLabel: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const end = document.getElementById("ticket");
    if (!hero || !end) return;

    // Visible entre le bas des boutons du héros et le haut de la section du ticket.
    const update = () => {
      const pastHero = hero.getBoundingClientRect().bottom < 0;
      const beforeEnd = end.getBoundingClientRect().top > window.innerHeight;
      setVisible(pastHero && beforeEnd);
    };
    const io = new IntersectionObserver(update, { threshold: 0 });
    io.observe(hero);
    io.observe(end);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-all duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="flex gap-2 rounded-2xl border border-white/15 bg-[#070a18]/85 p-2 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <a
          href={phoneHref}
          tabIndex={visible ? 0 : -1}
          aria-label={`Appeler le ${phoneLabel}`}
          className="cta inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[hsl(var(--jbs-yellow))] px-4 py-3 text-sm font-semibold text-black"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.57.57 1 1 0 011 1v3.5a1 1 0 01-1 1C10.85 21.01 2.99 13.15 2.99 3.5a1 1 0 011-1H7.5a1 1 0 011 1 11.36 11.36 0 00.57 3.57 1 1 0 01-.25 1.02l-2.2 2.2z" />
          </svg>
          Appeler
        </a>
        <a
          href="#ticket"
          tabIndex={visible ? 0 : -1}
          className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white/90"
        >
          Décrire mon besoin
        </a>
      </div>
    </div>
  );
}
