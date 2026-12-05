import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { toggleMusic, useMusic } from "../lib/music";
import "./MusicButton.css";

type Props = {
  visible: boolean;
};

export function MusicButton({ visible }: Props) {
  const { t } = useLang();
  const { playing, available } = useMusic();

  if (!available) return null;

  return (
    <motion.button
      type="button"
      className={`music-btn ${visible ? "is-live" : ""} ${playing ? "is-playing" : ""}`}
      onClick={() => void toggleMusic()}
      aria-label={t.music}
      aria-pressed={playing}
      initial={{ opacity: 0 }}
      animate={visible ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <span className="music-btn__icon" aria-hidden="true">
        {playing ? "♫" : "♪"}
      </span>
      {playing && <span className="music-btn__pulse" aria-hidden="true" />}
    </motion.button>
  );
}
