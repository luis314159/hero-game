/** Extra levels, played after the finale. Each one brings a mechanic of its own. */
import type { Hazard, Level, Platform, Theme } from "./types";

const GROUND_Y = 462;
export { GROUND_Y as GROUND };

export const ground = (x: number, w: number, belt?: number): Platform => ({ x, y: GROUND_Y, w, h: 120, type: "ground", belt });
/** Ground hanging upside down: `bottom` is where the hero runs. */
const ceiling = (x: number, w: number, bottom = 90): Platform => ({ x, y: bottom - 120, w, h: 120, type: "ground", ceiling: true });
export const ledge = (x: number, y: number, w: number, type: Platform["type"] = "wood"): Platform => ({ x, y, w, h: 24, type });
export const mover = (x: number, y: number, w: number, axis: "x" | "y", range: number, period: number): Platform => ({
  x, y, w, h: 24, type: "moving", move: { axis, range, period },
});
/** A platform that is only there on its beat; `second` starts half a cycle later. */
const flicker = (x: number, y: number, w: number, second = false): Platform => ({
  x, y, w, h: 24, type: "wood", beat: { period: 2.4, on: 1.5, offset: second ? 1.2 : 0 },
});
export const rock = (x: number, y: number, w: number, h: number): Platform => ({ x, y, w, h, type: "stone" });
export const spring = (x: number): Platform => ({ x, y: GROUND_Y - 16, w: 90, h: 16, type: "spring" });
export const hazard = (kind: Hazard["kind"], x: number, y: number, r: number, move?: Hazard["move"]): Hazard => ({ kind, x, y, r, move });

const dream: Theme = {
  sky: ["#5b2a86", "#d0679d", "#ffd6a5"], ridge: "#8a4fa3", trees: ["#6d3f8f", "#4f2c70"],
  grass: "#ffb3d1", soil: "#5a3270", decoration: "dream", weather: "none",
};
const lagoon: Theme = {
  sky: ["#0a5a8a", "#0b4270", "#062a4d"], ridge: "#0a3a5e", trees: ["#1b7a6a", "#125a52"],
  grass: "#e8d08a", soil: "#8a7446", decoration: "reef", weather: "none",
};
const cinema: Theme = {
  sky: ["#1a1a1a", "#3a3a3a", "#6a6a6a"], ridge: "#2b2b2b", trees: ["#444444", "#333333"],
  grass: "#d8d8d8", soil: "#262626", decoration: "cinema", weather: "none",
};
const chip: Theme = {
  sky: ["#04140c", "#08301c", "#0d4a2a"], ridge: "#06281a", trees: ["#0f5a34", "#137044"],
  grass: "#76e05a", soil: "#0a1f16", decoration: "chip", weather: "embers",
};
const chalk: Theme = {
  sky: ["#17352c", "#1f4a3c", "#2a5c4b"], ridge: "#1a3f33", trees: ["#d9efe2", "#a9cbbb"],
  grass: "#e9c46a", soil: "#6b4a26", decoration: "chalk", weather: "none",
};
const alpine: Theme = {
  sky: ["#7fb2e5", "#cfe6fa", "#ffe9d6"], ridge: "#93b3d0", trees: ["#5f8a9c", "#35606f"],
  grass: "#ffffff", soil: "#8fb0c8", decoration: "pine", weather: "snow",
};
const kites: Theme = {
  sky: ["#3a86d8", "#9fd0f2", "#ffe0b0"], ridge: "#b98a6a", trees: ["#c9764a", "#8f7a4a"],
  grass: "#a5cf5a", soil: "#96583a", decoration: "kites", weather: "none",
};
const foundry: Theme = {
  sky: ["#0c0a14", "#2a1422", "#6e2a1c"], ridge: "#1a0f18", trees: ["#2c2030", "#3a2836"],
  grass: "#ff9f43", soil: "#1d1820", decoration: "gears", weather: "embers",
};
const canal: Theme = {
  sky: ["#f28a6a", "#ffc48a", "#ffe9c4"], ridge: "#a86a7a", trees: ["#6f8f5a", "#4f7348"],
  grass: "#7fbf5a", soil: "#6a4a34", decoration: "willow", weather: "none",
};

/** One classroom of the exam: a high door on a ledge and a low one on the floor. */
const room = (b: number): Platform[] => [ground(b, 880), ledge(b + 400, 350, 180)];
const ROOMS = [0, 1600, 3200, 4800, 6400];

export const EXTRAS: Level[] = [
  {
    id: 22, name: "El Mundo al Revés", virtue: "Confianza", hint: "Saltar voltea la gravedad: corre por el techo",
    tip: "Saltar te voltea: solo hazlo si hay piso del otro lado",
    verse: "«Fíate de Jehová de todo tu corazón» — Proverbios 3:5",
    width: 4540, flagX: 4300, theme: dream, flip: true, thorns: [],
    platforms: [
      ground(-120, 1320), ceiling(60, 1660), ground(1560, 900), ceiling(1800, 900),
      ground(2620, 700), ceiling(3100, 700), ground(3650, 900),
    ],
    hazards: [
      hazard("rock", 640, 436, 24), hazard("rock", 920, 114, 24),
      hazard("drone", 2000, 270, 24, { axis: "y", range: 110, period: 2.6 }), hazard("rock", 2290, 436, 24),
    ],
    runes: [
      { x: 640, y: 150 }, { x: 920, y: 390 }, { x: 1380, y: 150 },
      { x: 2290, y: 150 }, { x: 2800, y: 390 }, { x: 3450, y: 150 },
    ],
    signs: [{ x: 300, y: GROUND_Y, text: "¡Voltéate!" }],
  },
  {
    id: 23, name: "Bajo la Laguna", virtue: "Calma", hint: "Aguanta la respiración y nada",
    tip: "Toca salto varias veces para nadar hacia arriba",
    verse: "«Junto a aguas de reposo me pastoreará» — Salmos 23:2",
    width: 4400, flagX: 4160, theme: lagoon, swim: true, thorns: [],
    platforms: [
      ground(-120, 1500), ground(1560, 1300), ground(3000, 1500),
      rock(700, 330, 70, 132), rock(1050, -60, 70, 320), rock(1900, 312, 80, 150), rock(1900, -60, 80, 190),
      rock(2400, -60, 70, 320), rock(3300, 322, 80, 140), rock(3300, -60, 80, 190),
    ],
    winds: [
      { x: 1380, y: 220, w: 180, h: 440, ax: 0, ay: 260 },
      { x: 3500, y: 60, w: 130, h: 400, ax: 0, ay: -620 },
    ],
    hazards: [
      hazard("puffer", 880, 260, 24, { axis: "y", range: 90, period: 3.2 }),
      hazard("puffer", 1470, 200, 22, { axis: "x", range: 60, period: 2.8 }),
      hazard("jelly", 2160, 250, 26, { axis: "y", range: 110, period: 3 }),
      hazard("puffer", 2700, 360, 24, { axis: "x", range: 100, period: 2.8 }),
      hazard("jelly", 3800, 250, 26, { axis: "y", range: 120, period: 2.8 }),
    ],
    runes: [
      { x: 735, y: 240 }, { x: 1085, y: 350 }, { x: 1470, y: 340 },
      { x: 1940, y: 220 }, { x: 2435, y: 350 }, { x: 3565, y: 150 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "¡Glu glu!" }],
  },
  {
    id: 24, name: "Noche de Cine", virtue: "Paciencia", hint: "La película está malísima: prende, apaga y salta a tiempo",
    tip: "Pisa a las palomitas cayéndoles encima",
    verse: "«Todo tiene su tiempo» — Eclesiastés 3:1",
    width: 4760, flagX: 4500, theme: cinema, doubleJump: true, companion: true, thorns: [],
    platforms: [
      ground(-120, 700), flicker(680, 380, 150), flicker(920, 330, 150, true), flicker(1160, 290, 150),
      ground(1400, 420), flicker(1900, 370, 140, true), flicker(2130, 320, 140), flicker(2360, 270, 140, true),
      flicker(2590, 330, 140), ground(2820, 400), flicker(3300, 380, 130), flicker(3510, 330, 130, true),
      flicker(3720, 280, 130), flicker(3930, 340, 130, true), ground(4160, 700),
    ],
    enemies: [
      { kind: "popcorn", x: 1610, y: GROUND_Y, range: 110, period: 3.6 },
      { kind: "popcorn", x: 3020, y: GROUND_Y, range: 100, period: 3.2 },
    ],
    runes: [
      { x: 755, y: 310 }, { x: 1235, y: 220 }, { x: 1610, y: 300 },
      { x: 2430, y: 190 }, { x: 3020, y: 300 }, { x: 3785, y: 210 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "Función 9 pm" }],
  },
  {
    id: 25, name: "Dentro del GPU", virtue: "Diligencia", hint: "Bandas que te arrastran y láseres con ritmo",
    tip: "Las flechas del piso te empujan; cruza el láser cuando se apague",
    verse: "«La mano de los diligentes enriquece» — Proverbios 10:4",
    width: 4880, flagX: 4640, theme: chip, doubleJump: true, thorns: [],
    platforms: [
      ground(-120, 620), ground(500, 500, 130), ledge(1080, 380, 150), ground(1300, 520, -130),
      { ...ledge(1900, 370, 220), belt: 120 }, ledge(2230, 300, 160), ground(2460, 500), ground(2960, 500, -140),
      mover(3560, 360, 140, "y", 70, 2.8), ground(3780, 600, 150), ground(4380, 500),
    ],
    lasers: [
      { x: 760, y: 190, h: 272, beat: { period: 2.2, on: 1.1, offset: 0 } },
      { x: 1560, y: 190, h: 272, beat: { period: 2.2, on: 1.1, offset: 1.1 } },
      { x: 2720, y: 190, h: 272, beat: { period: 1.8, on: 0.9, offset: 0 } },
      { x: 3220, y: 190, h: 272, beat: { period: 2.4, on: 1.2, offset: 0.6 } },
      { x: 4080, y: 190, h: 272, beat: { period: 2, on: 1, offset: 0 } },
    ],
    runes: [
      { x: 900, y: 330 }, { x: 1155, y: 300 }, { x: 1440, y: 320 },
      { x: 2310, y: 220 }, { x: 3100, y: 320 }, { x: 3630, y: 250 },
    ],
    signs: [{ x: 320, y: GROUND_Y, text: "80 °C 🔥" }],
  },
  {
    id: 26, name: "Examen de Cálculo", virtue: "Entendimiento", hint: "Entra por la puerta de la respuesta correcta",
    tip: "Una puerta avanza; la otra te regresa al principio del salón",
    verse: "«Sabiduría ante todo; adquiere sabiduría» — Proverbios 4:7",
    width: 7080, flagX: 6800, theme: chalk, thorns: [],
    platforms: [ground(-120, 1000), ledge(400, 350, 180), ...ROOMS.slice(1, 4).flatMap(room), ground(6400, 800)],
    boards: [
      { x: 230, y: 190, text: "2 + 2 × 2 = ?" }, { x: 1830, y: 190, text: "d/dx x² = ?" },
      { x: 3430, y: 190, text: "∫ 2x dx = ?" }, { x: 5030, y: 190, text: "¿Cuánto quiere Luis a Fany?" },
      { x: 6600, y: 190, text: "Calificación: 10" },
    ],
    portals: [
      { x: 490, y: 350, label: "6", to: { x: 1700, y: GROUND_Y }, ok: true, say: "¡Correcto! Primero se multiplica 🤓" },
      { x: 780, y: GROUND_Y, label: "8", to: { x: 150, y: GROUND_Y }, say: "¡Jerarquía de operaciones, joven!" },
      { x: 2090, y: 350, label: "x", to: { x: 1700, y: GROUND_Y }, say: "Casi… se te perdió el 2" },
      { x: 2380, y: GROUND_Y, label: "2x", to: { x: 3300, y: GROUND_Y }, ok: true, say: "¡Correcto! Derivas como respiras" },
      { x: 3690, y: 350, label: "x² + C", to: { x: 4900, y: GROUND_Y }, ok: true, say: "¡Correcto! Y con su + C" },
      { x: 3980, y: GROUND_Y, label: "x²", to: { x: 3300, y: GROUND_Y }, say: "¡Te faltó el + C! 😱" },
      { x: 5290, y: 350, label: "∞", to: { x: 6500, y: GROUND_Y }, ok: true, say: "¡Correcto! Infinito ❤" },
      { x: 5580, y: GROUND_Y, label: "100", to: { x: 4900, y: GROUND_Y }, say: "Fany dice: ¿nomás 100? 😤" },
    ],
    runes: [
      { x: 330, y: 310 }, { x: 1900, y: 310 }, { x: 2240, y: 310 },
      { x: 3500, y: 310 }, { x: 5100, y: 310 }, { x: 6640, y: 310 },
    ],
    signs: [{ x: 120, y: GROUND_Y, text: "Sin copiar" }],
  },
  {
    id: 27, name: "Trineo de la Manada", virtue: "Unidad", hint: "¡Avalancha! Los cuatro perritos jalan el trineo",
    tip: "Las flechas azules dan turbo. No frenes de más: viene la avalancha",
    verse: "«Mirad cuán bueno es habitar los hermanos juntos en uno» — Salmos 133:1",
    width: 7280, flagX: 6950, theme: alpine, drive: 430, sled: true, chase: 385, chaser: "avalanche",
    thorns: [{ x: 750, w: 34 }, { x: 1780, w: 34 }, { x: 3720, w: 34 }, { x: 4720, w: 34 }, { x: 6350, w: 34 }],
    pads: [{ x: 420, w: 120 }, { x: 1450, w: 120 }, { x: 3340, w: 120 }, { x: 5960, w: 120 }],
    platforms: [
      ground(-120, 1300), ground(1330, 900), ground(2400, 560), spring(2740), ground(3240, 920),
      ground(4330, 700), ground(5200, 520), ground(5880, 1500),
    ],
    runes: [
      { x: 765, y: 320 }, { x: 1255, y: 330 }, { x: 1795, y: 320 },
      { x: 3040, y: 180 }, { x: 4245, y: 330 }, { x: 6365, y: 320 },
    ],
    signs: [{ x: 300, y: GROUND_Y, text: "¡Mush!" }],
  },
  {
    id: 28, name: "Cielo de Papalotes", virtue: "Libertad", hint: "Súbete al viento y planea entre papalotes",
    tip: "Entra a las corrientes de aire: te levantan solas",
    verse: "«Levantarán alas como águilas» — Isaías 40:31",
    width: 4720, flagX: 4440, theme: kites, thorns: [],
    platforms: [
      ground(-120, 700), ledge(880, 220, 160), ground(1160, 320), ledge(1800, 180, 130), ledge(2400, 300, 150),
      ground(2650, 360), ledge(3660, 170, 140), ground(3960, 800),
    ],
    winds: [
      { x: 620, y: 120, w: 200, h: 540, ax: 0, ay: -2900 },
      { x: 1530, y: 70, w: 210, h: 590, ax: 0, ay: -2900 },
      { x: 1950, y: 60, w: 430, h: 500, ax: 150, ay: -1150 },
      { x: 3060, y: 60, w: 190, h: 600, ax: 0, ay: -2900 },
      { x: 3390, y: 60, w: 200, h: 600, ax: 0, ay: -2900 },
    ],
    hazards: [hazard("bird", 2170, 120, 20, { axis: "y", range: 50, period: 2.8 }), hazard("bird", 4150, 300, 20, { axis: "x", range: 80, period: 2.6 })],
    runes: [
      { x: 720, y: 160 }, { x: 960, y: 150 }, { x: 1635, y: 120 },
      { x: 2170, y: 260 }, { x: 3155, y: 130 }, { x: 3730, y: 100 },
    ],
    signs: [{ x: 380, y: GROUND_Y, text: "¡A volar!" }],
  },
  {
    id: 29, name: "El Robo-Nahual", virtue: "Dominio propio", hint: "JEFE: písale la cabeza tres veces",
    tip: "Cae encima de los robots. Al jefe, tres pisotones",
    verse: "«Vestíos de toda la armadura de Dios» — Efesios 6:11",
    width: 3760, flagX: 3540, theme: foundry, doubleJump: true, thorns: [],
    platforms: [
      ground(-120, 1000), ledge(960, 370, 140), ground(1180, 620), ledge(1880, 350, 140), ground(2140, 1620),
      ledge(2480, 300, 150), ledge(3100, 300, 150),
    ],
    enemies: [
      { kind: "robot", x: 520, y: GROUND_Y, range: 90, period: 3.4 }, { kind: "robot", x: 760, y: GROUND_Y, range: 70, period: 2.8 },
      { kind: "robot", x: 1380, y: GROUND_Y, range: 100, period: 3 }, { kind: "robot", x: 1640, y: GROUND_Y, range: 90, period: 2.6 },
    ],
    fight: { x: 2880, y: GROUND_Y, range: 280, period: 6, hp: 3, wall: 3440 },
    runes: [
      { x: 520, y: 300 }, { x: 1030, y: 290 }, { x: 1380, y: 300 },
      { x: 1950, y: 270 }, { x: 2555, y: 220 }, { x: 3175, y: 220 },
    ],
    signs: [{ x: 300, y: GROUND_Y, text: "¡Písalos!" }, { x: 2240, y: GROUND_Y, text: "JEFE →" }],
  },
  {
    id: 30, name: "El Canalito", virtue: "Amor", hint: "Sin prisa: un paseo con Fany y puros recuerdos",
    tip: "Aquí nadie persigue a nadie. Junta los tulipanes 🌷",
    verse: "«Fuerte es como la muerte el amor» — Cantares 8:6",
    width: 4400, flagX: 4120, theme: canal, companion: true, calm: true, goal: "picnic", thorns: [],
    platforms: [
      ground(-120, 1100), mover(1060, 436, 130, "y", 12, 4), mover(1270, 430, 130, "y", 14, 3.6), mover(1480, 436, 130, "y", 12, 4.2),
      ground(1700, 900), rock(2670, 436, 110, 24), rock(2860, 424, 110, 24), rock(3050, 436, 110, 24), ground(3240, 1200),
    ],
    memories: [
      { x: 450, icon: "☕", text: "Un cafecito, y se nos fue el día platicando" },
      { x: 1980, icon: "🎬", text: "La película estaba mala. Nosotros, muy bien" },
      { x: 2420, icon: "👣", text: "Caminar sin rumbo, pero contigo" },
      { x: 3450, icon: "💧", text: "Los pies en el canalito" },
      { x: 3820, icon: "🎵", text: "Nuestra canción" },
    ],
    runes: [
      { x: 700, y: 330 }, { x: 1335, y: 320 }, { x: 1800, y: 330 },
      { x: 2220, y: 320 }, { x: 2915, y: 310 }, { x: 3640, y: 330 },
    ],
    signs: [{ x: 260, y: GROUND_Y, text: "Sin prisa" }],
  },
];
