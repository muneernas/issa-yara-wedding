import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { wedding } from "../config";
import {
  fetchRsvpLink,
  loadStoredResponseId,
  readRsvpToken,
  saveStoredResponseId,
  submitRsvp,
} from "../lib/rsvp";
import { Botanical } from "./Botanical";
import "./Rsvp.css";

const ease = [0.22, 1, 0.36, 1] as const;

type Status = "loading" | "idle" | "sending" | "done" | "error" | "invalid";

const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

function StepBloom() {
  return (
    <span className="rsvp__bloom" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="3.2" fill="currentColor" opacity="0.95" />
        <ellipse cx="16" cy="7.2" rx="3.4" ry="5.2" fill="currentColor" opacity="0.72" />
        <ellipse cx="16" cy="24.8" rx="3.4" ry="5.2" fill="currentColor" opacity="0.72" />
        <ellipse cx="7.2" cy="16" rx="5.2" ry="3.4" fill="currentColor" opacity="0.72" />
        <ellipse cx="24.8" cy="16" rx="5.2" ry="3.4" fill="currentColor" opacity="0.72" />
        <ellipse cx="9.6" cy="9.6" rx="4.2" ry="2.8" transform="rotate(-45 9.6 9.6)" fill="currentColor" opacity="0.55" />
        <ellipse cx="22.4" cy="9.6" rx="4.2" ry="2.8" transform="rotate(45 22.4 9.6)" fill="currentColor" opacity="0.55" />
        <ellipse cx="9.6" cy="22.4" rx="4.2" ry="2.8" transform="rotate(45 9.6 22.4)" fill="currentColor" opacity="0.55" />
        <ellipse cx="22.4" cy="22.4" rx="4.2" ry="2.8" transform="rotate(-45 22.4 22.4)" fill="currentColor" opacity="0.55" />
      </svg>
    </span>
  );
}

export function Rsvp() {
  const { t, lang } = useLang();
  const ar = lang === "ar";
  const token = readRsvpToken();

  const [maxGuests, setMaxGuests] = useState(0);
  const [attending, setAttending] = useState<boolean | null>(null);
  const [count, setCount] = useState(1);
  const [names, setNames] = useState<string[]>(() => Array(12).fill(""));
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>(token ? "loading" : "invalid");
  const [error, setError] = useState("");

  const num = (n: number) => n.toLocaleString(ar ? "ar-EG" : "en");
  const deadline = ar ? wedding.rsvp.deadlineAr : wedding.rsvp.deadlineEn;

  useEffect(() => {
    if (!token) {
      setStatus("invalid");
      return;
    }

    let cancelled = false;
    const storedId = loadStoredResponseId(token);

    (async () => {
      try {
        const info = await fetchRsvpLink(token, storedId);
        if (cancelled) return;
        setMaxGuests(info.maxGuests);
        setCount(info.maxGuests);

        if (info.previous) {
          setAttending(info.previous.status === "accepted");
          setCount(Math.max(1, info.previous.guest_count || info.maxGuests));
          setNames((prev) => {
            const next = [...prev];
            info.previous!.attendee_names.forEach((n, i) => {
              next[i] = n;
            });
            return next;
          });
          setStatus("done");
        } else {
          setStatus("idle");
        }
      } catch {
        if (!cancelled) setStatus("invalid");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  const seatsLine =
    maxGuests === 1
      ? t.rsvpSeats1
      : maxGuests === 2
        ? t.rsvpSeats2
        : fill(t.rsvpSeatsMany, { n: num(maxGuests) });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || attending === null || maxGuests < 1) return;
    setError("");

    const going = attending ? names.slice(0, count).map((n) => n.trim()) : [];
    if (attending && going.some((n) => !n)) {
      setError(t.rsvpNeedName);
      return;
    }

    setStatus("sending");
    try {
      const result = await submitRsvp(token, {
        attending,
        guestCount: attending ? count : 0,
        attendeeNames: going,
        notes: message.trim(),
        language: lang,
      });
      saveStoredResponseId(token, result.id);
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : t.rsvpError);
    }
  };

  const confirmedNames = names.slice(0, count).map((n) => n.trim()).filter(Boolean);

  return (
    <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title">
      <Botanical name="olive-long" className="rv-olive" origin="0% 85%" sway={2} speed={24} />
      <Botanical name="eucalyptus-drape" className="rv-euca" origin="85% 0%" sway={2.4} delay={1.4} speed={18} />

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
        {status === "loading" ? (
          <p className="rsvp__need">{t.rsvpSending}</p>
        ) : status === "invalid" || !token ? (
          <p className="rsvp__need">{t.rsvpNeedLink}</p>
        ) : status === "done" ? (
          <motion.div
            className={`rsvp__done ${attending ? "is-yes" : "is-no"}`}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="rsvp__done-burst" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <span className="rsvp__check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <p className="rsvp__done-title">{attending ? t.rsvpThanksYes : t.rsvpThanksNo}</p>
            <p className="rsvp__done-text">{attending ? t.rsvpThanksYesSub : t.rsvpThanksNoSub}</p>
            {attending && confirmedNames.length > 0 && (
              <ul className="rsvp__done-names">
                {confirmedNames.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            )}
            <p className="rsvp__done-couple">
              {t.groomFirst} <span>{t.and}</span> {t.brideFirst}
            </p>
            <p className="rsvp__done-locked">{t.rsvpLocked}</p>
          </motion.div>
        ) : (
          <form className="rsvp__form" onSubmit={submit} noValidate>
            <div className="rsvp__who">
              <p className="rsvp__seats">{seatsLine}</p>
            </div>

            <fieldset className="rsvp__step">
              <legend>
                <StepBloom />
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
                  {maxGuests > 1 && (
                    <fieldset className="rsvp__step">
                      <legend>
                        <StepBloom />
                        {t.rsvpStep2}
                        <em>({fill(t.rsvpUpTo, { n: num(maxGuests) })})</em>
                      </legend>
                      <div className="rsvp__counts">
                        {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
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
                      <StepBloom />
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
                          inputMode="text"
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
