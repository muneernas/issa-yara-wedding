import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type KeyboardEvent, type MouseEvent } from "react";
import { EnvelopeFlap } from "./EnvelopeFlap";
import { FlapAccent } from "./FlapAccent";
import { InvitationCard } from "./InvitationCard";
import { WaxSeal } from "./WaxSeal";
import { easeLuxe, type EnvelopeStage } from "./timing";

type Props = {
  stage: EnvelopeStage;
  onOpen: () => void;
  label: string;
};

export function WeddingEnvelope({ stage, onOpen, label }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const idle = stage === "idle";
  const opening = stage === "opening";
  const pocketOpen =
    stage === "card-rising" || stage === "card-expanding" || stage === "revealed";
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 20 });
  const sy = useSpring(my, { stiffness: 55, damping: 20 });
  const rotateX = useTransform(sy, [-36, 36], [2, -2]);
  const rotateY = useTransform(sx, [-36, 36], [-2.8, 2.8]);

  const onMove = (e: MouseEvent) => {
    if (!idle || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 64);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 64);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!idle) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      className={`wedding-envelope ${idle ? "is-idle" : "is-busy"}`}
      aria-label={label}
      disabled={!idle}
      onClick={() => idle && onOpen()}
      onKeyDown={onKeyDown}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: idle ? rotateX : 0,
        rotateY: idle ? rotateY : 0,
        transformPerspective: 1400,
      }}
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={
        opening
          ? { opacity: 1, y: 0, scale: 1.025 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      transition={{ duration: opening ? 0.28 : 1, ease: easeLuxe }}
    >
      <div className="wedding-envelope__shadow" aria-hidden="true" />

      <div className="wedding-envelope__scene">
        <div className="wedding-envelope__body" aria-hidden="true">
          <span className="wedding-envelope__paper" />
          <span className="wedding-envelope__grain" />
          <span className="wedding-envelope__edge" />
        </div>

        <div className="wedding-envelope__liner" aria-hidden="true" />

        <div className={`wedding-envelope__pocket ${pocketOpen ? "is-open" : ""}`}>
          <InvitationCard stage={stage} />
        </div>

        <EnvelopeFlap side="left" stage={stage} />
        <EnvelopeFlap side="right" stage={stage} />
        <EnvelopeFlap side="bottom" stage={stage} />
        <EnvelopeFlap side="top" stage={stage}>
          <FlapAccent />
        </EnvelopeFlap>

        <WaxSeal stage={stage} />
      </div>
    </motion.button>
  );
}
