import { AnimatePresence, motion } from "framer-motion";
import { useCountdown } from "../hooks/useCountdown";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import "./Countdown.css";

type Props = {
  visible: boolean;
};

/** A number that slides in from above whenever it changes. */
function Ticker({ value }: { value: string }) {
  return (
    <span className="countdown__value">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          className="countdown__digits"
          initial={{ y: "-65%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "65%", opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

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
              <Ticker value={String(item.value).padStart(2, "0")} />
              <span className="countdown__label">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
