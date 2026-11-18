"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Trophy, X } from "lucide-react";

export interface TransformationPhoto {
  src: string;
  /** "before" / "after" decides the badge text and colour. */
  kind: "before" | "after";
  alt: string;
}

export interface TransformationParagraph {
  /** Small step label above the paragraph (Challenge / Solution / Consistency …). Optional. */
  label?: string;
  text: string;
}

/** Everything the modal needs — one object per client, so future stories reuse it unchanged. */
export interface TransformationStory {
  clientId: string;
  name: string;
  title: string;
  subtitle: string;
  paragraphs: TransformationParagraph[];
  resultBadge: string;
  photos: TransformationPhoto[];
}

export interface TransformationModalLabels {
  close: string;
  prev: string;
  next: string;
  before: string;
  after: string;
  result: string;
  gallery: string;
}

interface Props {
  /** The story to show, or null when closed. */
  story: TransformationStory | null;
  /** Which photo to open on (the one the visitor clicked). */
  initialPhoto?: number;
  onClose: () => void;
  labels: TransformationModalLabels;
}

const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 450;

const NAV_BTN =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white " +
  "backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-amber hover:text-gray-900 " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-amber";

/**
 * Reusable story modal for client transformations. Darkened + blurred backdrop, floating white
 * window, before/after photo viewer (click, swipe, ←/→), narrative sections and a result badge.
 * Closes with ×, Esc or a click outside the window. Portalled into <body> because every <section>
 * has `will-change: transform` (globals.css), which would trap a `position: fixed` overlay.
 */
export default function TransformationModal({ story, initialPhoto = 0, onClose, labels }: Props) {
  const [mounted, setMounted] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = story !== null;
  const count = story?.photos.length ?? 0;

  useEffect(() => setMounted(true), []);

  // Start on the photo the visitor clicked each time a story opens
  useEffect(() => {
    if (story) setPhotoIndex(Math.min(Math.max(initialPhoto, 0), Math.max(count - 1, 0)));
  }, [story, initialPhoto, count]);

  const go = useCallback(
    (delta: number) => {
      if (count < 2) return;
      setPhotoIndex((i) => (i + delta + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  // Lock page scroll, move focus into the dialog, restore it on close
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) go(1);
    else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) go(-1);
  };

  if (!mounted) return null;

  const photo = story?.photos[photoIndex];
  const badge = (kind: TransformationPhoto["kind"]) => (kind === "after" ? labels.after : labels.before);
  const badgeClass = (kind: TransformationPhoto["kind"]) =>
    kind === "after" ? "bg-amber text-gray-900" : "bg-black/65 text-white";

  return createPortal(
    <AnimatePresence>
      {open && story && (
        <motion.div
          key="transformation-modal"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={story.title}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-white/20 bg-white shadow-2xl outline-none"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              className="sticky top-3 z-30 float-right mr-3 mt-3 flex h-10 w-10 items-center justify-center rounded-full bg-gray-900/85 text-white shadow-lg transition-colors hover:bg-amber hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Photo viewer */}
            {photo && (
              <div className="clear-both px-4 pt-4 sm:px-6 sm:pt-6">
                <div
                  className="relative h-[46vh] min-h-[280px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#EDE4D8] to-[#d0e8ea] sm:h-[52vh]"
                  aria-label={labels.gallery}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={photo.src}
                      className="absolute inset-0 cursor-grab active:cursor-grabbing"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      drag={count > 1 ? "x" : false}
                      dragSnapToOrigin
                      dragElastic={0.25}
                      onDragEnd={handleDragEnd}
                    >
                      {!failed[photo.src] && (
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          priority
                          draggable={false}
                          sizes="(min-width: 768px) 720px, 100vw"
                          className="select-none object-contain"
                          onError={() => setFailed((f) => ({ ...f, [photo.src]: true }))}
                          ref={(el) => {
                            if (el && el.complete && el.naturalWidth === 0) setFailed((f) => (f[photo.src] ? f : { ...f, [photo.src]: true }));
                          }}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <span
                    className={`absolute left-3 top-3 z-10 rounded-full px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-wider shadow-md backdrop-blur-sm ${badgeClass(photo.kind)}`}
                  >
                    {badge(photo.kind)}
                  </span>

                  {count > 1 && (
                    <>
                      <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className={`absolute left-3 top-1/2 z-10 -translate-y-1/2 ${NAV_BTN}`}>
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => go(1)} aria-label={labels.next} className={`absolute right-3 top-1/2 z-10 -translate-y-1/2 ${NAV_BTN}`}>
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {count > 1 && (
                  <div className="mt-3 flex justify-center gap-2.5">
                    {story.photos.map((p, i) => (
                      <button
                        key={p.src}
                        type="button"
                        onClick={() => setPhotoIndex(i)}
                        aria-label={`${badge(p.kind)} ${i + 1}`}
                        aria-current={i === photoIndex}
                        className={`relative h-20 w-16 overflow-hidden rounded-xl bg-gradient-to-br from-[#EDE4D8] to-[#d0e8ea] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber ${
                          i === photoIndex ? "ring-2 ring-amber ring-offset-2" : "opacity-60 hover:opacity-100"
                        }`}
                      >
                        {!failed[p.src] && (
                          <Image src={p.src} alt="" fill sizes="64px" className="object-cover object-top" onError={() => setFailed((f) => ({ ...f, [p.src]: true }))} />
                        )}
                        <span className={`absolute inset-x-0 bottom-0 py-0.5 text-center font-inter text-[9px] font-bold uppercase tracking-wide ${badgeClass(p.kind)}`}>
                          {badge(p.kind)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Narrative */}
            <div className="px-5 pb-8 pt-6 sm:px-10 sm:pb-10">
              <h3 className="font-display text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">{story.title}</h3>
              <p className="mt-2 font-inter text-base text-gray-600">{story.subtitle}</p>
              <div className="my-6 h-px w-16 bg-gold" />

              <div className="space-y-6">
                {story.paragraphs.map((p, i) => (
                  <div key={i}>
                    {p.label && (
                      <p className="mb-1.5 flex items-center gap-2 font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-amber-dark">
                        <span className="h-px w-5 bg-amber" aria-hidden="true" />
                        {p.label}
                      </p>
                    )}
                    <p className="font-inter text-[15px] leading-relaxed text-gray-700">{p.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-amber/40 bg-amber/10 p-5">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-amber text-gray-900">
                  <Trophy className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-amber-dark">{labels.result}</p>
                  <p className="mt-1 font-inter text-base font-semibold leading-snug text-gray-900">{story.resultBadge}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
