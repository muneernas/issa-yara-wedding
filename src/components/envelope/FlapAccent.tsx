/** Gold botanical + edge definition on triangular flap */
export function FlapAccent() {
  return (
    <svg className="flap-accent" viewBox="0 0 400 220" aria-hidden="true">
      {/* Edge lines that reinforce the triangle */}
      <g fill="none" stroke="#A67D45" strokeWidth="1.4" strokeLinecap="round" opacity="0.45">
        <path d="M8 6 L200 212" />
        <path d="M392 6 L200 212" />
      </g>
      <g fill="none" stroke="#C4A574" strokeWidth="1.1" strokeLinecap="round" opacity="0.8">
        <path d="M78 48c28 22 48 52 58 88" />
        <path d="M92 62c12 8 22 22 28 36" />
        <path d="M108 78c10 6 18 16 22 28" />
        <path d="M322 48c-28 22-48 52-58 88" />
        <path d="M308 62c-12 8-22 22-28 36" />
        <path d="M292 78c-10 6-18 16-22 28" />
      </g>
      <g fill="#C4A574" opacity="0.75">
        <circle cx="96" cy="70" r="1.7" />
        <circle cx="112" cy="92" r="1.5" />
        <circle cx="124" cy="112" r="1.4" />
        <circle cx="304" cy="70" r="1.7" />
        <circle cx="288" cy="92" r="1.5" />
        <circle cx="276" cy="112" r="1.4" />
      </g>
    </svg>
  );
}
