import { motion } from "framer-motion";
import { useLang } from "../../context/LangContext";
import { wedding } from "../../config";
import { easeLuxe, type EnvelopeStage } from "./timing";

type Props = {
  stage: EnvelopeStage;
};

export function InvitationCard({ stage }: Props) {
  const { t, initials, lang } = useLang();
  const rising =
    stage === "card-rising" || stage === "card-expanding" || stage === "revealed";
  const expanding = stage === "card-expanding" || stage === "revealed";

  return (
    <motion.div
      className={`invite-card ${expanding ? "is-expanding" : ""} ${rising ? "is-rising" : ""}`}
      aria-hidden="true"
      animate={
        expanding
          ? { y: "-26%", scale: 1.58, opacity: 1 }
          : rising
            ? { y: "-46%", scale: 1.05, opacity: 1 }
            : { y: "54%", scale: 0.94, opacity: 0 }
      }
      transition={{ duration: expanding ? 1.0 : 0.82, ease: easeLuxe }}
    >
      <span className="invite-card__grain" />
      <span className="invite-card__frame" />

      <p className={`invite-card__mono ${lang === "ar" ? "is-ar" : ""}`}>{initials}</p>
      <span className="invite-card__rule" />

      <h2 className={`invite-card__names ${lang === "ar" ? "is-ar" : ""}`}>
        <span>{t.groomFirst}</span>
        <em className={lang === "ar" ? "is-ar" : ""}>{t.and}</em>
        <span>{t.brideFirst}</span>
      </h2>

      <p className="invite-card__married">{t.marriedLine}</p>
      <p className="invite-card__date">{t.date}</p>
      <p className="invite-card__place">{t.cityLine}</p>
      <p className="invite-card__iso" aria-hidden="true">
        {wedding.dateISO}
      </p>
    </motion.div>
  );
}
