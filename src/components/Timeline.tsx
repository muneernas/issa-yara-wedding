import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import "./Timeline.css";

const mapUrl = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export function Timeline() {
  const { t, lang } = useLang();
  const ar = lang === "ar";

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
      icon: "glass" as const,
    },
  ];

  return (
    <section className="timeline" id="details" aria-labelledby="timeline-title">
      <div className="timeline__head">
        <p className="eyebrow">{t.timelineEyebrow}</p>
        <h2 id="timeline-title" className="section-title">
          {t.timelineTitle}
        </h2>
        <p className="timeline__date">{t.date}</p>
      </div>

      <ol className="timeline__list">
        {events.map((e, i) => (
          <motion.li
            key={e.id}
            className="timeline__item"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
          >
            <div className="timeline__time">
              <span className="timeline__clock">{e.clock}</span>
              <span className="timeline__period">{e.period}</span>
            </div>

            <div className="timeline__node" aria-hidden="true">
              <span className="timeline__dot">
                {e.icon === "cross" ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                    <path d="M12 3v18M6 9h12" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
                  </svg>
                )}
              </span>
            </div>

            <div className="timeline__card">
              <p className="timeline__label">{e.label}</p>
              <p className="timeline__note">{e.note}</p>
              <p className="timeline__place">{e.place}</p>
              <a className="timeline__map" href={e.map} target="_blank" rel="noreferrer">
                {t.viewMap}
                <i aria-hidden="true" />
              </a>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
