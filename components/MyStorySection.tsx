"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useT, useContent } from "@/lib/i18n";
import { useReveal } from "@/components/ui/Reveal";

/** My Story — the emotional centre. Quiet on purpose: still portrait, generous space, no effects. */
export default function MyStorySection() {
  const { t } = useT("myStory");
  const c = useContent();
  const rv = useReveal();
  const [imgFailed, setImgFailed] = useState(false);

  const paragraphs = [1, 2, 3, 4, 5, 6, 7].map((n) => `mystory_line_${n}`);

  return (
    <section id="my-story" className="bg-beige py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Portrait — large and still */}
          <motion.div {...rv} className="lg:col-span-5">
            <div className="relative aspect-[2/3] overflow-hidden rounded-card bg-sea">
              {!imgFailed ? (
                <Image
                  src="/images/05-moj-pribeh.jpg"
                  alt={t("heading")}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[center_top]"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="font-display text-sm tracking-[0.18em] text-white/90">Alessandro</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Text */}
          <motion.div {...rv} className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <p className="eyebrow mb-5">{t("tag")}</p>
            <h2 className="h-section mb-12">{t("heading")}</h2>

            <div className="space-y-6">
              {paragraphs.map((key) => (
                <p key={key} className="measure text-[17px] leading-[1.75] text-ink/80">
                  {c(key)}
                </p>
              ))}
            </div>

            <div className="mt-14">
              <div className="hairline mb-6 w-16" aria-hidden="true" />
              <p className="font-display text-4xl font-light tracking-[-0.01em] text-ink sm:text-5xl">
                {c("mystory_signature")}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
