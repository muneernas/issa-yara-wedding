/** Centralized envelope opening timeline (ms) — polish pass. */
export const ENVELOPE_TIMING = {
  opening: 0,
  /** ~300ms click response, then seal */
  sealRelease: 300,
  sealReleaseDuration: 320,
  /** flap opens after seal starts lifting */
  flapOpen: 580,
  flapOpenDuration: 620,
  /** card rises from inside */
  cardRise: 1180,
  cardRiseDuration: 820,
  /** card expands toward viewer */
  cardExpand: 1980,
  cardExpandDuration: 1000,
  /** handoff to hero */
  revealed: 3100,
  reducedMotion: 420,
} as const;

export type EnvelopeStage =
  | "idle"
  | "opening"
  | "seal-releasing"
  | "flap-opening"
  | "card-rising"
  | "card-expanding"
  | "revealed";

export const easeLuxe = [0.22, 1, 0.36, 1] as const;
export const easeSoft = [0.4, 0, 0.2, 1] as const;
