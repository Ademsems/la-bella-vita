"use client";

import { motion } from "framer-motion";
import { useT, useContent } from "@/lib/i18n";
import { useReveal } from "@/components/ui/Reveal";

export default function FinancingSection() {
  const rv = useReveal();
  const { t } = useT("financing");
  const c = useContent();
  const features = [1, 2, 3, 4].map((n) => c(`financing_chip_${n}`));

  return (
    <section id="financing" className="py-24 bg-champagne">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          {...rv}
        >
          <p className="eyebrow mb-4">
            {t("tag")}
          </p>
          <h2 className="h-section mb-6">
            {t("heading")}
          </h2>
          <p className="font-inter text-gray-500 text-base max-w-2xl mx-auto leading-relaxed mb-12">
            {c("financing_body")}
          </p>

          {/* Feature chips */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {features.map((f, i) => (
              <motion.div
                key={i}
                {...rv}
                className="flex items-center gap-2 bg-white rounded-full px-5 py-2.5 shadow-soft border border-gold/20"
              >
                <div className="w-5 h-5 rounded-full bg-turquoise/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-turquoise" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-inter text-sm text-gray-700 font-medium">{f}</span>
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-9 py-4 bg-turquoise text-white font-inter font-semibold text-sm rounded-full hover:bg-turquoise/90 transition-all duration-300"
          >
            {c("financing_button")}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
