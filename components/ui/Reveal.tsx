"use client";

import { useReducedMotion } from "framer-motion";

/**
 * The page's single reveal language: a short fade with a 14px rise, once, when the block
 * enters the viewport. Reduced motion renders the final state immediately (initial={false}).
 * Usage: const rv = useReveal();  <motion.div {...rv}> … </motion.div>
 */
export function useReveal() {
  const reduce = useReducedMotion();
  return {
    initial: reduce ? (false as const) : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-8% 0px" },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  };
}
