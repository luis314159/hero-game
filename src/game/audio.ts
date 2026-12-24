/** Tiny synthesized sound effects and music (no audio files). */
import type { GameEvent } from "./physics";
import { TRACKS } from "./tracks";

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
  else if (event === "flip") { beep(330, 0.1, 0, 0.08); beep(660, 0.14, 0.05, 0.08); }
  else if (event === "portal") [392, 523, 698, 932].forEach((f, i) => beep(f, 0.12, i * 0.05, 0.08, "sine"));
  else if (event === "stomp") { beep(260, 0.08, 0, 0.12, "square"); beep(120, 0.16, 0.05, 0.12, "square"); }
  else if (event === "boss") [220, 165, 110, 82, 440, 660].forEach((f, i) => beep(f, 0.25, i * 0.1, 0.12, "sawtooth"));
  else if (event === "memory") { beep(659, 0.4, 0, 0.07, "sine"); beep(988, 0.5, 0.14, 0.07, "sine"); }
  else if (event === "task") [660, 880, 1100].forEach((f, i) => beep(f, 0.14, i * 0.07, 0.09, "square"));
  else if (event === "size") [300, 380, 480, 600].forEach((f, i) => beep(f, 0.1, i * 0.05, 0.09, "sine"));
  else if (event === "smash") { beep(90, 0.3, 0, 0.16, "sawtooth"); beep(60, 0.35, 0.05, 0.14, "square"); }
  else if (event === "load") beep(200, 0.1, 0, 0.1, "square");
  else if (event === "cannon") { beep(70, 0.35, 0, 0.18, "square"); beep(500, 0.3, 0.04, 0.07); }
  else if (event === "pinata") { beep(150, 0.12, 0, 0.14, "square"); [880, 1046, 1318, 1568].forEach((f, i) => beep(f, 0.12, 0.08 + i * 0.05, 0.07)); }
  else [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.35, i * 0.13));
}

let noise: AudioBuffer | null = null;

function voice(ctx: AudioContext, out: AudioNode, type: OscillatorType, midi: number, at: number, length: number, volume: number, wobble = 0): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(440 * 2 ** ((midi - 69) / 12), at);
  if (wobble) {
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = 5.5;
    depth.gain.value = wobble;
    lfo.connect(depth).connect(osc.frequency);
    lfo.start(at);
    lfo.stop(at + length);
  }
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.linearRampToValueAtTime(volume, at + 0.012);
  gain.gain.setValueAtTime(volume, at + length * 0.6);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

/** Drum hit from a shaped noise burst, or a falling sine for the kick. */
function drum(ctx: AudioContext, out: AudioNode, kind: "kick" | "snare" | "hat", at: number): void {
  const gain = ctx.createGain();
  if (kind === "kick") {
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(150, at);
    osc.frequency.exponentialRampToValueAtTime(45, at + 0.11);
    gain.gain.setValueAtTime(0.13, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.14);
    osc.connect(gain).connect(out);
    osc.start(at);
    osc.stop(at + 0.15);
    return;
  }
  if (!noise) {
    noise = ctx.createBuffer(1, ctx.sampleRate / 4, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  source.buffer = noise;
  filter.type = "highpass";
  filter.frequency.value = kind === "hat" ? 7000 : 1500;
  const length = kind === "hat" ? 0.035 : 0.13;
  gain.gain.setValueAtTime(kind === "hat" ? 0.022 : 0.055, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  source.connect(filter).connect(gain).connect(out);
  source.start(at);
  source.stop(at + length);
}

/** Plays the level's tune in a loop; returns a function that stops it. */
export function startMusic(level: number, isMuted: () => boolean): () => void {
  const track = TRACKS[level] ?? TRACKS[1];
  const bar = track.kick.length;
  const notes = [track.a, track.b].map((part) => part.split(" "));
  const bass = track.bass.split(" ");
  // Six- and twelve-step bars are counted in triplets.
  const unit = 60 / track.bpm / (bar === 12 ? 3 : 4);
  const pitch = (degree: number): number => {
    const n = track.scale.length;
    return track.key + 12 * Math.floor(degree / n) + track.scale[((degree % n) + n) % n];
  };
  let step = 0;
  let next = 0;
  let out: GainNode | null = null;

  const schedule = (ctx: AudioContext, at: number): void => {
    if (!out) return;
    const inBar = step % bar;
    const chord = track.chords[Math.floor(step / bar) % track.chords.length];
    // Play A, A, B, B so the tune takes a while to repeat.
    const section = notes[Math.floor(step / (bar * 8)) % 2];
    const i = step % section.length;
    const token = section[i];
    if (token !== "." && token !== "-") {
      let held = 1;
      while (section[i + held] === "-") held++;
      voice(ctx, out, track.lead, pitch(Number(token)), at, unit * held * 0.95, track.lead === "sine" || track.lead === "triangle" ? 0.055 : 0.026, track.wobble);
    }
    const low = bass[inBar % bass.length];
    if (low !== "." && low !== "-") {
      let held = 1;
      while (bass[inBar + held] === "-") held++;
      voice(ctx, out, track.low, pitch(chord + Number(low)) - 12, at, unit * held * 0.9, track.low === "triangle" || track.low === "sine" ? 0.08 : 0.035);
    }
    if (track.pad && inBar === 0) {
      for (const d of [0, 2, 4]) voice(ctx, out, "triangle", pitch(chord + d), at, unit * bar, 0.014);
    }
    for (const kind of ["kick", "snare", "hat"] as const) if (track[kind][inBar] === "x") drum(ctx, out, kind, at);
  };

  const timer = window.setInterval(() => {
    try {
      context ??= new AudioContext();
      const ctx = context;
      if (isMuted() || document.hidden) {
        out?.disconnect();
        out = null;
        next = 0;
        return;
      }
      void ctx.resume();
      if (!out) {
        out = ctx.createGain();
        out.connect(ctx.destination);
      }
      if (next < ctx.currentTime) next = ctx.currentTime + 0.05;
      while (next < ctx.currentTime + 0.18) {
        schedule(ctx, next);
        next += unit;
        step++;
      }
    } catch {
      // Audio is optional.
    }
  }, 40);
  return () => {
    window.clearInterval(timer);
    out?.disconnect();
  };
}
