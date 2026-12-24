/** Level data. Level 1 keeps the layout of the original HTML game. */
import type { Level, Platform, PlatformType, Theme } from "./types";

const GROUND_Y = 462;

const ground = (x: number, w: number): Platform => ({ x, y: GROUND_Y, w, h: 120, type: "ground" });
const ledge = (x: number, y: number, w: number, type: PlatformType = "wood"): Platform => ({
  x, y, w, h: 24, type,
});
const mover = (x: number, y: number, w: number, axis: "x" | "y", range: number, period: number): Platform => ({
  x, y, w, h: 24, type: "moving", move: { axis, range, period },
});

const forest: Theme = {
  sky: ["#8fd3f4", "#cdeffb", "#f7e3b8"], ridge: "#7fb59b", trees: ["#4d8a6d", "#2f6b4c"],
  grass: "#55c06e", soil: "#7a5636", decoration: "pine", weather: "none",
};
const desert: Theme = {
  sky: ["#f6a96c", "#fbd49a", "#fdf0cf"], ridge: "#d99a62", trees: ["#8a9a52", "#66783a"],
  grass: "#e8c477", soil: "#b07a45", decoration: "cactus", weather: "none",
};
const storm: Theme = {
  sky: ["#2b3a55", "#4b6280", "#8aa0b5"], ridge: "#38506b", trees: ["#2e4a63", "#223a50"],
  grass: "#4f9fb0", soil: "#3c4a5c", decoration: "none", weather: "rain",
};
const night: Theme = {
  sky: ["#070b24", "#18204a", "#3b3466"], ridge: "#232a52", trees: ["#1a2a44", "#111d33"],
  grass: "#3f7a6a", soil: "#3a2f45", decoration: "pine", weather: "stars",
};
const snow: Theme = {
  sky: ["#9fc4e8", "#d8e9f7", "#fff1e0"], ridge: "#a9c0d6", trees: ["#6f93a8", "#3f6a80"],
  grass: "#f4fbff", soil: "#6d6a78", decoration: "pine", weather: "snow",
};

export const LEVELS: Level[] = [
  {
    id: 1, name: "La Cumbre de los Pinos", virtue: "Valentía",
    verse: "«Esfuérzate y sé valiente» — Josué 1:9",
    width: 3920, flagX: 3720, theme: forest, thorns: [],
    platforms: [
      ground(-120, 820), ground(800, 320), ledge(1190, 392, 220), ledge(1470, 330, 250),
      ground(1790, 560), { x: 1852, y: 408, w: 118, h: 54, type: "stone" },
      { x: 1990, y: 348, w: 300, h: 114, type: "boulder" }, ground(2430, 280),
      ledge(2780, 390, 210), ledge(3050, 324, 230), ground(3350, 690),
    ],
    runes: [
      { x: 540, y: 392 }, { x: 970, y: 392 }, { x: 1300, y: 322 },
      { x: 1595, y: 260 }, { x: 2140, y: 278 }, { x: 3165, y: 254 },
    ],
    signs: [
      { x: 210, y: GROUND_Y, text: "Corre →" }, { x: 640, y: GROUND_Y, text: "¡Salta!" },
      { x: 3420, y: GROUND_Y, text: "¡Ya casi!" },
    ],
  },
  {
    id: 2, name: "El Desierto", virtue: "Sacrificio",
    verse: "«Todo lo puedo en Cristo que me fortalece» — Filipenses 4:13",
    width: 3900, flagX: 3660, theme: desert,
    thorns: [{ x: 520, w: 70 }, { x: 1350, w: 80 }, { x: 2620, w: 90 }],
    platforms: [
      ground(-120, 900), ground(910, 760), ledge(1780, 390, 160, "stone"), ledge(2060, 330, 160, "stone"),
      ground(2340, 540), ledge(2990, 400, 180), ground(3300, 720),
    ],
    runes: [
      { x: 555, y: 330 }, { x: 1390, y: 330 }, { x: 1860, y: 320 },
      { x: 2140, y: 260 }, { x: 2665, y: 330 }, { x: 3080, y: 330 },
    ],
    signs: [{ x: 330, y: GROUND_Y, text: "¡Espinas!" }],
  },
  {
    id: 3, name: "El Mar en Tormenta", virtue: "Fe",
    verse: "«Porque por fe andamos, no por vista» — 2 Corintios 5:7",
    width: 3800, flagX: 3560, theme: storm, thorns: [],
    platforms: [
      ground(-120, 700), mover(720, 420, 160, "x", 80, 4), ground(1100, 300),
      mover(1520, 390, 150, "y", 60, 3.5), ledge(1800, 340, 180), mover(2150, 370, 150, "x", 90, 4.5),
      ground(2500, 260), mover(2890, 400, 160, "x", 70, 3.8), ground(3220, 700),
    ],
    runes: [
      { x: 800, y: 350 }, { x: 1250, y: 392 }, { x: 1595, y: 290 },
      { x: 1890, y: 270 }, { x: 2225, y: 300 }, { x: 2970, y: 330 },
    ],
    signs: [{ x: 420, y: GROUND_Y, text: "Espera…" }],
  },
  {
    id: 4, name: "El Valle de Sombra", virtue: "Humildad",
    verse: "«No temeré mal alguno; porque tú estarás conmigo» — Salmos 23:4",
    width: 4000, flagX: 3770, theme: night,
    thorns: [{ x: 1950, w: 80 }, { x: 3380, w: 80 }],
    platforms: [
      ground(-120, 640), ledge(640, 400, 140, "crumble"), ledge(900, 370, 140, "crumble"),
      ledge(1160, 340, 140, "crumble"), ground(1420, 800), ledge(2340, 390, 140, "crumble"),
      ledge(2600, 340, 170), ledge(2890, 390, 140, "crumble"), ground(3150, 970),
    ],
    runes: [
      { x: 710, y: 330 }, { x: 1230, y: 270 }, { x: 1700, y: 390 },
      { x: 1990, y: 330 }, { x: 2685, y: 270 }, { x: 3420, y: 330 },
    ],
    signs: [{ x: 350, y: GROUND_Y, text: "¡No te pares!" }],
  },
  {
    id: 5, name: "El Monte", virtue: "Excelencia",
    verse: "«Hacedlo de ánimo, como al Señor» — Colosenses 3:23",
    width: 4500, flagX: 4270, theme: snow,
    thorns: [{ x: 470, w: 80 }, { x: 2050, w: 80 }],
    platforms: [
      ground(-120, 780), ledge(780, 390, 150), mover(1060, 330, 140, "x", 60, 3.6),
      ledge(1340, 280, 160, "crumble"), ground(1640, 640), ledge(2400, 390, 140, "crumble"),
      mover(2660, 350, 140, "y", 55, 3.2), ledge(2930, 300, 180, "stone"),
      mover(3250, 340, 140, "x", 80, 4), ground(3600, 1020),
    ],
    runes: [
      { x: 510, y: 330 }, { x: 1130, y: 260 }, { x: 1420, y: 210 },
      { x: 2090, y: 330 }, { x: 3020, y: 230 }, { x: 3320, y: 270 },
    ],
    signs: [{ x: 3700, y: GROUND_Y, text: "¡Persevera!" }],
  },
];
