"use client";

import { useEffect, useRef } from "react";

/* Barre de progression de lecture. La largeur est écrite directement sur l'élément, une fois par image :
   plus de nouveau rendu React à chaque défilement. Une page qui ne défile pas garde la barre vide. */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? Math.min(1, h.scrollTop / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[60] h-[2px] w-full">
      <div
        ref={bar}
        className="h-full origin-left bg-[hsl(var(--jbs-yellow))] shadow-[0_0_18px_rgba(251,191,36,.55)]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
