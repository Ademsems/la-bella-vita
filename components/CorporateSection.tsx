"use client";

import { motion } from "framer-motion";
import { useT, useContent } from "@/lib/i18n";
import Counter from "@/components/ui/Counter";
import { useReveal } from "@/components/ui/Reveal";

export default function CorporateSection() {
  const { t } = useT("corporate");
  const c = useContent();
  const rv = useReveal();
  const offerings = [1, 2, 3, 4, 5, 6].map((n) => c(`corporate_item_${n}`));
  const stats = [1, 2, 3].map((n) => ({
    val: c(`corporate_stat_${n}_num`),
    label: c(`corporate_stat_${n}_label`),
  }));

  return (
    <section id="corporate" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Visual — the page's one dark panel, with the stats set underneath */}
          <motion.div {...rv}>
            <div className="relative w-full overflow-hidden rounded-card bg-sea" style={{ aspectRatio: "4/3" }}>
              <div className="absolute inset-0 flex items-end p-8 sm:p-10">
                <div>
                  <p className="mb-3 font-display text-sm tracking-[0.2em] text-white/70">Corporate Wellness</p>
                  <h3 className="whitespace-pre-line font-display text-3xl font-medium leading-tight text-white sm:text-4xl">
                    {c("corporate_overlay")}
                  </h3>
                </div>
              </div>
            </div>

            {/* Stats — real values are in the markup; the counter only animates up to them */}
            <div className="mt-8 grid grid-cols-3 border-t border-gold/50">
              {stats.map(({ val, label }, i) => (
                <div key={i} className={`pt-5 ${i > 0 ? "border-l border-ink/10 pl-5" : "pr-5"}`}>
                  <p className="font-display text-4xl font-medium leading-none tracking-[-0.01em] text-ink sm:text-5xl">
                    <Counter value={val} />
                  </p>
                  <p className="mt-2 text-xs leading-snug text-ink/65">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Text */}
          <motion.div {...rv}>
            <p className="eyebrow mb-5">{t("tag")}</p>
            <h2 className="h-section mb-6">{c("corporate_headline")}</h2>
            <p className="measure mb-10 text-[17px] leading-[1.7] text-ink/75">{c("corporate_body")}</p>

            <ul className="mb-12 border-t border-ink/10">
              {offerings.map((item, i) => (
                <li key={i} className="flex items-start gap-4 border-b border-ink/10 py-3.5">
                  <span className="mt-[0.7em] h-px w-5 shrink-0 bg-gold" aria-hidden="true" />
                  <span className="text-[15px] leading-relaxed text-ink/80">{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="group rounded-card bg-amber px-8 py-4 text-sm font-semibold text-gray-900 transition-colors duration-300 hover:bg-amber-dark"
            >
              {c("corporate_button")}
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
