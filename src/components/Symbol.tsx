"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SymbolProps {
  className?: string;
  /** Plays the "threshold" join animation once on mount. Used only on the home hero. */
  animateOnMount?: boolean;
}

/**
 * The Belvenir isotype: two connected lobes (the módulo estructural) with a
 * diagonal cut through each (the "corte diagonal" called out on brandbook p.33).
 * Cuts are drawn in the current background color, so this must be placed over
 * a known ground (nav bar, hero, footer) rather than arbitrary imagery.
 */
export default function Symbol({ className, animateOnMount }: SymbolProps) {
  const reduceMotion = useReducedMotion();
  const gap = animateOnMount && !reduceMotion ? 14 : 0;

  return (
    <svg
      viewBox="0 0 100 190"
      className={className}
      role="img"
      aria-label="Símbolo de Belvenir: dos círculos conectados"
    >
      <motion.g
        initial={animateOnMount && !reduceMotion ? { y: -gap } : false}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        <circle cx="50" cy="44" r="42" fill="currentColor" />
        <rect x="28" y="44" width="44" height="102" rx="22" fill="currentColor" />
        <line x1="12" y1="33" x2="86" y2="49" stroke="var(--bg)" strokeWidth="7" />
      </motion.g>
      <motion.g
        initial={animateOnMount && !reduceMotion ? { y: gap } : false}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        <circle cx="50" cy="146" r="42" fill="currentColor" />
        <line x1="12" y1="135" x2="86" y2="151" stroke="var(--bg)" strokeWidth="7" />
      </motion.g>
    </svg>
  );
}
