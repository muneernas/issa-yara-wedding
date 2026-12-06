import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import { Botanical } from "./Botanical";
import "./Timeline.css";

const mapUrl = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const ease = [0.22, 1, 0.36, 1] as const;

export function Timeline() {
  const { t, lang } = useLang();
  const ar = lang === "ar";
  const listRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  // Add more entries here (dinner, first dance, cake…) and they appear automatically.
  const events = [
    {
      id: "ceremony",
      clock: ar ? wedding.church.clockAr : wedding.church.clockEn,
      period: ar ? wedding.church.periodAr : wedding.church.periodEn,
      label: t.churchLabel,
      note: t.churchNote,
      place: t.churchPlace,
      map: mapUrl(wedding.church.mapQuery),
      icon: "cross" as const,
    },
    {
      id: "reception",
      clock: ar ? wedding.reception.clockAr : wedding.reception.clockEn,
      period: ar ? wedding.reception.periodAr : wedding.reception.periodEn,
      label: t.receptionLabel,
      note: t.receptionNote,
      place: t.receptionPlace,
      map: mapUrl(wedding.reception.mapQuery),
      icon: "heart" as const,
    },
  ];

  // cards enter from the "end" side, times from the "start" side (works in RTL too)
  const cardFrom = ar ? -60 : 60;

  return (
    <section className="timeline" id="details" aria-labelledby="timeline-title">
      <Botanical name="eucalyptus-drape" className="tl-euca" flip origin="15% 0%" sway={2.4} speed={18} />
      <Botanical name="olive-branch" className="tl-olive" flip origin="100% 85%" sway={2} delay={0.8} speed={26} />
      <Botanical name="lemon-branch" className="tl-lemon" origin="0% 35%" sway={2.2} delay={1.6} speed={22} />
      <Botanical name="olive-branch" className="tl-olive2" flip origin="100% 85%" sway={1.8} delay={2.6} speed={20} />

      <motion.div
        className="timeline__head"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease }}
      >
        <p className="eyebrow">{t.timelineEyebrow}</p>
        <h2 id="timeline-title" className="section-title">
          {t.timelineTitle}
        </h2>
        <p className="timeline__date">{t.date}</p>
      </motion.div>

      <ol className="timeline__list" ref={listRef}>
        <motion.span className="timeline__progress" style={{ scaleY: progress }} aria-hidden="true" />

        {events.map((e, i) => (
          <li key={e.id} className="timeline__item">
            <motion.div
              className="timeline__time"
              initial={{ opacity: 0, x: -cardFrom * 0.6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease, delay: i * 0.05 }}
            >
              <span className="timeline__clock">{e.clock}</span>
              <span className="timeline__period">{e.period}</span>
            </motion.div>

            <div className="timeline__node" aria-hidden="true">
              <motion.span
                className="timeline__dot"
                initial={{ scale: 0, rotate: -40 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }}
              >
                <i className="timeline__ping" />
                <i className="timeline__ping timeline__ping--2" />
                {e.icon === "cross" ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                    <path d="M12 3v18M6 9h12" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
                  </svg>
                )}
              </motion.span>
            </div>

            <motion.div
              className="timeline__card"
              initial={{ opacity: 0, x: cardFrom, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.05 }}
              whileHover={{ y: -6 }}
            >
              <p className="timeline__label">{e.label}</p>
              <p className="timeline__note">{e.note}</p>
              <p className="timeline__place">{e.place}</p>
              <a className="timeline__map" href={e.map} target="_blank" rel="noreferrer">
                {t.viewMap}
                <i aria-hidden="true" />
              </a>
            </motion.div>
          </li>
        ))}
      </ol>
    </section>
  );
}
