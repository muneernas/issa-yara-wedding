import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import { asset } from "../lib/asset";
import "./Gallery.css";

export function Gallery() {
  const { t } = useLang();

  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="gallery__head">
        <p className="eyebrow">{t.galleryEyebrow}</p>
        <h2 id="gallery-title" className="section-title">
          {t.galleryTitle}
        </h2>
      </div>

      <div className="gallery__grid">
        {wedding.photos.gallery.map((src, i) => (
          <motion.figure
            key={src}
            className="gallery__item"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.1 }}
          >
            <img src={asset(src)} alt="" loading="lazy" decoding="async" />
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
