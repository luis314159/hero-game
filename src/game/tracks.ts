/**
 * One original tune per level. Melodies and bass lines are steps of a bar:
 * a number is a scale degree (bass: counted from the bar's chord), "." is a rest
 * and "-" holds the previous note. Drums: x marks a hit.
 */
export interface Track {
  style: string;
  bpm: number;
  /** MIDI note of the key. */
  key: number;
  scale: number[];
  /** Scale degree of the chord in each bar. */
  chords: number[];
  /** Two melody sections, four bars each. */
  a: string;
  b: string;
  bass: string;
  kick: string;
  snare: string;
  hat: string;
  lead: OscillatorType;
  low: OscillatorType;
  /** Hold the chord underneath. */
  pad?: boolean;
  /** Vibrato depth on the melody, for eerie voices. */
  wobble?: number;
}

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const MINOR = [0, 2, 3, 5, 7, 8, 10];
const HARMONIC = [0, 2, 3, 5, 7, 8, 11];
const PHRYGIAN = [0, 1, 4, 5, 7, 8, 10];
const DORIAN = [0, 2, 3, 5, 7, 9, 10];
const LYDIAN = [0, 2, 4, 6, 7, 9, 11];
const MIXO = [0, 2, 4, 5, 7, 9, 10];
const WHOLE = [0, 2, 4, 6, 8, 10];
const BLUES = [0, 3, 5, 6, 7, 10];

export const TRACKS: Record<number, Track> = {
  // Cumbre: bright march.
  1: { style: "aventura", bpm: 118, key: 60, scale: MAJOR, chords: [0, 3, 4, 0], lead: "triangle", low: "square",
    a: "4 . 4 . 7 - 6 . 4 . 2 . 4 - - . 5 . 5 . 7 - 5 . 3 . 5 . 7 - - . 6 . 6 . 8 - 6 . 4 . 6 . 8 - 9 . 7 - 4 - 2 - 4 - 7 - - - . . . .",
    b: "7 . 9 . 11 - 9 . 7 . 4 . 7 - - . 10 . 9 . 7 - 5 . 7 - 9 - 10 - - . 11 . 10 . 8 - 6 . 8 . 10 . 11 - - . 9 - 7 - 9 - 11 - 14 - - - - . . .",
    bass: "0 . . . 4 . . . 0 . . . 4 . 2 .", kick: "x.......x.......", snare: "....x.......x.xx", hat: "x.x.x.x.x.x.x.x." },
  // Desierto: phrygian caravan.
  2: { style: "desierto", bpm: 96, key: 52, scale: PHRYGIAN, chords: [0, 1, 0, 6], lead: "sawtooth", low: "triangle", wobble: 5,
    a: "7 - 8 7 9 - 8 - 7 - - . 4 - 5 - 8 - 9 8 10 - 9 - 8 - - . 5 - 6 - 7 8 9 10 11 - 9 - 8 - 7 - - - . . 6 - 8 - 7 6 5 - 4 - - - - . . .",
    b: "11 - - 12 11 10 9 - 11 - 9 - 7 - - . 12 - - 13 12 11 10 - 8 - - - . . . . 9 10 9 8 7 - 9 - 8 7 6 5 4 - - - 6 - 5 - 4 - 3 - 0 - - - - - . .",
    bass: "0 . . 0 . . 4 . 0 . . 0 . . . .", kick: "x.....x.x.......", snare: "....x.......x...", hat: "..xx..xx..xx.x.x" },
  // Mar: a rolling 6/8 shanty.
  3: { style: "mar", bpm: 92, key: 50, scale: DORIAN, chords: [0, 6, 3, 0], lead: "triangle", low: "triangle",
    a: "7 - 7 9 - 11 12 - 11 9 - 7 6 - 6 8 - 10 13 - 10 8 - 6 10 - 10 12 - 14 12 - 10 9 - 8 7 - 9 11 - 9 7 - - - - .",
    b: "11 - - 14 - - 13 - 12 11 - - 10 - - 13 - - 12 - 10 8 - - 12 - 14 12 - 10 9 - 10 12 - 9 7 - - 4 - - 7 - - - - .",
    bass: "0 - - . . . 4 - - . . .", kick: "x.....x.....", snare: "...x.....x.x", hat: "x.xx.xx.xx.x" },
  // Valle de Sombra: tense minor pulse.
  4: { style: "tension", bpm: 104, key: 45, scale: HARMONIC, chords: [0, 0, 5, 4], lead: "square", low: "sawtooth",
    a: "7 . . . 9 . . . 8 . 7 . 6 . . . 7 . . . 11 . . . 9 - - - . . . . 12 . . . 11 . . . 9 . 8 . 7 . . . 6 . 8 . 11 . 13 . 11 - - - . . . .",
    b: "14 . 13 . 14 . . . 11 . 9 . 7 . . . 14 . 13 . 14 . . . 16 - - - . . . . 12 14 12 . 11 12 11 . 9 11 9 . 7 . . . 6 - 8 - 11 - 13 - 14 - - - . . . .",
    bass: "0 . 0 . 0 . 0 . 0 . 0 . 0 . 0 .", kick: "x...x...x...x...", snare: "............x...", hat: "......x.......x." },
  // Monte nevado: sleigh bells.
  5: { style: "nieve", bpm: 126, key: 65, scale: LYDIAN, chords: [0, 1, 4, 0], lead: "sine", low: "triangle", pad: true,
    a: "4 4 4 . 4 4 4 . 4 6 2 3 4 - - . 5 5 5 . 5 8 5 . 8 7 5 3 5 - - . 8 8 8 . 6 6 4 . 6 8 11 9 8 - 6 - 7 - 4 - 2 - 4 - 7 - - - . . . .",
    b: "11 . 9 . 7 . 9 . 11 11 11 - . . . . 12 . 10 . 8 . 10 . 12 12 12 - . . . . 11 13 11 8 11 13 15 - 13 . 11 . 8 . 11 - 14 - 11 - 9 - 11 - 7 - - - . . . .",
    bass: "0 . . . 4 . . . 2 . . . 4 . . .", kick: "x.......x.......", snare: "....x.......x...", hat: "xxxxxxxxxxxxxxxx" },
  // Laguna en Civic: surf rock.
  6: { style: "surf", bpm: 148, key: 52, scale: MIXO, chords: [0, 0, 3, 4], lead: "sawtooth", low: "square",
    a: "7 7 9 7 11 - 9 . 7 7 9 7 6 - 4 . 7 7 9 11 13 - 11 . 9 - 7 - . . . . 10 10 12 10 14 - 12 . 10 10 12 10 9 - 7 . 11 - 13 - 11 - 8 - 14 - - . 11 . 7 .",
    b: "14 - - 13 - - 11 - 9 . 11 . 7 - - . 14 - - 16 - - 14 - 13 . 11 . 9 - - . 17 - 16 - 14 - 12 - 10 . 12 . 14 - - . 15 14 13 12 11 10 9 8 7 - - - . . . .",
    bass: "0 . 0 . 2 . 2 . 4 . 4 . 5 . 4 .", kick: "x.....x.x.......", snare: "....x.......x...", hat: "x.x.x.x.x.x.x.x." },
  // Escenario: rock riff.
  7: { style: "rock", bpm: 132, key: 40, scale: BLUES, chords: [0, 0, 2, 0], lead: "sawtooth", low: "square",
    a: "6 . 6 7 . 6 . 8 . 6 . . 9 8 7 . 6 . 6 7 . 6 . 8 . 10 - - 9 8 7 . 8 . 8 9 . 8 . 10 . 8 . . 11 10 9 . 12 - 11 10 - 9 8 - 7 - 6 - - - . .",
    b: "12 - - - 10 - 12 - 13 - 12 10 8 - - . 12 - - - 14 - 12 - 15 - - - . . . . 14 13 12 10 14 13 12 10 14 13 12 10 8 . 10 . 12 . . 12 . . 11 10 9 8 7 6 - - . .",
    bass: "0 0 . 0 0 . 0 0 . 0 0 . 2 . 3 .", kick: "x..x..x.x..x..x.", snare: "....x.......x...", hat: "x.x.x.x.x.x.x.xx" },
  // Tectonik: electro.
  17: { style: "tectonik", bpm: 138, key: 45, scale: MINOR, chords: [0, 0, 5, 6], lead: "square", low: "sawtooth",
    a: "7 . 14 . 7 7 . 14 . 7 . 14 11 . 9 . 7 . 14 . 7 7 . 14 . 16 . 14 11 . 9 . 12 . 19 . 12 12 . 19 . 12 . 19 16 . 14 . 13 . 20 . 13 13 . 20 18 17 16 15 14 13 11 9",
    b: "14 14 . . 11 11 . . 9 9 . . 11 . 14 . 16 16 . . 14 14 . . 11 11 . . 14 . 16 . 19 . . 16 . . 14 . 19 . . 16 . . 14 . 18 - 17 - 16 - 15 - 14 . 14 . 14 14 14 14",
    bass: "0 . 0 7 . 0 . 7 0 . 0 7 . 0 7 .", kick: "x...x...x...x...", snare: "....x.......x...", hat: "..x...x...x...x." },
  // Gym: hype.
  8: { style: "gym", bpm: 142, key: 43, scale: MINOR, chords: [0, 3, 5, 4], lead: "sawtooth", low: "sawtooth",
    a: "7 - - . 7 . 9 . 7 - - . 4 - - . 10 - - . 10 . 12 . 10 - - . 7 - - . 12 - - . 12 . 14 . 16 - 14 . 12 . 9 . 11 - - - 13 - - - 14 - 15 - 16 - 18 -",
    b: "14 14 . 14 . 14 . . 16 . 14 . 11 - - . 17 17 . 17 . 17 . . 19 . 17 . 14 - - . 19 . 16 . 19 . 21 - 19 . 16 . 14 - - . 18 . 18 . 18 18 18 . 20 - - - . . . .",
    bass: "0 . . 0 . . 0 . 0 . . 0 . . 4 .", kick: "x..x....x..x....", snare: "....x.......x..x", hat: "xxx.xxx.xxx.xxxx" },
  // Rally nocturno: drum and bass.
  9: { style: "rally", bpm: 168, key: 47, scale: DORIAN, chords: [0, 2, 3, 6], lead: "triangle", low: "square", pad: true,
    a: "11 - - - - - 9 - - - 7 - - - - . 13 - - - - - 11 - - - 9 - - - - . 14 - - - - - 12 - - - 10 - - - 12 - 13 - - - - - 10 - 8 - 6 - - - - .",
    b: "14 . 14 . 11 . 14 . 16 . 14 . 11 . 9 . 16 . 16 . 13 . 16 . 18 . 16 . 13 . 11 . 17 . 17 . 14 . 17 . 19 . 17 . 14 . 12 . 13 . 15 . 17 . 20 - - - - - . . . .",
    bass: "0 . 0 . . 0 . . 0 . 0 . . 4 . 2", kick: "x.........x.....", snare: "....x.......x...", hat: "x.xxx.x.x.xxx.x." },
  // El Nahual: a creeping chase.
  13: { style: "nahual", bpm: 112, key: 38, scale: HARMONIC, chords: [0, 1, 0, 4], lead: "square", low: "sawtooth", wobble: 9,
    a: "14 . . 15 14 . . . 13 . . . . . . . 15 . . 16 15 . . . 14 . . . . . . . 14 . 15 . 17 . 18 . 17 . 15 . 14 . . . 18 - - - 17 - - - 13 - - - . . . .",
    b: "21 20 19 18 . . . . 21 20 19 18 . . . . 22 21 20 19 . . . . 22 - - - . . . . 14 14 . 14 14 . 15 15 . 15 15 . 17 17 18 18 20 - 18 - 17 - 15 - 14 - - - . . . .",
    bass: "0 . . 0 1 . . . 0 . . 0 6 . . .", kick: "x..x....x..x....", snare: "........x.......", hat: "x...x...x...x..." },
  // Fany ponchada: slow and lonely.
  10: { style: "noche", bpm: 76, key: 57, scale: MINOR, chords: [0, 5, 2, 6], lead: "sine", low: "triangle", pad: true,
    a: "4 - - - - - 2 - 4 - 7 - - - - - 9 - - - 7 - 5 - - - - - . . . . 6 - - - - - 4 - 6 - 9 - - - - - 8 - - - 6 - - - 4 - - - - - . .",
    b: "11 - - - 9 - 7 - - - - - 4 - - - 12 - - - 9 - - - 7 - - - . . . . 9 - 11 - 13 - 11 - 9 - - - 6 - - - 10 - - - 8 - - - 7 - - - - - . .",
    bass: "0 - - - - - - - 4 - - - 2 - - -", kick: "x.........x.....", snare: "....x.......x...", hat: "..x...x...x...x." },
  // Nahual Gigante: boss battle.
  18: { style: "jefe", bpm: 160, key: 36, scale: PHRYGIAN, chords: [0, 0, 1, 6], lead: "sawtooth", low: "square", pad: true,
    a: "14 . 14 . 15 - 14 . 14 . 14 . 18 - 17 . 14 . 14 . 15 - 14 . 19 - 18 - 17 - 15 - 15 . 15 . 16 - 15 . 15 . 15 . 19 - 18 . 20 . 18 . 17 . 15 . 13 - - - - - . .",
    b: "21 - - - 22 - 21 - 18 - - - 17 - 18 - 21 - - - 22 - 25 - 24 - - - - - . . 22 21 20 19 22 21 20 19 22 21 20 19 18 17 16 15 20 - 19 - 18 - 17 - 14 14 14 . 14 . . .",
    bass: "0 0 0 . 0 0 0 . 0 0 0 . 1 . 0 .", kick: "x.x...x.x.x...x.", snare: "....x.......x.xx", hat: "xxxxxxxxxxxxxxxx" },
  // Aliens: floating theremin.
  11: { style: "ovni", bpm: 88, key: 60, scale: WHOLE, chords: [0, 1, 0, 2], lead: "sine", low: "sine", pad: true, wobble: 14,
    a: "6 - - - - - - - 9 - - - 8 - - - 7 - - - - - - - 10 - - - - - . . 12 - - - 9 - - - 6 - - - 9 - - - 8 - 10 - 11 - - - - - - - . . . .",
    b: "12 . 14 . 16 . . . 14 . 12 . . . . . 13 . 15 . 17 . . . 15 - - - . . . . 18 - - 16 - - 14 - - 12 - - 9 - - - 10 - - - 14 - - - 12 - - - - - . .",
    bass: "0 - - - . . . . 3 - - - . . . .", kick: "x...............", snare: "............x...", hat: "...x...x...x...x" },
  // Carrera contra el OVNI: chiptune sprint.
  19: { style: "carrera", bpm: 176, key: 62, scale: MAJOR, chords: [0, 4, 5, 3], lead: "square", low: "square",
    a: "7 9 11 14 . 11 9 . 7 9 11 14 . 16 . . 11 13 15 18 . 15 13 . 11 13 15 18 . 20 . . 12 14 16 19 . 16 14 . 12 14 16 19 . 21 . . 10 12 14 17 19 17 14 12 17 - - - . . . .",
    b: "14 . 14 13 14 . 11 . 14 . 14 13 14 . 16 . 15 . 15 14 15 . 11 . 15 . 15 14 15 . 18 . 16 . 16 15 16 . 12 . 19 - 18 - 16 - 14 - 17 16 15 14 13 12 11 10 7 . 11 . 14 . . .",
    bass: "0 . 7 . 0 . 7 . 0 . 7 . 4 . 7 .", kick: "x...x...x...x...", snare: "..x...x...x...x.", hat: "x.x.x.x.x.x.x.x." },
  // Barrancas: huapango feel, in six.
  16: { style: "huapango", bpm: 120, key: 55, scale: MAJOR, chords: [0, 3, 4, 0], lead: "triangle", low: "triangle",
    a: "4 - 5 7 - 9 11 . 9 7 - . 5 - 7 10 - 12 14 . 12 10 - . 8 - 6 11 - 13 15 . 13 11 - . 9 11 9 7 - 4 7 - - . . .",
    b: "14 . 14 13 11 9 11 - - 7 9 11 12 . 12 10 8 7 10 - - 12 - . 15 . 15 13 11 8 11 13 15 18 - 15 14 - 11 9 - 11 14 - - . . .",
    bass: "0 . . 4 . 4 . 4 . 4 . .", kick: "x.....x.....", snare: "..x.x...x.x.", hat: "xxxxxxxxxxxx" },
  // Circo: oom-pah waltz.
  14: { style: "circo", bpm: 150, key: 58, scale: MAJOR, chords: [0, 4, 4, 0], lead: "square", low: "triangle",
    a: "11 10 11 12 11 9 7 - 9 - 11 - 15 14 15 16 15 13 11 - 13 - 15 - 18 - 17 - 16 - 15 - 13 - 11 - 14 - 11 - 9 - 7 - - - . .",
    b: "14 . 16 . 18 . 21 - - 18 - - 15 . 18 . 20 . 22 - - 20 - - 15 16 15 14 13 12 11 12 13 14 15 16 14 . 11 . 14 . 7 - - . . .",
    bass: "0 . . . 4 . . . 4 . . .", kick: "x...........", snare: "....x...x...", hat: "..x...x...x." },
  // Luna: weightless.
  12: { style: "luna", bpm: 70, key: 53, scale: LYDIAN, chords: [0, 1, 0, 4], lead: "sine", low: "sine", pad: true,
    a: "11 - - - - - - - 8 - - - - - - - 12 - - - - - - - 10 - - - 8 - - - 14 - - - - - 13 - 11 - - - - - - - 8 - - - 11 - - - 13 - - - - - . .",
    b: "18 . . . 15 . . . 14 . . . 11 . . . 19 . . . 17 . . . 15 - - - - - . . 18 - - - 21 - - - 18 - - - 14 - - - 15 - - - 13 - - - 11 - - - - - . .",
    bass: "0 - - - - - - - - - - - - - - -", kick: "................", snare: "................", hat: "....x.......x..." },
  // Ciudad 2099: synthwave.
  20: { style: "synthwave", bpm: 100, key: 49, scale: MINOR, chords: [0, 5, 2, 6], lead: "sawtooth", low: "sawtooth", pad: true,
    a: "7 - - 9 - - 11 - - - 9 - 7 - - . 9 - - 12 - - 14 - - - 12 - 9 - - . 11 - - 13 - - 16 - - - 13 - 11 - - . 13 - 12 - 10 - 8 - 6 - - - 8 - 10 -",
    b: "14 . 11 . 14 . 16 - - - 14 - 11 - . . 14 . 12 . 14 . 17 - - - 16 - 12 - . . 16 . 13 . 16 . 18 - - - 16 - 13 - . . 17 - - - 15 - - - 14 - - - - - . .",
    bass: "0 . 0 . 0 . 0 . 0 . 0 . 0 . 7 .", kick: "x...x...x...x...", snare: "....x.......x...", hat: "x.x.x.x.x.x.x.x." },
  // La Matriz: glitchy arpeggios.
  21: { style: "matriz", bpm: 152, key: 40, scale: HARMONIC, chords: [0, 3, 5, 4], lead: "square", low: "square",
    a: "7 11 14 11 7 11 14 18 7 11 14 11 16 . 14 . 10 14 17 14 10 14 17 21 10 14 17 14 19 . 17 . 12 16 19 16 12 16 19 23 12 16 19 16 21 . 19 . 11 13 15 18 20 22 25 . 25 . 25 . . . . .",
    b: "21 . . 21 . . 20 . 18 . . 18 . . 16 . 24 . . 24 . . 21 . 17 - - - . . . . 23 . 21 . 19 . 21 . 23 . 26 . 23 . 19 . 20 20 . 20 20 . 22 22 25 - - - . . . .",
    bass: "0 0 . 0 . 0 0 . 0 0 . 0 . 7 . 4", kick: "x..x..x...x.x...", snare: "....x..x....x...", hat: "xx.xxx.xxx.xxx.x" },
  // La Gran Tormenta: heroic finale.
  15: { style: "final", bpm: 144, key: 50, scale: MINOR, chords: [0, 5, 6, 4], lead: "sawtooth", low: "square", pad: true,
    a: "7 - - - 11 - - - 14 - - 13 11 - 9 - 12 - - - 9 - - - 14 - - 12 9 - 7 - 13 - - - 10 - - - 15 - - 14 13 - 15 - 16 - - - 15 - 13 - 11 - - - . . . .",
    b: "14 14 . 14 16 - 14 - 18 - 16 - 14 - 11 - 19 19 . 19 21 - 19 - 16 - 14 - 12 - 9 - 20 20 . 20 22 - 20 - 17 - 15 - 13 - 17 - 18 - 20 - 22 - 23 - 21 - - - - - . .",
    bass: "0 . 0 0 . 0 0 . 0 . 0 0 . 4 7 .", kick: "x..x..x.x..x..x.", snare: "....x.......x.xx", hat: "x.x.x.x.x.x.x.x." },
  // Mundo al Revés: a waltz whose second half answers upside down.
  22: { style: "sueño", bpm: 96, key: 58, scale: LYDIAN, chords: [0, 1, 4, 0], lead: "triangle", low: "sine", pad: true, wobble: 4,
    a: "7 - 8 9 - 11 14 - - 13 - - 8 - 9 10 - 12 15 - - 14 - - 11 - 12 13 - 15 18 - 17 15 - 13 14 - 11 9 - 7 7 - - . . .",
    b: "14 - 13 12 - 10 7 - - 8 - - 15 - 14 13 - 11 8 - - 9 - - 18 - 17 15 - 13 11 - 12 13 - 15 14 - 16 18 - 16 14 - - . . .",
    bass: "0 - . 4 . . 2 - . 4 . .", kick: "x.....x.....", snare: "...x.....x..", hat: "..x..x..x..x" },
  // Bajo la Laguna: slow bubbles.
  23: { style: "submarino", bpm: 80, key: 50, scale: DORIAN, chords: [0, 3, 0, 6], lead: "sine", low: "sine", pad: true, wobble: 3,
    a: "7 . 9 . 11 - - - 9 . 7 . 4 - - - 10 . 12 . 14 - - - 12 . 10 . 7 - - - 11 . 9 . 11 . 14 - - - 13 - 11 - - - 13 - 12 - 10 - 8 - 6 - - - - - . .",
    b: "14 . . 16 . . 14 . 11 - - - . . . . 17 . . 19 . . 17 . 14 - - - . . . . 18 - 16 - 14 - 11 - 9 - 11 - 14 - - - 13 - - - 10 - - - 8 - 10 - 7 - - -",
    bass: "0 - - - . . 4 - - - . . 2 - . .", kick: "x.........x.....", snare: "............x...", hat: "...x..x....x..x." },
  // Noche de Cine: silent-film ragtime.
  24: { style: "ragtime", bpm: 124, key: 60, scale: MAJOR, chords: [0, 5, 1, 4], lead: "square", low: "triangle",
    a: "4 5 7 . 9 7 . 4 7 - 9 - 11 - . . 5 7 9 . 12 9 . 7 9 - 7 - 5 - . . 8 9 10 . 12 10 . 8 10 - 12 - 15 - . . 11 . 10 . 9 . 8 . 11 - 13 - 11 - . .",
    b: "14 . 14 13 14 . 11 . 9 . 11 . 14 - . . 12 . 12 11 12 . 9 . 7 . 9 . 12 - . . 15 14 13 12 10 . 12 . 15 . 17 . 15 - . . 11 13 15 13 11 9 8 6 7 - 7 . 7 - . .",
    bass: "0 . 4 . 0 . 4 . 2 . 4 . 0 . 4 .", kick: "x...x...x...x...", snare: "..x...x...x...x.", hat: "................" },
  // Dentro del GPU: relentless techno.
  25: { style: "techno", bpm: 146, key: 41, scale: PHRYGIAN, chords: [0, 0, 1, 0], lead: "sawtooth", low: "square",
    a: "14 . . 14 . . 14 . 15 . 14 . 11 . . . 14 . . 14 . . 14 . 18 . 17 . 15 . . . 15 . . 15 . . 15 . 16 . 15 . 12 . . . 14 14 . 11 11 . 9 9 . 8 8 . 7 . . .",
    b: "21 18 14 18 21 18 14 18 22 18 15 18 22 18 15 18 21 18 14 18 21 18 14 18 25 21 18 21 24 21 18 21 22 19 15 19 22 19 15 19 23 19 16 19 22 19 15 19 21 . 21 . 21 21 . 21 . 21 . . 14 . . .",
    bass: "0 . 0 0 . 0 7 . 0 . 0 0 . 7 1 .", kick: "x...x...x...x...", snare: "....x.......x..x", hat: "..x...x...x...xx" },
  // Examen de Cálculo: a ticking clock.
  26: { style: "examen", bpm: 108, key: 57, scale: HARMONIC, chords: [0, 3, 4, 0], lead: "triangle", low: "triangle",
    a: "7 . 7 . 9 . 7 . 11 . 9 . 7 . . . 10 . 10 . 12 . 10 . 14 . 12 . 10 . . . 11 . 13 . 15 . 13 . 11 . 8 . 6 . . . 7 . 9 . 11 . 9 . 7 . 7 . 7 . . .",
    b: "14 13 14 . 11 . . . 14 13 14 . 16 . . . 17 16 17 . 14 . . . 12 11 10 . 12 . . . 18 . 17 . 15 . 13 . 11 . 13 . 15 . 17 . 14 - - . 11 - - . 7 - - - . . . .",
    bass: "0 . . . 4 . . . 0 . . . 4 . . .", kick: "x.......x.......", snare: "................", hat: "x...x...x...x..." },
  // Trineo de la Manada: galloping polka.
  27: { style: "polka", bpm: 164, key: 62, scale: MAJOR, chords: [0, 4, 3, 0], lead: "square", low: "triangle",
    a: "7 . 7 8 9 . 7 . 11 . 9 . 7 . 4 . 8 . 8 9 10 . 8 . 11 . 13 . 11 . 8 . 10 . 10 11 12 . 10 . 14 . 12 . 10 . 12 . 11 9 7 9 11 . 14 . 11 - - - . . . .",
    b: "14 . 11 . 14 . 16 . 18 - 16 - 14 - . . 13 . 11 . 13 . 15 . 18 - 15 - 13 - . . 17 . 14 . 17 . 19 . 17 . 16 . 15 . 14 . 14 16 14 11 9 11 9 7 7 . 7 . 7 . . .",
    bass: "0 . 4 . 0 . 4 . 0 . 4 . 2 . 4 .", kick: "x...x...x...x...", snare: "..x...x...x...x.", hat: "xxxxxxxxxxxxxxxx" },
  // Cielo de Papalotes: an open-air son, in six.
  28: { style: "son", bpm: 108, key: 55, scale: MIXO, chords: [0, 6, 3, 0], lead: "triangle", low: "triangle", pad: true,
    a: "11 - 9 11 - 14 - - 13 11 - . 10 - 8 10 - 13 - - 12 10 - . 12 - 10 12 - 14 17 - 16 14 - 12 11 - 9 7 - 9 11 - - . . .",
    b: "14 16 18 - - 16 14 - - 11 - . 13 15 17 - - 15 13 - - 10 - . 17 - 16 14 - 12 10 - 12 14 - 16 18 - 16 14 - 11 14 - - . . .",
    bass: "0 . . 4 . 4 0 . 4 . 4 .", kick: "x.....x..x..", snare: "...x....x.x.", hat: "x.xx.xx.xx.x" },
  // Robo-Nahual: factory hammer.
  29: { style: "industrial", bpm: 152, key: 38, scale: BLUES, chords: [0, 0, 3, 1], lead: "sawtooth", low: "sawtooth",
    a: "12 . . 12 . 13 . 14 . . 15 . 14 . 13 . 12 . . 12 . 13 . 16 . . 15 . 14 . 13 . 15 . . 15 . 16 . 18 . . 16 . 15 . 14 . 13 13 . 13 13 . 12 12 . 11 11 . 10 . . .",
    b: "18 - - - 16 - 15 - 18 - - - 20 - 18 - 18 - - - 16 - 15 - 14 - 13 - 12 - - . 21 - - - 20 - 18 - 21 - - - 22 - 21 - 19 18 17 16 19 18 17 16 13 . 13 . 13 . . .",
    bass: "0 0 . 0 0 . 0 . 0 0 . 0 6 . 5 .", kick: "x.xx..x.x.xx..x.", snare: "....x.......x.xx", hat: "x...x...x...x..." },
  // El Canalito: a bossa for two, at sunset.
  30: { style: "bossa", bpm: 84, key: 60, scale: MAJOR, chords: [0, 5, 1, 4], lead: "sine", low: "triangle", pad: true,
    a: "9 - - 8 - - 7 - 4 - - - . . 7 - 9 - - 7 - - 5 - 12 - - - - - . . 10 - - 9 - - 8 - 5 - - - . . 8 - 11 - - 10 - - 8 - 6 - - - - - . .",
    b: "11 - - 13 - - 14 - - - 11 - 9 - - - 12 - - 11 - - 9 - - - 7 - 5 - - - 10 - - 12 - - 15 - - - 12 - 10 - - - 13 - 11 - 8 - 6 - 7 - - - - - . .",
    bass: "0 - - 4 - - 0 - - - 4 - 2 - 4 -", kick: "x.....x.x.....x.", snare: "...x..x....x....", hat: "x.x.x.x.x.x.x.x." },
  // Las Llaves de la Mensa: tiptoeing detective.
  31: { style: "detective", bpm: 112, key: 48, scale: BLUES, chords: [0, 0, 2, 0], lead: "triangle", low: "triangle",
    a: "6 . . 7 . . 8 . 9 . . 8 . . 7 . 6 . . 7 . . 8 . 10 - - - . . . . 11 . . 10 . . 9 . 8 . . 9 . . 8 . 7 . 6 . 5 . 4 . 6 - - . 6 . . .",
    b: "12 . 12 . . . 11 10 9 . . . . . . . 12 . 12 . . . 13 14 15 - - - . . . . 14 . 13 . 12 . 11 . 10 . 11 . 9 . 8 . 9 8 7 6 . . 7 . 6 . . . 0 . . .",
    bass: "0 . 1 . 2 . 3 . 4 . 3 . 2 . 1 .", kick: "x.......x.......", snare: "....x.......x...", hat: "x..xx..xx..xx..x" },
  // El Pedido Imposible: a cumbia in a hurry.
  32: { style: "cumbia", bpm: 116, key: 57, scale: MINOR, chords: [0, 3, 4, 0], lead: "square", low: "triangle",
    a: "7 . 7 9 . 11 . 11 . 9 11 . 9 . 7 . 10 . 10 12 . 14 . 14 . 12 14 . 12 . 10 . 11 . 11 13 . 15 . 15 . 13 11 . 13 . 11 . 14 . 11 . 9 . 11 . 7 . . 7 7 . . .",
    b: "14 - 14 16 . 14 . 11 - . 11 14 . 16 . . 17 - 17 19 . 17 . 14 - . 14 17 . 14 . . 18 . 17 . 15 . 13 . 15 . 13 . 11 . 13 . 14 14 . 14 . 11 9 . 7 . 7 . 7 . . .",
    bass: "0 . . . 4 . 7 . 0 . . . 4 . 2 .", kick: "x...x...x...x...", snare: "...x..x....x..x.", hat: "x.xxx.xxx.xxx.xx" },
  // Chiquito y Grandote: a tiny flute against a huge tuba.
  33: { style: "tamaños", bpm: 104, key: 53, scale: MAJOR, chords: [0, 4, 3, 0], lead: "triangle", low: "sawtooth",
    a: "21 23 25 23 21 . . . 0 - - . 0 - - . 22 24 25 24 22 . . . 1 - - . 1 - - . 24 26 28 26 24 . . . 3 - - . 3 - - . 25 23 22 20 21 . . . 0 - 2 - 0 - - .",
    b: "0 . 2 . 4 - - . 21 . 23 . 25 - - . 1 . 4 . 6 - - . 22 . 25 . 27 - - . 3 . 5 . 7 - - . 24 . 26 . 28 - - . 25 . 23 . 21 . 18 . 14 . 11 . 7 - 0 -",
    bass: "0 - - . . . . . 4 - - . . . . .", kick: "x.......x.......", snare: "....x.......x...", hat: "x.x...x.x.x...x." },
  // Bala de Cañón: fairground galop.
  34: { style: "feria", bpm: 158, key: 60, scale: MIXO, chords: [0, 3, 6, 0], lead: "square", low: "square",
    a: "7 8 9 10 11 . 11 . 9 . 11 . 14 - . . 10 11 12 13 14 . 14 . 12 . 14 . 17 - . . 13 12 11 10 13 . 13 . 15 . 13 . 17 - . . 16 15 14 13 14 . 11 . 7 . 11 . 14 - . .",
    b: "14 . 18 . 16 . 14 . 21 - - . 18 - . . 17 . 21 . 19 . 17 . 24 - - . 21 - . . 20 19 18 17 20 19 18 17 16 15 14 13 16 15 14 13 14 16 18 16 14 11 9 11 14 . 14 . 14 . . .",
    bass: "0 . 4 . 0 . 4 . 0 . 4 . 2 . 4 .", kick: "x...x...x...x...", snare: "..x...x...x...x.", hat: "x.x.x.x.x.x.xxxx" },
  // Lunes, 6 a. m.: sleepy, then the alarm.
  35: { style: "despertador", bpm: 90, key: 55, scale: LYDIAN, chords: [0, 5, 1, 4], lead: "sine", low: "triangle", pad: true,
    a: "7 - - - 9 - - - 11 - - - - - . . 12 - - - 11 - - - 9 - - - - - . . 8 - - - 10 - - - 12 - - - 11 - 10 - 11 - - - 13 - - - 11 - - - - - . .",
    b: "21 . 21 . 21 . . . 21 . 21 . 21 . . . 18 . 16 . 14 - - - 16 - 14 - 12 - . . 22 . 22 . 22 . . . 22 . 22 . 22 . . . 20 . 18 . 17 - - - 15 - 13 - 14 - . .",
    bass: "0 - - - . . 4 - - - . . 2 - . .", kick: "x.......x.x.....", snare: "....x.......x...", hat: "x...x...x...x..." },
  // Apagón: footsteps in the dark.
  36: { style: "apagón", bpm: 94, key: 45, scale: DORIAN, chords: [0, 1, 0, 6], lead: "triangle", low: "sine", pad: true, wobble: 6,
    a: "7 . . . . . 11 . 10 . . . 9 . . . 8 . . . . . 12 . 11 . . . 10 . . . 7 . . . 9 . . . 11 . . . 14 - - - 13 . . . 11 . . . 10 . 8 . 6 - - .",
    b: "14 - - - . . 13 11 9 - - - . . . . 15 - - - . . 14 12 10 - - - . . . . 18 - - 16 - - 14 - 11 - - 9 - - 7 - 13 . 11 . 10 . 8 . 6 . 8 . 7 - - .",
    bass: "0 . . . . . 0 . . . 4 . . . . .", kick: "x.....x.........", snare: "............x...", hat: "..x...x...x..xx." },
  // La Carne Asada: norteño two-step.
  37: { style: "norteño", bpm: 138, key: 55, scale: MAJOR, chords: [0, 4, 4, 0], lead: "sawtooth", low: "triangle",
    a: "9 . 9 10 11 . 9 . 7 . 9 . 11 - - . 8 . 8 9 11 . 8 . 6 . 8 . 11 - - . 13 . 12 . 11 . 10 . 9 . 8 . 6 . 8 . 7 9 11 9 7 . 4 . 7 - - . 7 . . .",
    b: "14 14 . 14 16 . 14 . 11 - 9 - 11 - . . 13 13 . 13 15 . 13 . 11 - 8 - 11 - . . 15 14 13 12 11 . 13 . 15 . 17 . 18 - . . 18 17 16 15 14 . 11 . 9 . 11 . 7 - . .",
    bass: "0 . . . 4 . . . 0 . . . 4 . 2 .", kick: "x...x...x...x...", snare: "..x...x...x...x.", hat: "..x...x...x...x." },
  // El Control de la Mensa: every phrase comes back reversed.
  38: { style: "espejo", bpm: 128, key: 52, scale: WHOLE, chords: [0, 1, 1, 0], lead: "square", low: "triangle",
    a: "6 7 8 . 9 . 11 . 12 - . . 9 . 8 . 8 . 9 . . . 12 - . 11 . 9 . 8 7 6 7 8 9 . 10 . 12 . 13 - . . 10 . 9 . 9 . 10 . . . 13 - . 12 . 10 . 9 8 7",
    b: "12 . 11 12 . 9 . 6 . . 9 . 12 - . . . . - 12 . 9 . . 6 . 9 . 12 11 . 12 14 . 13 14 . 11 . 8 . . 11 . 14 - . . 12 . 9 . 6 . 9 . 12 . 6 . 6 . . .",
    bass: "0 . 3 . 0 . 3 . 3 . 0 . 3 . 0 .", kick: "x..x..x.x..x..x.", snare: "....x.......x...", hat: "x.xx.x.xx.x.xx.x" },
  // Tu Propia Sombra: a canon, each phrase chased by its echo.
  39: { style: "canon", bpm: 134, key: 50, scale: MINOR, chords: [0, 5, 3, 4], lead: "triangle", low: "sine", pad: true,
    a: "7 9 11 . 0 2 4 . 14 13 11 . 7 6 4 . 12 14 16 . 5 7 9 . 16 14 12 . 9 7 5 . 10 12 14 . 3 5 7 . 17 15 14 . 10 8 7 . 11 13 15 . 4 6 8 . 18 - 15 - 11 - 8 -",
    b: "14 . 16 . 7 . 9 . 18 . 16 . 11 . 9 . 19 . 16 . 12 . 9 . 14 . 12 . 7 . 5 . 17 . 19 . 10 . 12 . 21 . 19 . 14 . 12 . 20 . 18 . 13 . 11 . 14 - - - 7 - - -",
    bass: "0 . 0 . 4 . 0 . 0 . 0 . 4 . 7 .", kick: "x...x...x...x...", snare: "....x.......x...", hat: "x.x.x.x.x.x.x.x." },
  // La Posada: bells and a lullaby, in six.
  40: { style: "posada", bpm: 88, key: 60, scale: MAJOR, chords: [0, 3, 4, 0], lead: "triangle", low: "triangle", pad: true,
    a: "4 - - 7 - - 9 - 7 11 - - 10 - - 9 - 7 12 - - 10 - . 11 - - 13 - - 11 - 9 8 - - 9 - 8 7 - 9 7 - - . . .",
    b: "14 . 14 14 - 13 11 - 9 11 - . 12 . 12 12 - 14 17 - - 14 - . 15 . 15 13 - 11 13 - 15 18 - - 16 - 14 11 - 9 14 - - . . .",
    bass: "0 - - . . 4 7 - . 4 . .", kick: "x.....x.....", snare: "...x.....x..", hat: "x.xx.xx.xx.x" },
};
