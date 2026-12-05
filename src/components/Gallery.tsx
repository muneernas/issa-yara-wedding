import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import { asset } from "../lib/asset";
import { Botanical } from "./Botanical";
import "./Gallery.css";

const ease = [0.22, 1, 0.36, 1] as const;
const tilts = [-2.2, 1.8, -1.4, 2.4];

function Photo({ src, index }: { src: string; index: number }) {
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
      initial={{ opacity: 0, y: 70, rotate: tilt * 3, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt, scale: 1 }}
      whileHover={{ rotate: 0, y: -10, scale: 1.035 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.1, ease, delay: (index % 4) * 0.12 }}
    >
      <motion.img
        src={asset(src)}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ y: imgY, scale: 1.16 }}
      />
      <span className="gallery__shine" aria-hidden="true" />
    </motion.figure>
  );
}

export function Gallery() {
  const { t } = useLang();

  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-title">
      <Botanical name="bougainvillea-branch" className="ga-bougain" flip origin="0% 8%" sway={2.4} delay={0.6} speed={22} />
      <Botanical name="olive-branch" className="ga-olive" flip origin="100% 85%" sway={2} delay={1.8} speed={26} />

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
        {wedding.photos.gallery.map((src, i) => (
          <Photo key={src} src={src} index={i} />
        ))}
      </div>
    </section>
  );
}
