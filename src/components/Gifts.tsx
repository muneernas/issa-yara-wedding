import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import { Botanical } from "./Botanical";
import "./Gifts.css";

const ease = [0.22, 1, 0.36, 1] as const;

export function Gifts() {
  const { t } = useLang();

  return (
    <section className="gifts" id="gifts" aria-labelledby="gifts-title">
      <Botanical name="burgundy-cascade" className="gf-roses" origin="0% 0%" sway={2.2} speed={20} />
      <Botanical name="apricot-cluster" className="gf-roses-b" origin="100% 100%" sway={1.8} delay={1.4} speed={18} />

      <motion.div
        className="gifts__inner"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease }}
      >
        <span className="gifts__icon" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="7" y="19" width="34" height="22" rx="2" />
            <rect x="5" y="13" width="38" height="7" rx="2" />
            <path d="M24 13v28" />
            <path d="M24 13c-3-6-11-6-11-1.5 0 3 6 1.5 11 1.5Zm0 0c3-6 11-6 11-1.5 0 3-6 1.5-11 1.5Z" />
          </svg>
        </span>
        <p className="gifts__eyebrow">{t.giftsEyebrow}</p>
        <h2 id="gifts-title" className="gifts__title">
          {t.giftsTitle}
        </h2>
        <p className="gifts__note">{t.giftsNote}</p>

        {wedding.registryUrl && (
          <>
            <p className="gifts__sub">{t.giftsSub}</p>
            <a className="gifts__button" href={wedding.registryUrl} target="_blank" rel="noreferrer">
              {t.giftsButton}
            </a>
          </>
        )}
      </motion.div>
    </section>
  );
}
