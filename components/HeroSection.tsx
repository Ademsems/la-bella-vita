"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Activity, Salad, UserCheck, Users } from "lucide-react";
import { useT, useContent } from "@/lib/i18n";
import { HERO_VIDEO_URL } from "@/lib/config";

// The four "system" pills under paragraph 3 (labels are flat sheet keys hero_pill_1..4)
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

export default function HeroSection() {
  const { t } = useT("hero");
  const c = useContent();
  const videoRef = useRef<HTMLVideoElement>(null);
  const { lead, rest } = splitLead(c("hero_paragraph_2"));

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const springX = useSpring(glowX, { stiffness: 60, damping: 20 });
  const springY = useSpring(glowY, { stiffness: 60, damping: 20 });
  const glowLeft = useTransform(springX, (v) => `${v}%`);
  const glowTop = useTransform(springY, (v) => `${v}%`);

  function handlePointerMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      onMouseMove={handlePointerMove}
      className="relative min-h-screen w-full overflow-hidden flex flex-col"
    >
      {/* Ambient mouse-tracking spotlight (luxury motion pass) */}
      <motion.div
        className="pointer-events-none absolute z-[1] hidden md:block h-[560px] w-[560px] rounded-full bg-gradient-to-r from-[#4BC6C8]/20 via-[#F4D7D0]/15 to-transparent blur-3xl"
        style={{ left: glowLeft, top: glowTop, x: "-50%", y: "-50%" }}
      />

      {/* Background: video OR gradient fallback */}
      {HERO_VIDEO_URL ? (
        <video
          ref={videoRef}
          src={HERO_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#3ab5b7] via-[#5ecdd0] to-[#a8e6e8] overflow-hidden">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 30% 40%, #7ED6E0 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 70% 70%, #F4D7D0 0%, transparent 60%)",
              animation: "ken-burns 12s ease-in-out infinite alternate",
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/70" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-32">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.35em" }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="text-white/90 text-[11px] sm:text-xs font-inter font-medium tracking-[0.25em] sm:tracking-[0.35em] uppercase mb-6 max-w-xl leading-relaxed [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]"
        >
          {t("tagline").split(" · ").map((word, i) => (
            <span key={word}>
              {i > 0 && <span className="mx-2 text-amber" aria-hidden="true">·</span>}
              <span className={i === 0 ? "text-amber" : undefined}>{word}</span>
            </span>
          ))}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white tracking-wider leading-none mb-5"
        >
          {t("headline")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="font-heading text-2xl sm:text-3xl text-white/90 italic font-light mb-10"
        >
          {c("hero_subheadline")}
        </motion.p>

        {/* Intro copy — editorial blocks. Every text is still its own canonical sheet key. */}
        <div className="mx-auto mb-10 w-full max-w-3xl space-y-6 sm:space-y-8">
          {/* 1 · Opening hook */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease: "easeOut" }}
            className="mx-auto max-w-2xl font-inter text-lg font-medium leading-snug text-white sm:text-xl [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]"
          >
            {c("hero_paragraph_1")}
          </motion.p>

          {/* 2 · The value shift — frosted callout; first sentence leads, the rest is the benefit list */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: "easeOut" }}
            className="rounded-2xl border border-white/15 border-l-amber border-l-4 bg-white/10 p-5 text-left backdrop-blur-md sm:p-6"
          >
            {lead && (
              <p className="mb-2 font-display text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl">
                {lead}
              </p>
            )}
            <p className="font-inter text-[15px] leading-relaxed text-white/95 sm:text-base">{rest}</p>
          </motion.div>

          {/* 3 · The system — the sentence, then four icon pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
          >
            <p className="mx-auto mb-4 max-w-2xl font-inter text-sm leading-relaxed text-white/90 sm:text-[15px]">
              {c("hero_paragraph_3")}
            </p>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {PILLS.map(({ key, Icon }) => (
                <li
                  key={key}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3 py-3.5 text-center backdrop-blur-md"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber text-gray-900">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="font-inter text-xs font-semibold leading-tight text-white sm:text-[13px]">{c(key)}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 4 · Closing philosophy + signature */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.25, ease: "easeOut" }}
            className="mx-auto max-w-2xl"
          >
            <blockquote className="border-l-2 border-amber pl-4 text-left font-inter text-base italic leading-relaxed text-white sm:text-lg">
              {c("hero_paragraph_4")}
            </blockquote>
            <p className="mt-5 inline-block rounded-full border border-amber/70 bg-black/20 px-5 py-2 font-display text-sm font-medium uppercase tracking-[0.2em] text-amber backdrop-blur-sm">
              {c("hero_welcome")}
            </p>
          </motion.div>
        </div>

        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
          onClick={scrollToContact}
          className="group btn-sheen px-9 py-4 bg-amber text-gray-900 font-inter font-semibold text-sm tracking-wide rounded-full border border-amber hover:bg-amber-dark hover:border-amber-dark hover:scale-105 shadow-lg hover:shadow-amber/40 transition-all duration-400"
        >
          {c("hero_button")}
          <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-[10px] font-inter tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
