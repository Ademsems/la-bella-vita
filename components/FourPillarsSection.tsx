"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useT, useContent } from "@/lib/i18n";
import { EASYDIET_URL } from "@/lib/config";
import { useReveal } from "@/components/ui/Reveal";

// Client-supplied photos — a missing file falls back to the panel's own tone
const PILLAR_IMAGES = [
  "/images/01-pohyb.jpg",
  "/images/02-vyziva.jpg",
  "/images/03-komunita.jpg",
  "/images/04-nastavenie-mysle.jpg",
];

// Panel tones: the brand's own secondary colours, with one dark panel to close the stack.
const PANELS = [
  { bg: "bg-white", text: "text-ink", muted: "text-ink/75", label: "text-amber-dark", link: "text-ink hover:text-amber-dark" },
  { bg: "bg-beige", text: "text-ink", muted: "text-ink/75", label: "text-amber-dark", link: "text-ink hover:text-amber-dark" },
  { bg: "bg-powder-pink", text: "text-ink", muted: "text-ink/75", label: "text-amber-dark", link: "text-ink hover:text-amber-dark" },
  { bg: "bg-sea", text: "text-white", muted: "text-white/80", label: "text-amber", link: "text-white hover:text-amber" },
] as const;

// (Tailwind needs literal class strings, hence the repeated variant below.)
// The stacking deck only runs on large AND tall screens. Cards are content-height, so on short
// viewports a stuck card would be taller than the screen and its bottom could never be read.
type PillarName = { italian: string; title: string };

/**
 * The NUTRIZIONE body (pillar_nutrition_body_2) is one sheet-editable sentence
 * that naturally mentions "EasyDiet". We turn that substring into a link at
 * render time instead of splitting the sentence into separate sheet keys.
 */
function renderWithEasyDietLink(text: string, linkClass: string) {
  const idx = text.indexOf("EasyDiet");
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const after = text.slice(idx + "EasyDiet".length);
  return (
    <>
      {before}
      {EASYDIET_URL ? (
        <a
          href={EASYDIET_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`underline underline-offset-4 transition-colors ${linkClass}`}
        >
          EasyDiet
        </a>
      ) : (
        <span className="font-semibold">EasyDiet</span>
      )}
      {after}
    </>
  );
}

function PillarCard({
  index,
  total,
  pillar,
  children,
}: {
  index: number;
  total: number;
  pillar: PillarName;
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const tone = PANELS[index];
  const isLast = index === total - 1;

  // As the next card slides over this one, it recedes: slightly smaller and dimmer.
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce || isLast ? 1 : 0.94]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, reduce || isLast ? 0 : 0.3]);

  const photoRight = index % 2 === 1;

  return (
    <div ref={wrapRef} className={isLast ? "" : "[@media(min-width:1024px)_and_(min-height:780px)]:pb-[14svh]"}>
      {/* Sticky only from lg; below that the four cards are a plain stack */}
      <div className={"[@media(min-width:1024px)_and_(min-height:780px)]:sticky"} style={{ top: `calc(5.5rem + ${index} * 14px)` }}>
        <motion.article
          style={{ scale }}
          className={`relative grid origin-top overflow-hidden rounded-card shadow-soft lg:grid-cols-2 ${tone.bg}`}
        >
          {/* Photo */}
          <div className={`relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[600px] ${photoRight ? "lg:order-2" : ""}`}>
            {!failed && (
              <Image
                src={PILLAR_IMAGES[index]}
                alt={pillar.title}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[center_20%]"
                onError={() => setFailed(true)}
              />
            )}
          </div>

          {/* Text */}
          <div className={`flex flex-col justify-center p-7 sm:p-10 lg:p-14 ${tone.text}`}>
            <p className={`mb-3 font-display text-sm font-medium tracking-[0.2em] ${tone.label}`}>{pillar.italian}</p>
            <h3 className="mb-6 font-display text-5xl font-medium leading-none tracking-[-0.01em] sm:text-6xl">
              {pillar.title}
            </h3>
            <div className={`measure space-y-3 text-[15px] leading-[1.7] ${tone.muted}`}>{children}</div>
          </div>

          {/* Dimming veil while the next card covers this one */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: dim }}
            className="pointer-events-none absolute inset-0 hidden bg-ink [@media(min-width:1024px)_and_(min-height:780px)]:block"
          />
        </motion.article>
      </div>
    </div>
  );
}

export default function FourPillarsSection() {
  const { t, tRaw } = useT("pillars");
  const c = useContent();
  const rv = useReveal();
  const names = tRaw("items") as PillarName[];

  const bodies = [c("pillar_movement_body"), null, c("pillar_community_body"), c("pillar_mindset_body")];

  return (
    <section id="pillars" className="bg-champagne py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div {...rv} className="mb-14 lg:mb-20 lg:grid lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5">{t("tag")}</p>
            <h2 className="h-section">{t("heading")}</h2>
          </div>
          <p className="measure mt-6 text-lg leading-[1.7] text-ink/75 lg:col-span-5 lg:col-start-8 lg:mt-0">
            {c("pillars_tagline")}
          </p>
        </motion.div>

        <div className="space-y-6 [@media(min-width:1024px)_and_(min-height:780px)]:space-y-0">
          {Array.isArray(names) &&
            names.map((pillar, i) => (
              <PillarCard key={i} index={i} total={names.length} pillar={pillar}>
                {i === 1 ? (
                  <>
                    <p>{c("pillar_nutrition_body_1")}</p>
                    <p>{renderWithEasyDietLink(c("pillar_nutrition_body_2"), PANELS[1].link)}</p>
                    <p>{c("pillar_nutrition_body_3")}</p>
                  </>
                ) : (
                  <p>{bodies[i]}</p>
                )}
              </PillarCard>
            ))}
        </div>
      </div>
    </section>
  );
}
