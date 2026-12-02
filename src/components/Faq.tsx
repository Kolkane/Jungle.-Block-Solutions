"use client";

import { useState } from "react";

export type FaqItem = { q: string; a: string };

/* Questions fréquentes en accordéon : une seule réponse ouverte à la fois, la première d'emblée.
   Les réponses restent dans le HTML même repliées (lisibles par les moteurs). */
export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3 className="text-base font-medium md:text-lg">
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left transition-colors hover:bg-white/[0.03] md:px-8"
              >
                <span className={isOpen ? "text-white" : "text-white/85"}>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-8 flex-none place-items-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-[hsl(var(--jbs-yellow))]/60 bg-[hsl(var(--jbs-yellow))]/15 text-[hsl(var(--jbs-yellow))]"
                      : "border-white/15 text-white/70"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} data-open={isOpen} className="faq-panel">
              <div>
                <p className="px-6 pb-6 text-sm leading-relaxed text-white/70 md:px-8 md:text-base">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
