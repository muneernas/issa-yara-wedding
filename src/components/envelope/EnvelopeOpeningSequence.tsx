import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "../../context/LangContext";
import { LangToggle } from "../LangToggle";
import { easeLuxe } from "./timing";
import "./envelope.css";

type Props = {
  onRevealStart?: () => void;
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

export function EnvelopeOpeningSequence({ onRevealStart, onComplete }: Props) {
  const { t, lang, initials } = useLang();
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
  }, [isOpen, schedule, finishToSite]);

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
                    {/* Covers baked A&R on the flap art with I&Y / ع&ي */}
                    <div className={`photo-hero__seal ${lang === "ar" ? "is-ar" : ""}`}>
                      <svg className="photo-hero__seal-svg" viewBox="0 0 120 120" aria-hidden="true">
                        <defs>
                          <radialGradient id="sealGold" cx="32%" cy="28%" r="72%">
                            <stop offset="0%" stopColor="#f3e6c8" />
                            <stop offset="35%" stopColor="#e0c48a" />
                            <stop offset="70%" stopColor="#c9a45a" />
                            <stop offset="100%" stopColor="#8a6528" />
                          </radialGradient>
                        </defs>
                        <path
                          fill="url(#sealGold)"
                          d="M58 6c8-2 18 1 26 5 8 4 12 10 20 13 8 3 16 0 22 6 7 7 4 16 6 24 1 7 7 14 6 22-1 9-8 14-12 22-3 7-2 16-9 21-7 6-17 4-25 7-7 3-13 11-21 10-9-1-14-9-20-15-6-5-14-7-18-14-4-8 1-17 2-26 1-8-4-16-1-24 4-9 14-11 22-16C46 10 52 8 58 6Z"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="42"
                          fill="none"
                          stroke="rgba(90,60,25,0.25)"
                          strokeWidth="1.1"
                        />
                        <path
                          d="M42 78c6 7 13 11 18 12M78 78c-6 7-13 11-18 12"
                          fill="none"
                          stroke="#6a4a1e"
                          strokeWidth="1.1"
                          strokeLinecap="round"
                          opacity="0.45"
                        />
                      </svg>
                      <span className="photo-hero__seal-letters">{initials}</span>
                    </div>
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
