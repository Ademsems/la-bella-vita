"use client";

import { motion } from "framer-motion";
import { useT, useContent } from "@/lib/i18n";
import { useReveal } from "@/components/ui/Reveal";

export default function WhatIsLBVSection() {
  const rv = useReveal();
  const { t } = useT("whatIsLbv");
  const c = useContent();

  const lines = [1, 2, 3, 4, 5, 6, 7].map((n) => c(`whatis_line_${n}`));
  const lines2 = [c("whatis_subline_1"), c("whatis_subline_2")];

  return (
    <section id="what-is-lbv" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">

        <motion.div
          {...rv}
        >
          <p className="eyebrow mb-4">
            {t("tag")}
          </p>
          <h2 className="h-section mb-10">
            {t("heading")}
          </h2>
        </motion.div>

        {/* Staggered lines */}
        <div className="space-y-3 mb-10">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              {...rv}
              className="font-heading text-2xl md:text-3xl text-gray-700 italic font-light"
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Divider quote */}
        <motion.div
          {...rv}
          className="flex items-center gap-4 my-10 max-w-xs mx-auto"
        >
          <div className="flex-1 h-px bg-gold/40" />
          <div className="flex-1 h-px bg-gold/40" />
        </motion.div>

        <motion.p
          {...rv}
          className="font-heading text-3xl md:text-4xl font-semibold text-turquoise mb-4"
        >
          {c("whatis_highlight")}
        </motion.p>

        <div className="space-y-2 mb-10">
          {lines2.map((line, i) => (
            <motion.p
              key={i}
              {...rv}
              className="font-heading text-2xl md:text-3xl text-gray-700 italic font-light"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p
          {...rv}
          className="font-inter text-base text-gray-500 leading-relaxed max-w-2xl mx-auto"
        >
          {c("whatis_closing")}
        </motion.p>
      </div>
    </section>
  );
}
