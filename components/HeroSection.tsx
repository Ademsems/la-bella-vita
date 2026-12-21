"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, Salad, UserCheck, Users } from "lucide-react";
import { useT, useContent } from "@/lib/i18n";
import { HERO_VIDEO_URL } from "@/lib/config";
import { useReveal } from "@/components/ui/Reveal";

// The four "system" labels under paragraph 3 (flat sheet keys hero_pill_1..4)
const PILLS = [
  { key: "hero_pill_1", Icon: UserCheck },
  { key: "hero_pill_2", Icon: Salad },
  { key: "hero_pill_3", Icon: Activity },
  { key: "hero_pill_4", Icon: Users },
] as const;

/** Splits "First sentence. Rest of it." at the first sentence end — no words are changed. */
function splitLead(text: string): { lead: string; rest: string } {
  const m = text.match(/^([\s\S]+?[.!?])\s+([\s\S]+)$/);
  return m ? { lead: m[1], rest: m[2] } : { lead: "", rest: text };
}

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function HeroSection() {
  const { t } = useT("hero");
  const c = useContent();
  const rv = useReveal();
  const reduce = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const { lead, rest } = splitLead(c("hero_paragraph_2"));

  // The Sheet's hero_button cell still ends with a lemon emoji (client asked for it to go).
  // Strip it at render time; this can be deleted once the Sheet cell is edited.
  const buttonLabel = c("hero_button").replace(/\s*🍋\s*/g, "");

  const words = t("headline").split(" ");
  const tagline = t("tagline").split(" · ");

  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative bg-paper">
      {/* ── Opening: wordmark + portrait ───────────────────────────────────── */}
      <div className="relative grid md:min-h-[100svh] md:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] md:grid-rows-[1fr_auto]">
        {/* Wordmark block */}
        <div className="relative z-10 px-5 pt-28 sm:px-8 md:self-end md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pr-10 md:pt-32">
          <p className="mb-6 text-[13px] font-medium tracking-[0.04em] text-ink/70 sm:text-[15px] sm:tracking-[0.18em]">
            {tagline.map((word, i) => (
              <span key={word}>
                {i > 0 && <span className="mx-2.5 text-gold" aria-hidden="true">·</span>}
                <span className={i === 0 ? "text-amber-dark" : undefined}>{word}</span>
              </span>
            ))}
          </p>

          <h1 className="font-display font-bold uppercase leading-[0.84] tracking-[-0.01em] text-ink text-[clamp(4.25rem,min(25vw,17svh),10rem)] md:text-[clamp(4.5rem,min(11.5vw,17svh),10rem)]">
            {words.map((w, i) => (
              <span key={w + i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="hero-word block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: EASE }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Portrait — LCP element. Sits right on desktop, between wordmark and copy on mobile. */}
        <div className="relative -mt-14 aspect-[2/3] w-full overflow-hidden md:order-none md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:aspect-auto md:min-h-[100svh]">
          {HERO_VIDEO_URL && (
            <video
              src={HERO_VIDEO_URL}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
            />
          )}
          {!imgFailed && (
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1 }}
              animate={reduce ? { scale: 1 } : { scale: 1.05 }}
              transition={{ duration: 24, ease: "linear" }}
            >
              <Image
                src="/images/00-hero-alessandro.jpg"
                alt=""
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-[50%_28%]"
                onError={() => setImgFailed(true)}
              />
            </motion.div>
          )}
          {/* Blend the photo into the page tone: top (sky), left (toward the copy), bottom */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-paper to-transparent" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-paper to-transparent md:h-24" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-paper to-transparent md:block" aria-hidden="true" />
        </div>

        {/* Subheadline, lead statement, CTA */}
        <div className="px-5 pb-16 pt-2 sm:px-8 md:self-start md:pb-20 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pr-10 md:pt-8">
          <motion.p
            {...rv}
            className="font-heading text-2xl font-light leading-snug text-ink/80 sm:text-3xl"
          >
            {c("hero_subheadline")}
          </motion.p>

          <motion.p
            {...rv}
            className="measure mt-8 text-lg font-medium leading-[1.6] text-ink sm:text-xl"
          >
            {c("hero_paragraph_1")}
          </motion.p>

          <motion.div {...rv} className="mt-10 flex items-center gap-8">
            <button
              onClick={scrollToContact}
              className="group rounded-card bg-amber px-8 py-4 text-sm font-semibold tracking-wide text-gray-900 transition-colors duration-300 hover:bg-amber-dark"
            >
              {buttonLabel}
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
            </button>
            <span className="hidden items-center gap-3 text-xs tracking-[0.18em] text-ink/50 md:flex">
              <span className="h-px w-10 bg-ink/30" aria-hidden="true" />
              Scroll
            </span>
          </motion.div>
        </div>
      </div>

      {/* ── The rest of the intro: a calm editorial band ───────────────────── */}
      <div className="border-t border-gold/30">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-x-16 lg:py-28">
          {/* Statement */}
          <motion.div {...rv} className="lg:col-span-5">
            <div className="hairline mb-8 w-16" aria-hidden="true" />
            {lead ? (
              <p className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-5xl">
                {lead}
              </p>
            ) : null}
          </motion.div>

          {/* Body, system, philosophy — each block gets its own air */}
          <div className="space-y-10 lg:col-span-6 lg:col-start-7 lg:space-y-12">
            <motion.p {...rv} className="measure text-lg leading-[1.7] text-ink/80">
              {rest}
            </motion.p>

            <motion.div {...rv}>
              <p className="measure text-base leading-[1.7] text-ink/70">{c("hero_paragraph_3")}</p>
              <ul className="mt-8 grid grid-cols-1 border-t border-ink/10 sm:grid-cols-2">
                {PILLS.map(({ key, Icon }) => (
                  <li key={key} className="flex items-center gap-3 border-b border-ink/10 py-4 pr-4">
                    <Icon className="h-[18px] w-[18px] shrink-0 text-[#2a7f81]" strokeWidth={1.75} aria-hidden="true" />
                    <span className="text-[15px] font-medium text-ink">{c(key)}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...rv}>
              <blockquote className="measure border-l border-gold pl-6 text-xl italic leading-[1.6] text-ink sm:text-2xl">
                {c("hero_paragraph_4")}
              </blockquote>
              <p className="mt-8 font-display text-lg font-medium tracking-[0.08em] text-amber-dark">
                {c("hero_welcome")}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
