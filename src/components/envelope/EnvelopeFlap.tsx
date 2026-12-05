import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { easeLuxe, type EnvelopeStage } from "./timing";

type Side = "top" | "bottom" | "left" | "right";

type Props = {
  side: Side;
  stage: EnvelopeStage;
  children?: ReactNode;
};

const openedStages: EnvelopeStage[] = [
  "flap-opening",
  "card-rising",
  "card-expanding",
  "revealed",
];

export function EnvelopeFlap({ side, stage, children }: Props) {
  const open = openedStages.includes(stage);

  if (side === "top") {
    return (
      <motion.div
        className="env-flap env-flap--top"
        aria-hidden="true"
        style={{
          transformOrigin: "top center",
          transformStyle: "preserve-3d",
          transformPerspective: 1600,
        }}
        animate={open ? { rotateX: -168 } : { rotateX: 0 }}
        transition={{ duration: 0.62, ease: easeLuxe }}
      >
        <div className="env-flap__face env-flap__face--front">
          <svg
            className="env-flap__triangle"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="flapPaper" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fffaf2" />
                <stop offset="42%" stopColor="#f0e2cc" />
                <stop offset="100%" stopColor="#dcc39a" />
              </linearGradient>
              <linearGradient id="flapEdgeL" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(166,125,69,0)" />
                <stop offset="48%" stopColor="rgba(166,125,69,0)" />
                <stop offset="50%" stopColor="rgba(212,185,120,0.95)" />
                <stop offset="52%" stopColor="rgba(166,125,69,0)" />
                <stop offset="100%" stopColor="rgba(166,125,69,0)" />
              </linearGradient>
              <filter id="flapShade" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#2a1a0c" floodOpacity="0.28" />
              </filter>
            </defs>
            <polygon
              points="0,0 100,0 50,100"
              fill="url(#flapPaper)"
              filter="url(#flapShade)"
            />
            <polygon
              points="0,0 100,0 50,100"
              fill="none"
              stroke="rgba(140,105,65,0.35)"
              strokeWidth="0.4"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1="0"
              x2="50"
              y2="100"
              stroke="#c4a574"
              strokeWidth="0.55"
              opacity="0.85"
            />
            <line
              x1="100"
              y1="0"
              x2="50"
              y2="100"
              stroke="#c4a574"
              strokeWidth="0.55"
              opacity="0.85"
            />
          </svg>
          <span className="env-flap__grain env-flap__grain--tri" />
          {children}
        </div>
        <div className="env-flap__face env-flap__face--back">
          <svg
            className="env-flap__triangle"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="0,0 100,0 50,100" fill="#e8dcc8" />
          </svg>
        </div>
      </motion.div>
    );
  }

  return (
    <div className={`env-flap env-flap--${side}`} aria-hidden="true">
      <span className="env-flap__paper" />
      <span className="env-flap__grain" />
    </div>
  );
}
