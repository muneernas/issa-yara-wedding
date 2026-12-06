import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { asset } from "../lib/asset";
import "./Botanical.css";

export type BotanicalName =
  | "lemon-branch"
  | "eucalyptus-drape"
  | "olive-long"
  | "jasmine-vine"
  | "daisies"
  | "peach-cascade"
  | "apricot-cluster"
  | "burgundy-cascade"
  | "green-garland";

type Props = {
  name: BotanicalName;
  /** placement class, see Botanical.css */
  className?: string;
  /** mirror horizontally */
  flip?: boolean;
  /** parallax amplitude in px (0 = none) */
  speed?: number;
  /** sway angle in degrees */
  sway?: number;
  /** animation offset in seconds */
  delay?: number;
  /** transform-origin inside the image, where the branch is "attached" */
  origin?: string;
};

export function Botanical({
  name,
  className = "",
  flip = false,
  speed = 28,
  sway = 2,
  delay = 0,
  origin = "50% 50%",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  const imgStyle = {
    "--sway": `${sway}deg`,
    "--delay": delay,
    transformOrigin: origin,
  } as CSSProperties;

  return (
    <motion.div
      ref={ref}
      className={`botanical ${className}`}
      style={reduce || !speed ? undefined : { y }}
      aria-hidden="true"
    >
      <div className="botanical__flip" style={flip ? { transform: "scaleX(-1)" } : undefined}>
        <img
          className="botanical__img"
          src={asset(`decor/${name}.webp`)}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          style={imgStyle}
        />
      </div>
    </motion.div>
  );
}
