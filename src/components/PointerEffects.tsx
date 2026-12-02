"use client";

import { useEffect } from "react";

/* Lumière sous le curseur : un seul écouteur pour toute la page. Il pose --mx et --my (position du curseur
   dans l'élément) sur chaque ancêtre marqué data-spot ; le CSS (.spot, .hero-lens) fait le reste.
   Rien ne tourne sur les écrans tactiles ni quand le visiteur a demandé moins de mouvement. */
export default function PointerEffects() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      if (!last || !(last.target instanceof Element)) return;
      let el = last.target.closest<HTMLElement>("[data-spot]");
      while (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${Math.round(last.clientX - r.left)}px`);
        el.style.setProperty("--my", `${Math.round(last.clientY - r.top)}px`);
        el = el.parentElement?.closest<HTMLElement>("[data-spot]") ?? null;
      }
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
