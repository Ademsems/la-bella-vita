"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface CounterProps {
  value: string;
  className?: string;
  duration?: number;
}

/**
 * Stat count-up. The real value is always in the markup (SSR, no JS, reduced motion).
 * Only once the stat scrolls into view does it count up to that value from 0 — never the
 * other way round. Sheet content is free text ("50+", "98%", "−40%"), so the first numeric
 * run is animated and any prefix/suffix is kept as-is.
 */
export default function Counter({ value, className = "", duration = 1.4 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || reduce) return;
    const match = value.match(/\d+(?:[.,]\d+)?/);
    if (!match) return;
    const num = parseFloat(match[0].replace(",", "."));
    const decimals = /[.,](\d+)/.exec(match[0])?.[1].length ?? 0;
    const prefix = value.slice(0, match.index);
    const suffix = value.slice((match.index ?? 0) + match[0].length);
    const controls = animate(0, num, {
      duration,
      ease: "easeOut",
      onUpdate(v) {
        const shown = decimals ? v.toFixed(decimals) : Math.round(v).toString();
        setDisplay(`${prefix}${shown}${suffix}`);
      },
      onComplete() {
        setDisplay(value);
      },
    });
    return () => controls.stop();
  }, [isInView, reduce, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
