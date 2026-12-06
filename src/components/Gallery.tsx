import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import { asset } from "../lib/asset";
import { Botanical } from "./Botanical";
import "./Gallery.css";

const ease = [0.22, 1, 0.36, 1] as const;
const tilts = [-2.2, 1.8, -1.4, 2.4];

function Photo({
  src,
  index,
  label,
  onOpen,
}: {
  src: string;
  index: number;
  label: string;
  onOpen: (i: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const tilt = tilts[index % tilts.length];

  return (
    <motion.figure
      ref={ref}
      className="gallery__item"
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={() => onOpen(index)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(index);
        }
      }}
      initial={{ opacity: 0, y: 70, rotate: tilt * 3, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt, scale: 1 }}
      whileHover={{ rotate: 0, y: -10, scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.1, ease, delay: (index % 4) * 0.12 }}
    >
      <motion.img
        src={asset(src)}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{ y: imgY, scale: 1.16 }}
      />
      <span className="gallery__shine" aria-hidden="true" />
    </motion.figure>
  );
}

function Lightbox({
  photos,
  index,
  onClose,
  onMove,
}: {
  photos: readonly string[];
  index: number;
  onClose: () => void;
  onMove: (step: number) => void;
}) {
  const { t, lang } = useLang();
  // In RTL, "next" lives on the left side of the screen.
  const dir = lang === "ar" ? -1 : 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(dir);
      if (e.key === "ArrowLeft") onMove(-dir);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onMove, dir]);

  return createPortal(
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox__btn lightbox__close"
        aria-label={t.photoClose}
        onClick={onClose}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <AnimatePresence mode="wait" initial={false}>
        <motion.img
          key={index}
          className="lightbox__img"
          src={asset(photos[index])}
          alt=""
          draggable={false}
          initial={{ opacity: 0, scale: 0.94, x: 40 * dir }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.96, x: -40 * dir }}
          transition={{ duration: 0.35, ease }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.35}
          onClick={(e) => e.stopPropagation()}
          onDragEnd={(_, info) => {
            if (info.offset.x * dir < -70) onMove(1);
            else if (info.offset.x * dir > 70) onMove(-1);
          }}
        />
      </AnimatePresence>

      <button
        type="button"
        className="lightbox__btn lightbox__nav lightbox__nav--prev"
        aria-label={t.photoPrev}
        onClick={(e) => {
          e.stopPropagation();
          onMove(-1);
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        type="button"
        className="lightbox__btn lightbox__nav lightbox__nav--next"
        aria-label={t.photoNext}
        onClick={(e) => {
          e.stopPropagation();
          onMove(1);
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="lightbox__dots" aria-hidden="true">
        {photos.map((_, i) => (
          <i key={i} className={i === index ? "is-on" : ""} />
        ))}
      </div>
    </motion.div>,
    document.body,
  );
}

export function Gallery() {
  const { t } = useLang();
  const photos = wedding.photos.gallery;
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const move = useCallback(
    (step: number) =>
      setOpen((i) => (i === null ? i : (i + step + photos.length) % photos.length)),
    [photos.length],
  );

  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-title">
      <Botanical name="jasmine-vine" className="ga-jasmine" origin="0% 0%" sway={2.2} delay={0.6} speed={20} />
      <Botanical name="green-garland" className="ga-olive" origin="30% 0%" sway={2} delay={1.8} speed={26} />

      <motion.div
        className="gallery__head"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease }}
      >
        <p className="eyebrow">{t.galleryEyebrow}</p>
        <h2 id="gallery-title" className="section-title">
          {t.galleryTitle}
        </h2>
      </motion.div>

      <div className="gallery__grid">
        {photos.map((src, i) => (
          <Photo key={src} src={src} index={i} label={t.photoOpen} onOpen={setOpen} />
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox photos={photos} index={open} onClose={close} onMove={move} />
        )}
      </AnimatePresence>
    </section>
  );
}
