import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import { Countdown } from "./Countdown";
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

  return (
    <section className="hero" id="top" aria-label="Invitation">
      <motion.div
        className="hero__media"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={
          active
            ? { scale: 1, opacity: 1 }
            : { scale: 1.12, opacity: 0 }
        }
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={wedding.heroImage}
          alt=""
          className="hero__image"
          decoding="async"
        />
        <div className="hero__wash" aria-hidden="true" />
        <div className="hero__vignette" aria-hidden="true" />
        <div className="hero__grain paper-grain" aria-hidden="true" />
      </motion.div>

      <div className="hero__content">
        <motion.p
          className="hero__eyebrow"
          custom={0.15}
          variants={fadeUp}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          {t.together}
        </motion.p>

        <motion.div
          className="hero__parents"
          custom={0.28}
          variants={fadeUp}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          <p>{t.groomParents}</p>
          <p>{t.brideParents}</p>
        </motion.div>

        <motion.p
          className="hero__pleasure"
          custom={0.4}
          variants={fadeUp}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          {t.havePleasure}
        </motion.p>

        <motion.h1
          className={`hero__names ${lang === "ar" ? "is-ar" : "is-en"}`}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          <motion.span
            className="hero__name"
            custom={0.55}
            variants={fadeUp}
          >
            {t.groomFirst}
          </motion.span>
          <motion.span
            className="hero__amp"
            custom={0.68}
            variants={fadeUp}
          >
            {t.and}
          </motion.span>
          <motion.span
            className="hero__name"
            custom={0.8}
            variants={fadeUp}
          >
            {t.brideFirst}
          </motion.span>
        </motion.h1>

        <motion.p
          className="hero__invite-line"
          custom={0.95}
          variants={fadeUp}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          {t.inviteYou}
        </motion.p>

        <motion.div
          className="hero__ornament"
          aria-hidden="true"
          custom={1.05}
          variants={fadeUp}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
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
          custom={1.15}
          variants={fadeUp}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          {t.date}
        </motion.p>

        <motion.div
          className="hero__events"
          id="details"
          custom={1.28}
          variants={fadeUp}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          <div className="hero__event">
            <p className="hero__event-label">{t.churchLabel}</p>
            <p className="hero__event-place">{t.churchPlace}</p>
            <p className="hero__event-time">{t.churchTime}</p>
          </div>
          <div className="hero__event-rule" aria-hidden="true" />
          <div className="hero__event">
            <p className="hero__event-label">{t.receptionLabel}</p>
            <p className="hero__event-place">{t.receptionPlace}</p>
            <p className="hero__event-time">{t.receptionTime}</p>
          </div>
        </motion.div>

        <Countdown visible={ready} />

        <motion.a
          className="hero__rsvp"
          href="#rsvp"
          custom={1.55}
          variants={fadeUp}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          <span>{t.rsvp}</span>
          <i aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
