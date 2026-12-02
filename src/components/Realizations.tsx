"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { PRODUCTS, type Product } from "@/components/products";

/* Carrousel des réalisations : flèches, clavier (gauche, droite) et repères cliquables. */
export default function RealizationsCarousel() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4);

    const elRect = el.getBoundingClientRect();
    let best = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const dist = Math.abs(card.getBoundingClientRect().left - elRect.left);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActiveIndex(best);
  }, []);

  useEffect(() => {
    updateState();
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => updateState();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateState);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateState);
    };
  }, [updateState]);

  const scrollToIndex = (i: number) => {
    const card = cardRefs.current[i];
    const el = scrollerRef.current;
    if (!card || !el) return;
    const cardRect = card.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    el.scrollTo({
      left: el.scrollLeft + (cardRect.left - elRect.left),
      behavior: "smooth",
    });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToIndex(Math.min(activeIndex + 1, PRODUCTS.length - 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToIndex(Math.max(activeIndex - 1, 0));
    }
  };

  const arrowClass =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <>
      <div className="mt-10 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollToIndex(Math.max(activeIndex - 1, 0))}
          disabled={!canPrev}
          aria-label="Réalisation précédente"
          className={arrowClass}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => scrollToIndex(Math.min(activeIndex + 1, PRODUCTS.length - 1))}
          disabled={!canNext}
          aria-label="Réalisation suivante"
          className={arrowClass}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <div
        ref={scrollerRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Réalisations"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="mt-4 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 pt-1 outline-none [-ms-overflow-style:none] [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-white/20 [&::-webkit-scrollbar]:hidden"
      >
        {PRODUCTS.map((p, i) => (
          <div
            key={p.name}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} sur ${PRODUCTS.length} : ${p.name}`}
            className="snap-start shrink-0 basis-[85%] sm:basis-[60%] md:basis-[46%] lg:basis-[31%]"
          >
            <ProductCard {...p} />
          </div>
        ))}
      </div>

      {/* Repères : la zone cliquable fait 24 px de haut, le point reste fin. */}
      <div className="mt-4 flex justify-center">
        {PRODUCTS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => scrollToIndex(i)}
            aria-label={`Aller à la carte ${i + 1} : ${p.name}`}
            aria-current={i === activeIndex}
            className="group/dot flex h-6 items-center px-1"
          >
            <span
              className={`h-1.5 rounded-full transition-all ${
                i === activeIndex ? "w-8 bg-white/80" : "w-1.5 bg-white/20 group-hover/dot:bg-white/40"
              }`}
            />
          </button>
        ))}
      </div>
    </>
  );
}

function ProductCard({ name, tag, line, desc, href, metric, accent }: Product) {
  const isExternal = href.startsWith("http");
  const accentMap = {
    indigo: { bg: "bg-indigo-500/15", ring: "ring-indigo-400/30", text: "text-indigo-300" },
    yellow: { bg: "bg-amber-400/15", ring: "ring-amber-300/30", text: "text-amber-300" },
    emerald: { bg: "bg-emerald-500/15", ring: "ring-emerald-400/30", text: "text-emerald-300" },
    sky: { bg: "bg-sky-500/15", ring: "ring-sky-400/30", text: "text-sky-300" },
    violet: { bg: "bg-violet-500/15", ring: "ring-violet-400/30", text: "text-violet-300" },
    // L'orange de la marque CuiBono (#FF5B1F), pour sa carte.
    orange: { bg: "bg-orange-500/15", ring: "ring-orange-400/30", text: "text-orange-300" },
    // Le marine de Scanotop (#22263e, teinte oklch 276) aux clartés des nuances 500, 400 et 300 de Tailwind.
    marine: { bg: "bg-[oklch(58.5%_0.07_276)]/15", ring: "ring-[oklch(67.3%_0.065_276)]/30", text: "text-[oklch(78.5%_0.055_276)]" },
  }[accent];

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="lift group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-7 backdrop-blur hover:border-white/20"
    >
      {/* glow */}
      <div className={`pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full ${accentMap.bg} blur-3xl opacity-60 transition-opacity group-hover:opacity-100`} />

      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center justify-center rounded-full ${accentMap.bg} px-3 py-1 text-[11px] font-medium tracking-wide ${accentMap.text} ring-1 ${accentMap.ring}`}>
          {tag}
        </span>
        {isExternal && (
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        )}
      </div>

      <h3 className="mt-5 text-[1.375rem] font-medium">{name}</h3>
      {line && <p className="mt-2 text-sm font-medium text-white/85">{line}</p>}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">{desc}</p>

      <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-5">
        {metric ? (
          <div>
            <div className="font-display text-[1.375rem] font-medium">{metric.value}</div>
            <div className="mt-1 text-[11px] uppercase tracking-wide text-white/55">
              {metric.label}
            </div>
          </div>
        ) : (
          <div />
        )}
        <div className="text-xs text-white/55 transition-colors group-hover:text-white/80">
          {isExternal ? "Visiter →" : "En savoir plus →"}
        </div>
      </div>
    </a>
  );
}
