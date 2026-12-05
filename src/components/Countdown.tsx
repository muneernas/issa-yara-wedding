import { motion } from "framer-motion";
import { useCountdown } from "../hooks/useCountdown";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import "./Countdown.css";

type Props = {
  visible: boolean;
};

export function Countdown({ visible }: Props) {
  const { t } = useLang();
  const left = useCountdown(wedding.dateISO);

  const items = left.ready
    ? [
        { value: left.days, label: t.days },
        { value: left.hours, label: t.hours },
        { value: left.minutes, label: t.minutes },
        { value: left.seconds, label: t.seconds },
      ]
    : null;

  if (!items) return null;

  return (
    <motion.div
      className="countdown"
      initial={{ opacity: 0, y: 18 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="countdown__row" role="timer" aria-live="polite">
        {items.map((item, i) => (
          <div key={item.label} className="countdown__cell">
            {i > 0 && <span className="countdown__divider" aria-hidden="true" />}
            <div className="countdown__block">
              <span className="countdown__value">
                {String(item.value).padStart(2, "0")}
              </span>
              <span className="countdown__label">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
