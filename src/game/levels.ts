/** Level data. Levels 1-5 keep the layouts of the first version. */
import { EXTRAS } from "./extras";
import { MISSIONS } from "./missions";
import type { Hazard, Level, Platform, PlatformType, Theme } from "./types";

const GROUND_Y = 462;

const ground = (x: number, w: number): Platform => ({ x, y: GROUND_Y, w, h: 120, type: "ground" });
const ledge = (x: number, y: number, w: number, type: PlatformType = "wood"): Platform => ({
  x, y, w, h: 24, type,
});
const mover = (x: number, y: number, w: number, axis: "x" | "y", range: number, period: number): Platform => ({
  x, y, w, h: 24, type: "moving", move: { axis, range, period },
});
const spring = (x: number, w = 90): Platform => ({ x, y: GROUND_Y - 16, w, h: 16, type: "spring" });
const hazard = (kind: Hazard["kind"], x: number, y: number, r: number, move?: Hazard["move"]): Hazard => ({
  kind, x, y, r, move,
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
const lake: Theme = {
  sky: ["#9aa4ad", "#c3c9ce", "#d9dde0"], ridge: "#3f5346", trees: ["#24382c", "#182a20"],
  grass: "#8d7a62", soil: "#5b4a3a", decoration: "none", weather: "none", photo: "lake",
};
const rally: Theme = {
  sky: ["#101a2e", "#27324a", "#4a4a52"], ridge: "#1d2b22", trees: ["#1a2a20", "#0f1b14"],
  grass: "#9a8a50", soil: "#4a3b28", decoration: "none", weather: "embers", photo: "forest",
};
const stage: Theme = {
  sky: ["#0a0320", "#2a0a4a", "#5a1466"], ridge: "#1b0a33", trees: ["#2b1050", "#3d1670"],
  grass: "#ff4fd8", soil: "#221038", decoration: "stage", weather: "embers",
};
const gym: Theme = {
  sky: ["#171a1f", "#262b33", "#3a404a"], ridge: "#20242b", trees: ["#2f353f", "#3b424e"],
  grass: "#c8f135", soil: "#1c1f24", decoration: "gym", weather: "none",
};
const moon: Theme = {
  sky: ["#000006", "#070a1f", "#141a3a"], ridge: "#3a3d4a", trees: ["#4a4e5e", "#5a5f70"],
  grass: "#d5d8e2", soil: "#6a6e7e", decoration: "space", weather: "stars",
};
const fury: Theme = {
  sky: ["#1a0508", "#4a1014", "#a2341c"], ridge: "#2a0d12", trees: ["#230a0e", "#160507"],
  grass: "#ff8a3d", soil: "#2b1a1c", decoration: "pine", weather: "embers",
};

const desertNight: Theme = {
  sky: ["#050a1f", "#13244a", "#3a2f5e"], ridge: "#3b2b45", trees: ["#2f4a3a", "#1f3328"],
  grass: "#c9a070", soil: "#5a3f38", decoration: "cactus", weather: "stars",
};
const canyon: Theme = {
  sky: ["#5fa8e8", "#b9dcf5", "#f3d9b0"], ridge: "#8a6a86", trees: ["#a8643f", "#6f7f4a"],
  grass: "#8fbf5a", soil: "#8a4f34", decoration: "canyon", weather: "none",
};
const electro: Theme = {
  sky: ["#020812", "#062a33", "#0b5a52"], ridge: "#04161c", trees: ["#0a3a44", "#0f5560"],
  grass: "#39ffcf", soil: "#071c22", decoration: "stage", weather: "embers",
};
const space: Theme = {
  sky: ["#04021a", "#1c0f4a", "#4a1c6e"], ridge: "#120a30", trees: ["#2a1760", "#3a2080"],
  grass: "#7df2ff", soil: "#160c36", decoration: "space", weather: "stars",
};
const city: Theme = {
  sky: ["#04101f", "#12305a", "#7a2a8a"], ridge: "#0a1530", trees: ["#101c3c", "#182a55"],
  grass: "#00e5ff", soil: "#0b1022", decoration: "city", weather: "rain",
};
const matrix: Theme = {
  sky: ["#000500", "#021a08", "#063815"], ridge: "#02120a", trees: ["#0b5a25", "#0f7a32"],
  grass: "#39ff6a", soil: "#031007", decoration: "matrix", weather: "none",
};
const circus: Theme = {
  sky: ["#6ec6ff", "#bfe6ff", "#fff0c9"], ridge: "#8fd48a", trees: ["#e8485a", "#2f8fd8"],
  grass: "#ffcf4d", soil: "#a4436a", decoration: "circus", weather: "none",
};

const ALL: Level[] = [
  {
    id: 1, welcome: true, dog: { name: "Yuuki", x: 2560 }, name: "La Cumbre de los Pinos", virtue: "Valentía", hint: "Corre y salta",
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
    id: 2, name: "El Desierto", virtue: "Sacrificio", hint: "Cuidado con las espinas",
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
    id: 3, name: "El Mar en Tormenta", virtue: "Fe", hint: "Plataformas que se mueven",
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
    id: 4, dog: { name: "Jupy", x: 1800 }, name: "El Valle de Sombra", virtue: "Humildad", hint: "El suelo se desmorona",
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
    id: 5, name: "El Monte", virtue: "Excelencia", hint: "Todo junto, en la nieve",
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
  {
    id: 6, name: "La Laguna en el Civic", virtue: "Gozo", hint: "Maneja: salta conos y agua",
    verse: "«Este es el día que hizo Jehová; nos gozaremos» — Salmos 118:24",
    width: 6000, flagX: 5700, theme: lake, drive: 400,
    thorns: [{ x: 780, w: 34 }, { x: 1800, w: 34 }, { x: 3900, w: 34 }, { x: 5000, w: 34 }],
    platforms: [
      ground(-120, 1270), ground(1330, 960), ground(2500, 700), spring(3000),
      ground(3500, 800), ground(4480, 1650),
    ],
    runes: [
      { x: 800, y: 320 }, { x: 1240, y: 330 }, { x: 1815, y: 320 },
      { x: 3280, y: 180 }, { x: 4390, y: 330 }, { x: 5015, y: 320 },
    ],
    signs: [{ x: 420, y: GROUND_Y, text: "¡Arranca!" }, { x: 2760, y: GROUND_Y, text: "Rampa →" }],
  },
  {
    id: 7, name: "El Escenario", virtue: "Alabanza", hint: "Doble salto y bocinas",
    verse: "«Alabadle a son de bocina» — Salmos 150:3",
    width: 4300, flagX: 4060, theme: stage, doubleJump: true, thorns: [],
    platforms: [
      ground(-120, 700), spring(440), ledge(760, 250, 190), mover(1120, 320, 150, "y", 90, 3),
      ground(1420, 420), spring(1700), ledge(2080, 200, 160), ledge(2420, 290, 130, "crumble"),
      mover(2720, 250, 140, "x", 100, 3.4), ground(3080, 300), mover(3550, 360, 140, "y", 80, 2.6),
      ground(3840, 600),
    ],
    hazards: [
      hazard("speaker", 1560, 420, 26), hazard("speaker", 3230, 330, 28, { axis: "y", range: 100, period: 2.4 }),
    ],
    runes: [
      { x: 520, y: 180 }, { x: 860, y: 180 }, { x: 1200, y: 190 },
      { x: 2160, y: 130 }, { x: 2790, y: 170 }, { x: 3620, y: 230 },
    ],
    signs: [{ x: 250, y: GROUND_Y, text: "¡Salta 2x!" }],
  },
  {
    id: 17, name: "Tectonik", virtue: "Gozo", hint: "Electro, neón y puro rebote",
    verse: "«Alabadle con pandero y danza» — Salmos 150:4",
    width: 4200, flagX: 3960, theme: electro, doubleJump: true, thorns: [],
    platforms: [
      ground(-120, 700), spring(470), spring(800), ledge(960, 240, 180), spring(1300),
      ground(1520, 520), spring(1900), ledge(2200, 220, 160), mover(2500, 280, 150, "y", 80, 2.4),
      spring(2860), ground(3060, 300), mover(3520, 340, 140, "x", 80, 2.6), ground(3800, 560),
    ],
    hazards: [hazard("speaker", 1700, 420, 26), hazard("speaker", 3200, 280, 28, { axis: "y", range: 110, period: 2 })],
    runes: [
      { x: 520, y: 210 }, { x: 850, y: 190 }, { x: 1340, y: 190 },
      { x: 2270, y: 140 }, { x: 2910, y: 190 }, { x: 3590, y: 250 },
    ],
    signs: [{ x: 280, y: GROUND_Y, text: "¡Súbele!" }],
  },
  {
    id: 8, dog: { name: "Lobito", x: 2700 }, name: "El Gym", virtue: "Disciplina", hint: "Esquiva las pesas",
    verse: "«Golpeo mi cuerpo, y lo pongo en servidumbre» — 1 Corintios 9:27",
    width: 4600, flagX: 4360, theme: gym, doubleJump: true,
    thorns: [{ x: 1500, w: 60 }],
    platforms: [
      ground(-120, 1100), ledge(1080, 370, 150), ground(1330, 560), mover(2000, 380, 140, "x", 90, 2.8),
      mover(2320, 300, 140, "x", 90, 2.8), ground(2620, 780), ledge(3490, 380, 120, "crumble"),
      ledge(3710, 320, 120, "crumble"), ground(3930, 810),
    ],
    hazards: [
      hazard("weight", 640, 436, 26, { axis: "x", range: 140, period: 2.6 }),
      hazard("weight", 1750, 330, 30, { axis: "y", range: 110, period: 2.2 }),
      hazard("weight", 2880, 436, 26, { axis: "x", range: 120, period: 2.1 }),
      hazard("weight", 3150, 340, 30, { axis: "y", range: 100, period: 1.9 }),
      hazard("weight", 4100, 436, 26, { axis: "x", range: 90, period: 1.8 }),
    ],
    runes: [
      { x: 640, y: 300 }, { x: 1155, y: 300 }, { x: 1530, y: 300 },
      { x: 2320, y: 220 }, { x: 3015, y: 300 }, { x: 3770, y: 250 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "¡Una más!" }],
  },
  {
    id: 9, name: "Rally Nocturno", virtue: "Templanza", hint: "El Civic a toda velocidad",
    verse: "«Lámpara es a mis pies tu palabra» — Salmos 119:105",
    width: 7200, flagX: 6900, theme: rally, drive: 500,
    thorns: [
      { x: 700, w: 34 }, { x: 1300, w: 60 }, { x: 2750, w: 34 }, { x: 4300, w: 60 },
      { x: 5900, w: 34 },
    ],
    platforms: [
      ground(-120, 1820), ground(1940, 1100), ground(3300, 420), spring(3560),
      ground(4020, 860), ground(5150, 280), ground(5700, 640), ground(6520, 820),
    ],
    hazards: [hazard("rock", 2350, 438, 24)],
    runes: [
      { x: 715, y: 320 }, { x: 1820, y: 330 }, { x: 2350, y: 320 },
      { x: 3860, y: 180 }, { x: 5020, y: 330 }, { x: 6430, y: 330 },
    ],
    signs: [{ x: 420, y: GROUND_Y, text: "¡Acelera →!" }],
  },
  {
    id: 10, name: "Fany ponchada", virtue: "Servicio", hint: "Se ponchó en la carretera de noche. ¡Ve por ella!",
    verse: "«Sobrellevad los unos las cargas de los otros» — Gálatas 6:2",
    width: 6200, flagX: 5900, theme: rally, drive: 430, goal: "fit",
    thorns: [{ x: 900, w: 34 }, { x: 2100, w: 60 }, { x: 3900, w: 34 }, { x: 4900, w: 34 }],
    platforms: [
      ground(-120, 1420), ground(1500, 1150), ground(2880, 420), spring(3120),
      ground(3600, 700), ground(4490, 1840),
    ],
    hazards: [hazard("rock", 1800, 438, 24)],
    runes: [
      { x: 915, y: 320 }, { x: 1400, y: 330 }, { x: 1800, y: 320 },
      { x: 2765, y: 330 }, { x: 3430, y: 180 }, { x: 4915, y: 320 },
    ],
    signs: [{ x: 420, y: GROUND_Y, text: "Voy, amor" }, { x: 5300, y: GROUND_Y, text: "Fany →" }],
  },
  {
    id: 11, name: "Buscando Aliens", virtue: "Alegría", hint: "Junta aliens con Fany",
    verse: "«El corazón alegre hermosea el rostro» — Proverbios 15:13",
    width: 4600, flagX: 4360, theme: desertNight, doubleJump: true, gravity: 0.7,
    companion: true, aliens: true, thorns: [{ x: 1500, w: 70 }, { x: 3900, w: 70 }],
    platforms: [
      ground(-120, 900), ledge(880, 340, 150, "stone"), mover(1140, 260, 140, "y", 60, 3.4),
      ground(1380, 560), mover(2060, 330, 140, "x", 80, 3.6), ledge(2330, 250, 140, "stone"),
      spring(2600), ledge(2950, 210, 150), ground(3300, 1300),
    ],
    runes: [
      { x: 560, y: 320 }, { x: 960, y: 250 }, { x: 1535, y: 290 },
      { x: 2400, y: 160 }, { x: 3020, y: 120 }, { x: 3935, y: 290 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "¿Viste eso?" }],
  },
  {
    id: 16, name: "Las Barrancas", virtue: "Hermandad", hint: "La mensa de Adela se fue al mirador. ¡Ve por ella!",
    verse: "«El hermano es para el tiempo de angustia» — Proverbios 17:17",
    width: 4600, flagX: 4320, theme: canyon, goal: "adela", thorns: [{ x: 1700, w: 70 }],
    platforms: [
      ground(-120, 760), ledge(780, 390, 150, "stone"), ledge(1060, 320, 150, "stone"),
      ground(1340, 620), mover(2080, 380, 150, "x", 80, 3.6), ledge(2400, 320, 150, "crumble"),
      ground(2660, 420), mover(3200, 380, 140, "y", 60, 3), ledge(3470, 310, 150, "stone"),
      ground(3760, 940),
    ],
    hazards: [hazard("rock", 2900, 436, 24)],
    runes: [
      { x: 855, y: 320 }, { x: 1135, y: 250 }, { x: 1735, y: 300 },
      { x: 2475, y: 250 }, { x: 2900, y: 320 }, { x: 3545, y: 240 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "¿Y la mensa?" }],
  },
  {
    id: 12, name: "Modo Luna", virtue: "Asombro", hint: "Gravedad baja y meteoros",
    verse: "«Los cielos cuentan la gloria de Dios» — Salmos 19:1",
    width: 5000, flagX: 4760, theme: moon, gravity: 0.45, thorns: [],
    platforms: [
      ground(-120, 620), ledge(820, 360, 130, "stone"), ledge(1300, 270, 120, "stone"),
      mover(1760, 330, 130, "x", 110, 5), ground(2280, 260), spring(2420),
      ledge(2900, 190, 130, "stone"), mover(3360, 300, 130, "y", 120, 4.4),
      ledge(3820, 250, 110, "crumble"), ground(4300, 800),
    ],
    hazards: [
      hazard("meteor", 1100, 220, 30, { axis: "y", range: 130, period: 3.6 }),
      hazard("meteor", 2080, 180, 28, { axis: "x", range: 140, period: 4 }),
      hazard("meteor", 3150, 260, 30, { axis: "y", range: 150, period: 3.2 }),
      hazard("meteor", 4120, 200, 30, { axis: "y", range: 140, period: 2.8 }),
    ],
    runes: [
      { x: 660, y: 270 }, { x: 1360, y: 180 }, { x: 1800, y: 240 },
      { x: 2600, y: 40 }, { x: 3420, y: 160 }, { x: 4060, y: 280 },
    ],
    signs: [{ x: 300, y: GROUND_Y, text: "¡Flota!" }],
  },
  {
    id: 13, dog: { name: "Jaleita", x: 2250 }, name: "El Nahual", virtue: "Fortaleza", hint: "Algo te sigue en el bosque…",
    verse: "«No temas, porque yo soy contigo» — Isaías 41:10",
    width: 4800, flagX: 4560, theme: night, doubleJump: true, chase: 160, chaser: "nahual",
    thorns: [{ x: 700, w: 70 }, { x: 2900, w: 80 }],
    platforms: [
      ground(-120, 1200), ledge(1210, 380, 140), ledge(1480, 320, 140, "crumble"),
      ground(1760, 640), mover(2520, 370, 140, "x", 70, 3), ground(2760, 560),
      spring(3420), ledge(3800, 280, 150), ground(4050, 900),
    ],
    hazards: [hazard("rock", 2100, 436, 24)],
    runes: [
      { x: 735, y: 300 }, { x: 1550, y: 250 }, { x: 2100, y: 320 },
      { x: 2935, y: 300 }, { x: 3600, y: 170 }, { x: 3875, y: 210 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "¡No voltees!" }],
  },
  {
    id: 14, name: "El Circo", virtue: "Amor", hint: "Fany está atorada en el circo. ¡Sácala!",
    verse: "«El perfecto amor echa fuera el temor» — 1 Juan 4:18",
    width: 4800, flagX: 4520, theme: circus, doubleJump: true, goal: "fany", thorns: [],
    platforms: [
      ground(-120, 900), spring(560), ledge(900, 260, 160), mover(1180, 330, 140, "y", 80, 3),
      ground(1440, 620), mover(2180, 370, 140, "x", 90, 3.2), ledge(2460, 300, 140),
      ground(2700, 500), spring(2980), ledge(3340, 230, 150), mover(3620, 320, 140, "x", 80, 2.8),
      ground(3900, 1000),
    ],
    hazards: [
      hazard("clown", 1700, 434, 28, { axis: "x", range: 110, period: 2.8 }),
      hazard("balloon", 2330, 220, 26, { axis: "y", range: 90, period: 2.6 }),
      hazard("balloon", 3520, 180, 26, { axis: "y", range: 100, period: 2.2 }),
      hazard("clown", 4200, 434, 28, { axis: "x", range: 100, period: 2.4 }),
    ],
    runes: [
      { x: 640, y: 180 }, { x: 980, y: 190 }, { x: 1700, y: 300 },
      { x: 2530, y: 220 }, { x: 3410, y: 150 }, { x: 4200, y: 300 },
    ],
    signs: [{ x: 300, y: GROUND_Y, text: "¡Fany!" }],
  },
  {
    id: 15, pack: true, name: "La Gran Tormenta", virtue: "Perseverancia", hint: "Con Fany, la mensa y la manada: ¡que no los alcance!",
    verse: "«Mejores son dos que uno» — Eclesiastés 4:9",
    width: 6200, flagX: 5960, theme: fury, doubleJump: true, chase: 170, companion: true, sister: true,
    thorns: [{ x: 620, w: 70 }, { x: 2350, w: 80 }, { x: 4700, w: 80 }],
    platforms: [
      ground(-120, 1100), ledge(1120, 380, 140, "crumble"), ledge(1400, 320, 140, "crumble"),
      ground(1700, 900), spring(2520), ledge(2900, 260, 160), mover(3220, 320, 140, "x", 80, 3),
      ground(3520, 500), ledge(4170, 380, 130, "crumble"), ground(4440, 620),
      mover(5200, 360, 130, "y", 70, 2.4), ground(5480, 860),
    ],
    hazards: [
      hazard("rock", 1980, 436, 24), hazard("meteor", 3750, 340, 28, { axis: "y", range: 110, period: 2 }),
      hazard("rock", 5720, 436, 24),
    ],
    runes: [
      { x: 655, y: 300 }, { x: 1470, y: 250 }, { x: 2760, y: 190 },
      { x: 3280, y: 230 }, { x: 4235, y: 300 }, { x: 5265, y: 250 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "¡CORRE!" }],
  },
  {
    id: 18, name: "El Nahual Gigante", virtue: "Valor", hint: "JEFE: corre con Fany y no voltees",
    verse: "«Jehová es mi luz y mi salvación; ¿de quién temeré?» — Salmos 27:1",
    width: 6400, flagX: 6160, theme: night, doubleJump: true, companion: true,
    chase: 195, chaser: "nahual", boss: 2.4, thorns: [{ x: 800, w: 70 }, { x: 3100, w: 80 }, { x: 5300, w: 70 }],
    platforms: [
      ground(-120, 1300), ledge(1300, 380, 150, "crumble"), ledge(1570, 320, 150, "crumble"),
      ground(1840, 700), spring(2450), ledge(2840, 280, 160), ground(3000, 800),
      mover(3950, 360, 150, "x", 80, 2.8), ledge(4270, 320, 140, "crumble"), ground(4540, 1980),
    ],
    hazards: [hazard("rock", 2200, 436, 24), hazard("rock", 4900, 436, 24)],
    runes: [
      { x: 835, y: 300 }, { x: 1645, y: 250 }, { x: 2200, y: 300 },
      { x: 3135, y: 300 }, { x: 4340, y: 250 }, { x: 5335, y: 300 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "¡CORRE, FANY!" }],
  },
  {
    id: 19, name: "Carrera contra el OVNI", virtue: "Gozo", hint: "El Civic vuela. ¡Gánale al alien!",
    verse: "«Corred de tal manera que lo obtengáis» — 1 Corintios 9:24",
    width: 7600, flagX: 7300, theme: space, drive: 430, flying: true, passenger: true,
    rival: 400, gravity: 0.55, thorns: [], platforms: [],
    hazards: [
      hazard("meteor", 1100, 120, 30), hazard("meteor", 1800, 340, 34),
      hazard("meteor", 2600, 220, 30, { axis: "y", range: 140, period: 3 }),
      hazard("meteor", 3500, 90, 36), hazard("meteor", 3560, 380, 36),
      hazard("meteor", 4500, 230, 32, { axis: "y", range: 160, period: 2.4 }),
      hazard("meteor", 5400, 340, 40), hazard("meteor", 6200, 140, 40),
      hazard("meteor", 6800, 250, 30, { axis: "y", range: 130, period: 2 }),
      // Low rocks: staying on the floor loses the race.
      ...[1450, 2200, 3050, 4050, 4950, 5850, 6550].map((x) => hazard("meteor", x, 415, 30)),
    ],
    runes: [
      { x: 900, y: 250 }, { x: 1800, y: 180 }, { x: 2900, y: 320 },
      { x: 3530, y: 235 }, { x: 5000, y: 130 }, { x: 6200, y: 300 },
    ],
    signs: [],
  },
  {
    id: 20, name: "Ciudad 2099", virtue: "Sabiduría", hint: "Futuro, neón y drones",
    verse: "«Si alguno de vosotros tiene falta de sabiduría, pídala a Dios» — Santiago 1:5",
    width: 5200, flagX: 4960, theme: city, doubleJump: true, thorns: [{ x: 1700, w: 70 }],
    platforms: [
      ground(-120, 700), mover(700, 370, 140, "x", 90, 2.6), ledge(1000, 290, 140),
      ground(1360, 620), spring(2050), ledge(2420, 220, 140), mover(2720, 300, 140, "y", 90, 2.2),
      ground(3020, 420), ledge(3560, 370, 120, "crumble"), ledge(3790, 300, 120, "crumble"),
      mover(4040, 320, 130, "x", 90, 2.2), ground(4340, 960),
    ],
    hazards: [
      hazard("drone", 1500, 330, 24, { axis: "y", range: 90, period: 2 }),
      hazard("drone", 3200, 410, 24, { axis: "x", range: 100, period: 2.2 }),
      hazard("drone", 4600, 330, 24, { axis: "y", range: 100, period: 1.8 }),
    ],
    runes: [
      { x: 770, y: 290 }, { x: 1735, y: 300 }, { x: 2490, y: 140 },
      { x: 3200, y: 300 }, { x: 3850, y: 220 }, { x: 4600, y: 390 },
    ],
    signs: [{ x: 300, y: GROUND_Y, text: "Año 2099" }],
  },
  {
    id: 21, name: "La Matriz", virtue: "Enfoque", hint: "Súper velocidad dentro de la computadora",
    verse: "«Pon tus ojos en lo que está delante» — Proverbios 4:25",
    width: 6000, flagX: 5760, theme: matrix, doubleJump: true, turbo: 1.45, gravity: 0.85,
    thorns: [{ x: 700, w: 80 }, { x: 2300, w: 90 }, { x: 4600, w: 90 }],
    platforms: [
      ground(-120, 1100), spring(1100), ledge(1520, 270, 200, "crumble"), ground(1960, 800),
      ledge(2900, 360, 160, "crumble"), ledge(3190, 300, 160, "crumble"), mover(3500, 330, 160, "x", 110, 2),
      ground(3850, 1100), spring(5060), ground(5450, 660),
    ],
    hazards: [hazard("drone", 4200, 340, 24, { axis: "y", range: 110, period: 1.6 })],
    runes: [
      { x: 740, y: 300 }, { x: 1600, y: 190 }, { x: 2345, y: 300 },
      { x: 3260, y: 220 }, { x: 4645, y: 300 }, { x: 5180, y: 220 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "01001000" }],
  },
];

/** Play order, by level id. */
const ORDER = [1, 2, 3, 4, 5, 6, 7, 17, 8, 9, 13, 10, 18, 11, 19, 16, 14, 12, 20, 21, 15, ...[...EXTRAS, ...MISSIONS].map((level) => level.id)];

export const LEVELS: Level[] = ORDER.map((id) => [...ALL, ...EXTRAS, ...MISSIONS].find((level) => level.id === id)!);

/** Index of the last level of the story; the extras come after it. */
export const FINALE = LEVELS.findIndex((level) => level.id === 15);
