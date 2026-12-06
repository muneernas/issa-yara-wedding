import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import { Botanical } from "./Botanical";
import "./Rsvp.css";

const ease = [0.22, 1, 0.36, 1] as const;

type Status = "idle" | "sending" | "done" | "error";

/** Personal link: ?name=Philip%20%26%20Nelli&seats=4 */
function readGuest() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("name")?.trim() ?? "";
  const seats = Math.floor(Number(params.get("seats")));
  if (!name || !Number.isFinite(seats) || seats < 1) return null;
  return { name, seats: Math.min(seats, 12) };
}

const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

export function Rsvp() {
  const { t, lang } = useLang();
  const ar = lang === "ar";
  const guest = useMemo(readGuest, []);
  const storeKey = guest ? `rsvp:${guest.name}` : "";

  const saved = useMemo(() => {
    if (!storeKey) return null;
    try {
      return JSON.parse(localStorage.getItem(storeKey) ?? "null") as {
        attending: boolean;
      } | null;
    } catch {
      return null;
    }
  }, [storeKey]);

  const [attending, setAttending] = useState<boolean | null>(saved ? saved.attending : null);
  const [count, setCount] = useState(guest?.seats ?? 1);
  const [names, setNames] = useState<string[]>(() => Array(12).fill(""));
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>(saved ? "done" : "idle");
  const [error, setError] = useState("");

  const num = (n: number) => n.toLocaleString(ar ? "ar-EG" : "en");
  const deadline = ar ? wedding.rsvp.deadlineAr : wedding.rsvp.deadlineEn;

  const seatsLine = guest
    ? guest.seats === 1
      ? t.rsvpSeats1
      : guest.seats === 2
        ? t.rsvpSeats2
        : fill(t.rsvpSeatsMany, { n: num(guest.seats) })
    : "";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!guest || attending === null) return;
    setError("");

    const going = attending ? names.slice(0, count).map((n) => n.trim()) : [];
    if (attending && going.some((n) => !n)) {
      setError(t.rsvpNeedName);
      return;
    }
    if (!wedding.rsvp.endpoint) {
      setStatus("error");
      setError(t.rsvpNotOpen);
      return;
    }

    setStatus("sending");
    try {
      await fetch(wedding.rsvp.endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          invitedAs: guest.name,
          seatsReserved: guest.seats,
          attending,
          attendingCount: attending ? count : 0,
          guests: going,
          message: message.trim(),
          language: lang,
          submittedAt: new Date().toISOString(),
        }),
      });
      try {
        localStorage.setItem(storeKey, JSON.stringify({ attending }));
      } catch {
        /* private mode: ignore */
      }
      setStatus("done");
    } catch {
      setStatus("error");
      setError(t.rsvpError);
    }
  };

  const reset = () => {
    try {
      localStorage.removeItem(storeKey);
    } catch {
      /* ignore */
    }
    setStatus("idle");
    setAttending(null);
  };

  return (
    <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title">
      <Botanical name="olive-branch" className="rv-olive" origin="0% 85%" sway={2} speed={24} />
      <Botanical name="eucalyptus-drape" className="rv-euca" origin="85% 0%" sway={2.4} delay={1.4} speed={18} />
      <Botanical name="olive-branch" className="rv-olive2" flip origin="100% 85%" sway={1.8} delay={2.4} speed={20} />

      <motion.div
        className="rsvp__head"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease }}
      >
        <p className="eyebrow">{t.rsvpEyebrow}</p>
        <h2 id="rsvp-title" className="section-title">
          {t.rsvpTitle}
        </h2>
        <p className="rsvp__deadline">
          <span className="rsvp__deadline-dot" aria-hidden="true" />
          {fill(t.rsvpDeadline, { date: deadline })}
        </p>
      </motion.div>

      <motion.div
        className="rsvp__card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1, ease, delay: 0.1 }}
      >
        {!guest ? (
          <p className="rsvp__need">{t.rsvpNeedLink}</p>
        ) : status === "done" ? (
          <div className="rsvp__done">
            <span className="rsvp__check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <p className="rsvp__done-text">{attending ? t.rsvpThanksYes : t.rsvpThanksNo}</p>
            <button type="button" className="rsvp__link" onClick={reset}>
              {t.rsvpChange}
            </button>
          </div>
        ) : (
          <form className="rsvp__form" onSubmit={submit} noValidate>
            <div className="rsvp__who">
              <p className="rsvp__dear">{fill(t.rsvpDear, { name: guest.name })}</p>
              <p className="rsvp__seats">{seatsLine}</p>
            </div>

            <fieldset className="rsvp__step">
              <legend>
                <span className="rsvp__num">1</span>
                {t.rsvpStep1}
              </legend>
              <div className="rsvp__choices">
                <button
                  type="button"
                  className={`rsvp__choice ${attending === true ? "is-on" : ""}`}
                  aria-pressed={attending === true}
                  onClick={() => setAttending(true)}
                >
                  {t.rsvpAccept}
                </button>
                <button
                  type="button"
                  className={`rsvp__choice ${attending === false ? "is-on is-no" : ""}`}
                  aria-pressed={attending === false}
                  onClick={() => setAttending(false)}
                >
                  {t.rsvpDecline}
                </button>
              </div>
            </fieldset>

            <AnimatePresence initial={false}>
              {attending === true && (
                <motion.div
                  key="yes"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  style={{ overflow: "hidden" }}
                >
                  {guest.seats > 1 && (
                    <fieldset className="rsvp__step">
                      <legend>
                        <span className="rsvp__num">2</span>
                        {t.rsvpStep2}
                        <em>({fill(t.rsvpUpTo, { n: num(guest.seats) })})</em>
                      </legend>
                      <div className="rsvp__counts">
                        {Array.from({ length: guest.seats }, (_, i) => i + 1).map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`rsvp__count ${count === n ? "is-on" : ""}`}
                            aria-pressed={count === n}
                            onClick={() => setCount(n)}
                          >
                            {num(n)}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  <fieldset className="rsvp__step">
                    <legend>
                      <span className="rsvp__num">{guest.seats > 1 ? 3 : 2}</span>
                      {t.rsvpStep3}
                    </legend>
                    <div className="rsvp__names">
                      {Array.from({ length: count }, (_, i) => (
                        <input
                          key={i}
                          type="text"
                          value={names[i]}
                          placeholder={`${t.rsvpNamePlaceholder} ${count > 1 ? num(i + 1) : ""}`.trim()}
                          onChange={(e) =>
                            setNames((prev) => prev.map((v, j) => (j === i ? e.target.value : v)))
                          }
                          autoComplete="name"
                        />
                      ))}
                    </div>
                  </fieldset>
                </motion.div>
              )}
            </AnimatePresence>

            {attending !== null && (
              <label className="rsvp__message">
                <span>{t.rsvpMessage}</span>
                <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
            )}

            {error && (
              <p className="rsvp__error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="rsvp__send"
              disabled={attending === null || status === "sending"}
            >
              {status === "sending" ? t.rsvpSending : t.rsvpSend}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
