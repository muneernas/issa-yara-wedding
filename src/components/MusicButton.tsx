import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { asset } from "../lib/asset";
import "./MusicButton.css";

type Props = {
  visible: boolean;
};

export function MusicButton({ visible }: Props) {
  const { t } = useLang();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const audio = new Audio(asset("music.mp3"));
    audio.loop = true;
    audio.volume = 0.28;
    audioRef.current = audio;

    const onError = () => setAvailable(false);
    audio.addEventListener("error", onError);
    return () => {
      audio.pause();
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || !available) {
      setPlaying((p) => !p);
      return;
    }
    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
      }
    } catch {
      setPlaying(false);
    }
  };

  if (!available) return null;

  return (
    <motion.button
      type="button"
      className={`music-btn ${visible ? "is-live" : ""} ${playing ? "is-playing" : ""}`}
      onClick={toggle}
      aria-label={t.music}
      aria-pressed={playing}
      initial={{ opacity: 0 }}
      animate={visible ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <span className="music-btn__icon" aria-hidden="true">
        ♫
      </span>
      {playing && <span className="music-btn__pulse" aria-hidden="true" />}
    </motion.button>
  );
}
