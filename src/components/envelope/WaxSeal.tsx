import { motion } from "framer-motion";
import { useId } from "react";
import { useLang } from "../../context/LangContext";
import { easeLuxe, type EnvelopeStage } from "./timing";

type Props = {
  stage: EnvelopeStage;
};

export function WaxSeal({ stage }: Props) {
  const { initials, lang } = useLang();
  const uid = useId().replace(/:/g, "");
  const releasing =
    stage === "seal-releasing" ||
    stage === "flap-opening" ||
    stage === "card-rising" ||
    stage === "card-expanding" ||
    stage === "revealed";

  const body = `ws-body-${uid}`;
  const shade = `ws-shade-${uid}`;
  const rim = `ws-rim-${uid}`;
  const lift = `ws-lift-${uid}`;

  return (
    <motion.div
      className="wax-seal"
      aria-hidden="true"
      animate={
        releasing
          ? { scale: 0.72, y: -36, x: 18, rotate: -18, opacity: 0, filter: "blur(2px)" }
          : { scale: 1, y: 0, x: 0, rotate: 0, opacity: 1, filter: "blur(0px)" }
      }
      transition={{ duration: 0.42, ease: easeLuxe }}
    >
      <svg className="wax-seal__svg" viewBox="0 0 140 140">
        <defs>
          <radialGradient id={body} cx="32%" cy="26%" r="74%">
            <stop offset="0%" stopColor="#f3e6c8" />
            <stop offset="22%" stopColor="#e2c98a" />
            <stop offset="55%" stopColor="#c9a45a" />
            <stop offset="82%" stopColor="#a67d36" />
            <stop offset="100%" stopColor="#7a5a24" />
          </radialGradient>
          <radialGradient id={shade} cx="62%" cy="78%" r="52%">
            <stop offset="0%" stopColor="rgba(70,45,15,0)" />
            <stop offset="100%" stopColor="rgba(50,32,10,0.45)" />
          </radialGradient>
          <linearGradient id={rim} x1="12%" y1="6%" x2="88%" y2="94%">
            <stop offset="0%" stopColor="rgba(255,248,230,0.75)" />
            <stop offset="45%" stopColor="rgba(180,140,70,0.25)" />
            <stop offset="100%" stopColor="rgba(70,45,15,0.45)" />
          </linearGradient>
          <filter id={lift} x="-45%" y="-45%" width="190%" height="190%">
            <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#1a120a" floodOpacity="0.38" />
            <feDropShadow dx="0" dy="1.4" stdDeviation="1.2" floodColor="#2a1a0c" floodOpacity="0.28" />
          </filter>
        </defs>
        <path
          filter={`url(#${lift})`}
          fill={`url(#${body})`}
          d="M68.2 4.8c7.4-2.2 16.8.4 24.8 4.6 7.2 3.8 11.4 9.8 18.6 12.4 7.8 2.8 15.6-.2 21.2 5.6 6.4 6.6 4.2 16.2 5.8 24.4 1.4 7.2 7.2 13.4 6.2 21.2-1.1 8.6-7.8 13.6-11.4 21.2-3.4 7.2-2.2 16.4-8.8 21.6-7 5.6-16.8 3.8-24.6 7.2-7.4 3.2-12.8 11.2-21.2 10.4-8.8-.8-13.6-9.6-19.8-15.2-5.8-5.2-14.4-6.8-18.2-14.2-4.2-8.2.8-17.6 1.6-26.4.8-8.4-4.2-16.8-.6-24.6 4-8.6 14.2-10.8 21.8-16.2C55.4 9.2 61.6 6.8 68.2 4.8Z"
        />
        <path
          fill={`url(#${shade})`}
          d="M68.2 4.8c7.4-2.2 16.8.4 24.8 4.6 7.2 3.8 11.4 9.8 18.6 12.4 7.8 2.8 15.6-.2 21.2 5.6 6.4 6.6 4.2 16.2 5.8 24.4 1.4 7.2 7.2 13.4 6.2 21.2-1.1 8.6-7.8 13.6-11.4 21.2-3.4 7.2-2.2 16.4-8.8 21.6-7 5.6-16.8 3.8-24.6 7.2-7.4 3.2-12.8 11.2-21.2 10.4-8.8-.8-13.6-9.6-19.8-15.2-5.8-5.2-14.4-6.8-18.2-14.2-4.2-8.2.8-17.6 1.6-26.4.8-8.4-4.2-16.8-.6-24.6 4-8.6 14.2-10.8 21.8-16.2C55.4 9.2 61.6 6.8 68.2 4.8Z"
        />
        <circle cx="70" cy="70" r="39" fill="none" stroke={`url(#${rim})`} strokeWidth="2.4" />
        <circle cx="70" cy="70" r="34" fill="none" stroke="rgba(90,60,25,0.22)" strokeWidth="1" />
        {/* Laurel under initials */}
        <g fill="none" stroke="#6a4a1e" strokeWidth="1.15" strokeLinecap="round" opacity="0.55">
          <path d="M48 86c6 8 14 13 22 14" />
          <path d="M92 86c-6 8-14 13-22 14" />
          <path d="M52 84c3 2 5 5 6 8M58 82c2 3 4 6 5 9M82 82c-2 3-4 6-5 9M88 84c-3 2-5 5-6 8" />
        </g>
      </svg>
      <span className={`wax-seal__letters ${lang === "ar" ? "is-ar" : ""}`}>{initials}</span>
      <span className="wax-seal__glint" />
    </motion.div>
  );
}
