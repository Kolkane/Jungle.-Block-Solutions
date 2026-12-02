"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Le fil de la méthode : une ligne qui se trace de l'étape 1 à l'étape 3 quand la section arrive à l'écran,
   chaque repère s'allumant à son passage. Visible à partir de la mise en page en trois colonnes. */
export default function StepsRail({ count = 3 }: { count?: number }) {
  const reduce = useReducedMotion();
  const dots = Array.from({ length: count }, (_, i) => i);

  return (
    <motion.div
      aria-hidden="true"
      className="relative mb-6 hidden h-5 md:block"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 1 }}
    >
      <div className="absolute inset-x-[16.66%] top-1/2 h-px -translate-y-1/2 bg-white/10" />
      <motion.div
        className="absolute inset-x-[16.66%] top-1/2 h-px origin-left -translate-y-1/2 bg-gradient-to-r from-[hsl(var(--jbs-yellow))] via-[hsl(var(--jbs-blue))] to-[hsl(var(--jbs-yellow))]"
        variants={{ hidden: { scaleX: reduce ? 1 : 0 }, show: { scaleX: 1, transition: { duration: 1.5, ease: EASE } } }}
      />
      {dots.map((i) => (
        <motion.span
          key={i}
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[hsl(var(--jbs-yellow))] bg-[#070a18] shadow-[0_0_14px_rgba(251,191,36,0.7)]"
          style={{ left: `${((i * 2 + 1) / (count * 2)) * 100}%` }}
          variants={{
            hidden: { opacity: reduce ? 1 : 0.25, scale: reduce ? 1 : 0.6 },
            show: { opacity: 1, scale: 1, transition: { duration: 0.4, delay: reduce ? 0 : (i / Math.max(1, count - 1)) * 1.2, ease: EASE } },
          }}
        />
      ))}
    </motion.div>
  );
}
