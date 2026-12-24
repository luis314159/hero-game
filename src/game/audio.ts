/** Tiny synthesized sound effects and music (no audio files). */
import type { GameEvent } from "./physics";

let context: AudioContext | null = null;

function beep(freq: number, duration: number, delay = 0, volume = 0.1, type: OscillatorType = "triangle"): void {
  try {
    context ??= new AudioContext();
    void context.resume();
    const start = context.currentTime + delay;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain).connect(context.destination);
    osc.start(start);
    osc.stop(start + duration);
  } catch {
    // Audio is optional.
  }
}

export function playSound(event: GameEvent): void {
  if (event === "jump") beep(420, 0.15);
  else if (event === "land") beep(110, 0.08);
  else if (event === "rune") { beep(760, 0.2); beep(1140, 0.25, 0.06); }
  else if (event === "fall") beep(180, 0.25);
  else if (event === "pickup") beep(900, 0.12, 0, 0.07);
  else if (event === "hurt") beep(140, 0.3, 0, 0.12, "sawtooth");
  else if (event === "dog") { beep(500, 0.08, 0, 0.14, "square"); beep(640, 0.1, 0.14, 0.14, "square"); }
  else if (event === "spring") { beep(300, 0.12); beep(600, 0.18, 0.06); }
  else [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.35, i * 0.13));
}

/** Looping bass line and arpeggio; returns a function that stops it. */
export function startMusic(level: number, isMuted: () => boolean): () => void {
  const roots = [110, 98, 87.3, 130.8];
  const shift = 1 + (level % 4) * 0.09;
  const beat = Math.max(125, 210 - level * 8);
  let step = 0;
  const timer = window.setInterval(() => {
    if (isMuted() || document.hidden) return;
    const root = roots[Math.floor(step / 8) % roots.length] * shift;
    if (step % 4 === 0) beep(root, 0.3, 0, 0.05, "square");
    beep(root * [2, 3, 4, 3][step % 4], 0.14, 0, 0.022);
    step++;
  }, beat);
  return () => window.clearInterval(timer);
}
