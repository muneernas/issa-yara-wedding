import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import { asset } from "../lib/asset";
import { Countdown } from "./Countdown";
import { Botanical } from "./Botanical";
import { Petals } from "./Petals";
import "./Hero.css";

type Props = {
  phase: "hidden" | "reveal" | "ready";
};

const easeLuxe = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.05, ease: easeLuxe, delay },
  }),
};

export function Hero({ phase }: Props) {
  const { t, lang } = useLang();
  const active = phase !== "hidden";
  const ready = phase === "ready";
  const anim = ready ? "show" : "hidden";

  return (
    <section className="hero" id="top" aria-label="Invitation">
      <div className="hero__sun" aria-hidden="true" />
      <div className="hero__rays" aria-hidden="true" />
      <Botanical name="lemon-branch" className="hero-lemon" origin="0% 35%" sway={2.2} speed={22} />
      <Botanical name="bougainvillea-branch" className="hero-bougain" origin="100% 8%" sway={2.6} delay={1.5} speed={18} />
      <Botanical name="wildflowers" className="hero-flowers" origin="50% 100%" sway={1.6} delay={0.8} speed={0} />
      <Petals count={7} />
      <div className="hero__grain paper-grain" aria-hidden="true" />

      <div className="hero__inner">
        <motion.figure
          className="hero__photo"
          initial={{ opacity: 0, y: 30 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1.6, ease: easeLuxe }}
        >
          <div className="hero__float">
            <span className="hero__arch-line" aria-hidden="true" />
            <div className="hero__arch">
              <img
                src={asset(wedding.photos.hero)}
                alt={`${wedding.groom.firstEn} & ${wedding.bride.firstEn}`}
                decoding="async"
              />
            </div>
          </div>
        </motion.figure>

        <div className="hero__content">
          <motion.p
            className="hero__eyebrow"
            custom={0.15}
            variants={fadeUp}
            initial="hidden"
            animate={anim}
          >
            {t.together}
          </motion.p>

          <motion.div
            className="hero__parents"
            custom={0.28}
            variants={fadeUp}
            initial="hidden"
            animate={anim}
          >
            <p>{t.groomParents}</p>
            <p>{t.brideParents}</p>
          </motion.div>

          <motion.p
            className="hero__pleasure"
            custom={0.4}
            variants={fadeUp}
            initial="hidden"
            animate={anim}
          >
            {t.havePleasure}
          </motion.p>

          <motion.h1
            className={`hero__names ${lang === "ar" ? "is-ar" : "is-en"}`}
            initial="hidden"
            animate={anim}
          >
            <motion.span className="hero__name" custom={0.55} variants={fadeUp}>
              {t.groomFirst}
            </motion.span>
            <motion.span className="hero__amp" custom={0.68} variants={fadeUp}>
              {t.and}
            </motion.span>
            <motion.span className="hero__name" custom={0.8} variants={fadeUp}>
              {t.brideFirst}
            </motion.span>
          </motion.h1>

          <motion.div
            className="hero__ornament"
            aria-hidden="true"
            custom={0.95}
            variants={fadeUp}
            initial="hidden"
            animate={anim}
          >
            <span />
            <svg viewBox="0 0 28 14" fill="none">
              <path
                d="M2 7H10M18 7H26M14 2C11.5 4.2 11.5 9.8 14 12C16.5 9.8 16.5 4.2 14 2Z"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
            <span />
          </motion.div>

          <motion.p
            className="hero__date"
            custom={1.05}
            variants={fadeUp}
            initial="hidden"
            animate={anim}
          >
            {t.date}
          </motion.p>
          <motion.p
            className="hero__city"
            custom={1.12}
            variants={fadeUp}
            initial="hidden"
            animate={anim}
          >
            {t.cityLine}
          </motion.p>

          <Countdown visible={ready} />

          {wedding.rsvpUrl && (
            <motion.a
              className="hero__rsvp"
              href={wedding.rsvpUrl}
              target="_blank"
              rel="noreferrer"
              custom={1.5}
              variants={fadeUp}
              initial="hidden"
              animate={anim}
            >
              <span>{t.rsvp}</span>
            </motion.a>
          )}
        </div>
      </div>
    </section>
  );
}
