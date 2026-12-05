import { useSyncExternalStore } from "react";
import { asset } from "./asset";

type State = { playing: boolean; available: boolean };

let audio: HTMLAudioElement | null = null;
let state: State = { playing: false, available: true };
const listeners = new Set<() => void>();

const set = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};

function getAudio() {
  if (!audio) {
    audio = new Audio(asset("music.mp3"));
    audio.loop = true;
    audio.volume = 0.3;
    audio.addEventListener("error", () => set({ available: false, playing: false }));
    audio.addEventListener("play", () => set({ playing: true }));
    audio.addEventListener("pause", () => set({ playing: false }));
  }
  return audio;
}

/** Call from a user gesture (e.g. the envelope click) so browsers allow playback. */
export async function playMusic() {
  try {
    await getAudio().play();
  } catch {
    set({ playing: false });
  }
}

export function pauseMusic() {
  getAudio().pause();
}

export function toggleMusic() {
  return state.playing ? pauseMusic() : playMusic();
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

export const useMusic = () => useSyncExternalStore(subscribe, () => state);
