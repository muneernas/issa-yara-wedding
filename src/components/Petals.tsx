import type { CSSProperties } from "react";
import { asset } from "../lib/asset";
import "./Petals.css";

const items = [
  { left: 6, size: 22, dur: 15, delay: 2, drift: 70, flutter: 3.2, hue: 0 },
  { left: 16, size: 15, dur: 19, delay: 9, drift: -50, flutter: 2.6, hue: 18 },
  { left: 27, size: 26, dur: 17, delay: 5, drift: 90, flutter: 3.8, hue: -8 },
  { left: 38, size: 14, dur: 21, delay: 12, drift: -80, flutter: 2.4, hue: 0 },
  { left: 49, size: 20, dur: 16, delay: 1, drift: 60, flutter: 3.4, hue: 22 },
  { left: 58, size: 17, dur: 20, delay: 7, drift: -70, flutter: 2.9, hue: -10 },
  { left: 69, size: 24, dur: 18, delay: 14, drift: 80, flutter: 3.6, hue: 0 },
  { left: 79, size: 15, dur: 22, delay: 4, drift: -60, flutter: 2.5, hue: 16 },
  { left: 90, size: 21, dur: 17, delay: 10, drift: -90, flutter: 3.1, hue: -6 },
];

type Props = { count?: number };

export function Petals({ count = items.length }: Props) {
  const src = asset("decor/olive-leaf.webp");
  return (
    <div className="petals" aria-hidden="true">
      {items.slice(0, count).map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              "--size": `${p.size}px`,
              "--dur": `${p.dur}s`,
              "--delay": `${-p.delay}s`,
              "--drift": `${p.drift}px`,
              "--flutter": `${p.flutter}s`,
              "--hue": `${p.hue}deg`,
            } as CSSProperties
          }
        >
          <i>
            <b>
              <img src={src} alt="" loading="lazy" decoding="async" draggable={false} />
            </b>
          </i>
        </span>
      ))}
    </div>
  );
}
