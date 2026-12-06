import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "../../context/LangContext";
import { LangToggle } from "../LangToggle";
import { easeLuxe } from "./timing";
import "./envelope.css";

type Props = {
  onRevealStart?: () => void;
  onOpenStart?: () => void;
  onComplete: () => void;
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Photographic layered envelope opener from the approved index (1).html.
 * Full-viewport stage · flap open · card rise · then handoff to the site.
 * Language toggle / i18n / RTL left intact.
 */
const asset = (file: string) =>
  `${import.meta.env.BASE_URL}${file.replace(/^\//, "")}`;

export function EnvelopeOpeningSequence({ onRevealStart, onOpenStart, onComplete }: Props) {
  const { t, lang } = useLang();
  const [mounted, setMounted] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [flapBehind, setFlapBehind] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const started = useRef(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const schedule = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  useEffect(() => () => clearTimers(), []);

  const finishToSite = useCallback(() => {
    if (exiting) return;
    setExiting(true);
    onRevealStart?.();
    schedule(() => setMounted(false), 700);
    schedule(() => onComplete(), 1000);
  }, [exiting, onRevealStart, onComplete, schedule]);

  const startOpen = useCallback(() => {
    if (started.current || isOpen) return;
    started.current = true;
    onOpenStart?.();
    setIsOpen(true);

    if (prefersReducedMotion()) {
      setFlapBehind(true);
      setRevealed(true);
      schedule(finishToSite, 350);
      return;
    }

    schedule(() => setFlapBehind(true), 520);
    schedule(() => setRevealed(true), 2250);
    /* Hold on the opened card longer, then fade into the hero */
    schedule(finishToSite, 6200);
  }, [isOpen, schedule, finishToSite, onOpenStart]);

  const stageClass = [
    "photo-hero__stage",
    isOpen ? "is-open" : "",
    flapBehind ? "flap-behind" : "",
    revealed ? "is-revealed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <AnimatePresence>
      {mounted && (
        <motion.div
          className="envelope-sequence"
          key="envelope-sequence"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: easeLuxe }}
        >
          <div className="envelope-sequence__lang">
            <LangToggle tone="dark" />
          </div>

          <header className="photo-hero">
            <div className={stageClass} id="invite-stage">
              <div className="photo-hero__scene">
                <img
                  className="photo-hero__bg"
                  src={asset("hero-bg.webp")}
                  width={1211}
                  height={1299}
                  alt=""
                  draggable={false}
                />

                <div className="photo-hero__liner" aria-hidden="true" />

                <article
                  className="photo-hero__card"
                  aria-hidden={!isOpen}
                  lang={lang}
                >
                  <div className="photo-hero__card-face">
                    <p className="photo-hero__kicker">{t.together}</p>
                    <h1 className="photo-hero__names">
                      {t.groomFirst} {t.and} {t.brideFirst}
                    </h1>
                    <p className="photo-hero__line">{t.inviteYou}</p>
                    <p className="photo-hero__date">{t.date}</p>
                    <p className="photo-hero__place">{t.cityLine}</p>
                  </div>
                </article>

                <img
                  className="photo-hero__pocket"
                  src={asset("envelope-pocket.webp")}
                  alt=""
                  width={811}
                  height={521}
                  draggable={false}
                />

                <span className="photo-hero__label" aria-hidden="true">
                  {t.openHint}
                </span>

                <button
                  type="button"
                  className="photo-hero__hit photo-hero__hit--envelope"
                  aria-label={t.openHint}
                  disabled={isOpen}
                  onClick={startOpen}
                />
                <button
                  type="button"
                  className="photo-hero__hit photo-hero__hit--label"
                  aria-label={t.openHint}
                  disabled={isOpen}
                  onClick={startOpen}
                />

                <div className="photo-hero__flap-wrap" aria-hidden="true">
                  <div className="photo-hero__flap">
                    <img
                      src={asset("envelope-flap.webp")}
                      alt=""
                      width={811}
                      height={361}
                      draggable={false}
                    />
                    <div className="photo-hero__flap-back" />
                  </div>
                </div>

                <button
                  type="button"
                  className="photo-hero__hit photo-hero__hit--arrow"
                  aria-label={t.openHint}
                  disabled={isOpen}
                  onClick={startOpen}
                />
              </div>
            </div>
          </header>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
