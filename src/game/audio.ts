/** Tiny synthesized sound effects (no audio files). */
import type { GameEvent } from "./physics";

let context: AudioContext | null = null;

function beep(freq: number, duration: number, delay = 0): void {
  try {
    context ??= new AudioContext();
    void context.resume();
    const start = context.currentTime + delay;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.1, start);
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
  else [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.35, i * 0.13));
}
