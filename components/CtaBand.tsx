"use client";

import { motion } from "framer-motion";
import { useContent } from "@/lib/i18n";
import { useReveal } from "@/components/ui/Reveal";

interface Props {
  variant: "cta1" | "cta2";
}

export default function CtaBand({ variant }: Props) {
  const rv = useReveal();
  const c = useContent();
  const line = c(`${variant}_line`);
  const button = c(`${variant}_button`);

  return (
    <section className="relative bg-sea py-24 lg:py-28">

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.div
          {...rv}
        >
          <p className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-white mb-10 leading-[1.05] tracking-[-0.01em]">
            {line}
          </p>

          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="group px-9 py-4 bg-amber text-gray-900 font-inter font-semibold text-sm tracking-wide rounded-card border border-amber hover:bg-amber-dark hover:border-amber-dark shadow-soft transition-all duration-400"
          >
            {button}
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
