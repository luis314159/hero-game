/** Family missions: many star someone other than Luis, and each one brings its own mechanic. */
import { GROUND, ground, hazard, ledge, mover, rock, spring } from "./extras";
import type { Level, Platform, Theme } from "./types";

const crumble = (x: number, y: number, w: number): Platform => ledge(x, y, w, "crumble");
/** Rock from the sky down to `bottom`: only someone tiny fits below. */
const lid = (x: number, w: number, bottom = 392): Platform => rock(x, -600, w, 600 + bottom);
const hot = (p: Platform): Platform => ({ ...p, hot: true });

const park: Theme = {
  sky: ["#4f9fe0", "#a9daf5", "#fff0c9"], ridge: "#8fb27a", trees: ["#e08a3c", "#c9602e"],
  grass: "#8ccf4d", soil: "#7a5534", decoration: "park", weather: "none",
};
const barrio: Theme = {
  sky: ["#3b2a6b", "#d9607a", "#ffc27a"], ridge: "#7a4a6e", trees: ["#c96f4a", "#8f4a5e"],
  grass: "#ffd27a", soil: "#5a3d4a", decoration: "barrio", weather: "none",
};
const mesa: Theme = {
  sky: ["#1f8a8a", "#8fd6b8", "#fff2b8"], ridge: "#c98a4a", trees: ["#b0633a", "#8a4a2e"],
  grass: "#f2b84b", soil: "#8a4f2e", decoration: "canyon", weather: "none",
};
const fair: Theme = {
  sky: ["#1f2a6b", "#7a4fb0", "#ff9fb8"], ridge: "#4a3a8a", trees: ["#ff6f91", "#4fb0c9"],
  grass: "#ffe066", soil: "#4a2f6b", decoration: "circus", weather: "none", soft: true,
};
const monday: Theme = {
  sky: ["#6f7f9f", "#a9b4c9", "#e8d9c9"], ridge: "#8a93a9", trees: ["#7a86a3", "#5f6b8a"],
  grass: "#c9d4e8", soil: "#4a5270", decoration: "city", weather: "none",
};
const blackout: Theme = {
  sky: ["#0a1030", "#1a2450", "#2f3f70"], ridge: "#182450", trees: ["#24386a", "#1a2a55"],
  grass: "#7a9fd9", soil: "#1f2a50", decoration: "pine", weather: "stars",
};
const grill: Theme = {
  sky: ["#2a1530", "#a8432f", "#ffb35a"], ridge: "#5a2a2a", trees: ["#8a4a3a", "#5f3030"],
  grass: "#9fc45a", soil: "#4a2a22", decoration: "barrio", weather: "embers",
};
const mirror: Theme = {
  sky: ["#2a1a5a", "#5a3fb0", "#c9a9ff"], ridge: "#3f2a85", trees: ["#6a4fc0", "#4a3595"],
  grass: "#e0b0ff", soil: "#2f2060", decoration: "dream", weather: "none",
};
const dusk: Theme = {
  sky: ["#2a2440", "#8a4f6a", "#ffb98a"], ridge: "#4a3555", trees: ["#5a3f60", "#3f2d4a"],
  grass: "#f0c27a", soil: "#33263f", decoration: "pine", weather: "none",
};
const posada: Theme = {
  sky: ["#0b1238", "#22306e", "#5a4a8a"], ridge: "#1c2658", trees: ["#7a4a5a", "#5a3a55"],
  grass: "#e8c27a", soil: "#4a3040", decoration: "barrio", weather: "stars",
};

export const MISSIONS: Level[] = [
  {
    id: 31, name: "Las Llaves de la Mensa", virtue: "Diligencia", hint: "Adela perdió todo. ¡Lobito, olfatea!",
    tip: "Cuando Lobito diga «¡caliente!», quédate quieta y él escarba",
    verse: "«Buscad, y hallaréis» — Mateo 7:7",
    width: 4300, flagX: 4060, theme: park, star: "adela", buddy: "Lobito", gate: 3900,
    thorns: [{ x: 560, w: 50 }, { x: 2880, w: 50 }],
    platforms: [
      ground(-120, 1200), ground(1240, 800), ledge(1480, 350, 190), ledge(1760, 250, 170),
      mover(2110, 380, 140, "x", 50, 3), ground(2380, 700), crumble(3130, 380, 130), ground(3320, 1200),
    ],
    hazards: [hazard("bird", 1360, 230, 20, { axis: "y", range: 50, period: 2.8 }), hazard("bird", 2720, 290, 20, { axis: "x", range: 90, period: 2.8 })],
    digs: [
      { x: 860, y: GROUND, item: "🥪", text: "Una torta… de hace tres días" },
      { x: 1845, y: 250, item: "🕶️", text: "¡Los lentes! ¿Quién los subió aquí?" },
      { x: 2540, y: GROUND, item: "📱", text: "¡El celular! 47 llamadas perdidas" },
      { x: 3010, y: GROUND, item: "🧦", text: "Un calcetín. Ese es de Lobito" },
      { x: 3600, y: GROUND, item: "🔑", text: "¡LAS LLAVES! Buen niño, Lobito" },
    ],
    runes: [
      { x: 585, y: 320 }, { x: 1160, y: 320 }, { x: 1570, y: 270 },
      { x: 2180, y: 290 }, { x: 2905, y: 320 }, { x: 3195, y: 290 },
    ],
    signs: [{ x: 280, y: GROUND, text: "¿Y mis llaves?" }],
  },
  {
    id: 32, name: "El Pedido Imposible", virtue: "Esfuerzo", hint: "Fany entrega todo lo de Itzha antes de que se acabe el reloj",
    tip: "Cada entrega te regala segundos. Si llega a cero, empiezas otra vez",
    verse: "«Considera los caminos de su casa» — Proverbios 31:27",
    width: 5600, flagX: 5340, theme: barrio, star: "fany", doubleJump: true, gate: 5180, clock: 18, bonus: 7,
    thorns: [{ x: 2560, w: 60 }, { x: 4580, w: 60 }],
    platforms: [
      ground(-120, 1000), ledge(420, 340, 200), mover(970, 390, 130, "x", 60, 2.4), ground(1200, 700),
      spring(1930), ledge(2120, 190, 220), ground(2400, 700), crumble(3150, 380, 120), crumble(3330, 330, 120),
      ground(3520, 620), mover(4200, 330, 140, "y", 70, 2.6), ground(4420, 1260),
    ],
    hazards: [hazard("bird", 1700, 300, 20, { axis: "y", range: 70, period: 2.4 }), hazard("bird", 3720, 320, 20, { axis: "x", range: 90, period: 2.4 })],
    orders: [
      { x: 540, y: 340, text: "¡En la azotea! ¿Quién pide en la azotea?" },
      { x: 1450, y: GROUND, text: "«¿Me haces descuento?» No, seño" },
      { x: 2240, y: 190, text: "Entrega aérea. Cinco estrellas ⭐" },
      { x: 2860, y: GROUND, text: "«Ya no lo quiero.» ¿CÓMO QUE YA NO?" },
      { x: 3950, y: GROUND, text: "Pagó con puro cambio 🪙" },
      { x: 4900, y: GROUND, text: "¡ÚLTIMA CAJA! ¡Itzha lo logró!" },
    ],
    runes: [
      { x: 1020, y: 290 }, { x: 1320, y: 300 }, { x: 1975, y: 260 },
      { x: 2590, y: 300 }, { x: 3390, y: 240 }, { x: 4270, y: 230 },
    ],
    signs: [{ x: 260, y: GROUND, text: "Itzha ♥" }],
  },
  {
    id: 33, name: "Chiquito y Grandote", virtue: "Humildad", hint: "Un café te encoge, un taco te hace GIGANTE",
    tip: "☕ chiquito: cabes en los túneles · 🌮 gigante: rompes muros · 💧 normal",
    verse: "«El que se humilla, será ensalzado» — Lucas 14:11",
    width: 5200, flagX: 4940, theme: mesa, thorns: [],
    platforms: [ground(-120, 1700), lid(760, 360), ground(1710, 1400), ground(3410, 1900), lid(3780, 320)],
    tonics: [
      { x: 600, y: 430, size: 0.5 }, { x: 1240, y: 430, size: 1 }, { x: 1880, y: 430, size: 1.7 },
      { x: 3600, y: 430, size: 0.5 }, { x: 4210, y: 430, size: 1 }, { x: 4360, y: 430, size: 1.7 },
    ],
    walls: [{ x: 2140, y: 60, w: 60, h: 402 }, { x: 2480, y: 60, w: 60, h: 402 }, { x: 2820, y: 60, w: 60, h: 402 }, { x: 4600, y: 60, w: 90, h: 402 }],
    enemies: [
      { kind: "robot", x: 2340, y: GROUND, range: 60, period: 2.8 }, { kind: "robot", x: 2680, y: GROUND, range: 60, period: 2.4 },
    ],
    runes: [
      { x: 940, y: 430 }, { x: 1420, y: 330 }, { x: 1645, y: 330 },
      { x: 2340, y: 270 }, { x: 3260, y: 230 }, { x: 3940, y: 430 },
    ],
    signs: [{ x: 300, y: GROUND, text: "Café y tacos" }],
  },
  {
    id: 34, name: "Bala de Cañón", virtue: "Audacia", hint: "Yuuki se metió a los cañones de la feria",
    tip: "Dentro del cañón, salta para disparar cuando apunte bien",
    verse: "«El justo está confiado como un leoncillo» — Proverbios 28:1",
    width: 5700, flagX: 5440, theme: fair, star: "Yuuki", thorns: [],
    platforms: [ground(-120, 700), ground(1900, 520), ground(3560, 470), ground(4960, 860)],
    cannons: [
      { x: 520, y: 400, angle: 45, swing: 0, period: 1, power: 900 },
      { x: 1040, y: 390, angle: 40, swing: 35, period: 2.6, power: 900 },
      { x: 1540, y: 310, angle: 35, swing: 40, period: 2.4, power: 850 },
      { x: 2320, y: 400, angle: 25, swing: 35, period: 2.6, power: 1000 },
      { x: 2760, y: 200, angle: 50, swing: 35, period: 2.4, power: 850 },
      { x: 3260, y: 270, angle: 40, swing: 40, period: 2.2, power: 850 },
      { x: 3950, y: 400, angle: 45, swing: 25, period: 2.4, power: 950 },
      { x: 4500, y: 330, angle: 45, swing: 0, period: 1, power: 950, auto: true },
    ],
    hazards: [
      hazard("balloon", 1290, 330, 22, { axis: "y", range: 60, period: 2.8 }),
      hazard("balloon", 3020, 230, 22, { axis: "y", range: 60, period: 2.6 }),
    ],
    runes: [
      { x: 780, y: 280 }, { x: 1300, y: 190 }, { x: 2150, y: 320 },
      { x: 2540, y: 190 }, { x: 3750, y: 320 }, { x: 4760, y: 210 },
    ],
    signs: [{ x: 280, y: GROUND, text: "¡Pum!" }],
  },
  {
    id: 35, name: "Lunes, 6 a. m.", virtue: "Paciencia", hint: "El tiempo solo avanza si tú te mueves",
    tip: "Quédate quieto y todo se congela: mira, piensa y corre",
    verse: "«Nuevas son cada mañana» — Lamentaciones 3:23",
    width: 4700, flagX: 4440, theme: monday, frozen: true, thorns: [],
    platforms: [
      ground(-120, 1300), mover(1240, 380, 140, "y", 70, 1.6), mover(1460, 340, 140, "y", 70, 1.4), ground(1680, 900),
      { ...ledge(2640, 380, 140), beat: { period: 1.4, on: 0.9, offset: 0 } }, { ...ledge(2850, 330, 140), beat: { period: 1.4, on: 0.9, offset: 0.7 } },
      ground(3060, 1760),
    ],
    lasers: [{ x: 2380, y: 190, h: 272, beat: { period: 1, on: 0.55, offset: 0 } }, { x: 3860, y: 190, h: 272, beat: { period: 0.9, on: 0.5, offset: 0.3 } }],
    hazards: [
      hazard("alarm", 560, 330, 24, { axis: "y", range: 105, period: 1.1 }), hazard("alarm", 780, 330, 24, { axis: "y", range: 105, period: 0.95 }),
      hazard("alarm", 1000, 330, 24, { axis: "y", range: 105, period: 0.85 }), hazard("alarm", 2060, 425, 24, { axis: "x", range: 130, period: 1.4 }),
      hazard("alarm", 3380, 330, 24, { axis: "y", range: 105, period: 0.9 }), hazard("alarm", 3620, 330, 24, { axis: "y", range: 105, period: 1.05 }),
    ],
    runes: [
      { x: 670, y: 310 }, { x: 1310, y: 260 }, { x: 1530, y: 230 },
      { x: 2060, y: 300 }, { x: 2920, y: 230 }, { x: 3500, y: 310 },
    ],
    signs: [{ x: 300, y: GROUND, text: "5 min más…" }],
  },
  {
    id: 36, name: "Apagón", virtue: "Luz", hint: "Se fue la luz. Jupy no le teme a la oscuridad… casi",
    tip: "Cada brinco es un ladrido que alumbra todo un momento",
    verse: "«Lámpara es a mis pies tu palabra» — Salmos 119:105",
    width: 4700, flagX: 4440, theme: blackout, star: "Jupy", dark: true,
    thorns: [{ x: 520, w: 50 }, { x: 2250, w: 60 }, { x: 3140, w: 50 }],
    platforms: [
      ground(-120, 900), ground(910, 500), ledge(1470, 380, 160), ledge(1700, 310, 160), ground(1930, 700),
      crumble(2690, 390, 130), ground(2880, 500), mover(3440, 390, 150, "x", 50, 3), ground(3680, 1140),
    ],
    hazards: [hazard("bird", 1160, 300, 20, { axis: "y", range: 60, period: 3 }), hazard("bird", 4060, 300, 20, { axis: "x", range: 100, period: 3 })],
    runes: [
      { x: 545, y: 320 }, { x: 845, y: 320 }, { x: 1780, y: 230 },
      { x: 2280, y: 320 }, { x: 2755, y: 290 }, { x: 3515, y: 290 },
    ],
    signs: [{ x: 280, y: GROUND, text: "¿Y la luz?" }],
  },
  {
    id: 37, name: "La Carne Asada", virtue: "Templanza", hint: "El piso es la parrilla. ¡No te quedes parado!",
    tip: "En la parrilla brinca y brinca: si te detienes, te asas",
    verse: "«Cuando pasares por el fuego, no te quemarás» — Isaías 43:2",
    width: 4700, flagX: 4440, theme: grill, thorns: [],
    platforms: [
      ground(-120, 700), hot(ground(580, 460)), ground(1040, 220), hot(ledge(1350, 380, 150)), hot(ledge(1580, 320, 150)),
      ledge(1810, 260, 140), ground(2020, 280), hot(ground(2300, 760)), ledge(2460, 350, 110), ledge(2780, 350, 110),
      ground(3060, 240), hot(mover(3380, 380, 140, "y", 50, 2.6)), hot(mover(3600, 340, 140, "y", 50, 2.2)), ground(3820, 1000),
    ],
    hazards: [hazard("meteor", 2650, 230, 22, { axis: "y", range: 100, period: 2.8 })],
    runes: [
      { x: 800, y: 320 }, { x: 1425, y: 290 }, { x: 1880, y: 170 },
      { x: 2515, y: 270 }, { x: 2835, y: 270 }, { x: 3670, y: 230 },
    ],
    signs: [{ x: 320, y: GROUND, text: "¿Término?" }],
  },
  {
    id: 38, name: "El Control de la Mensa", virtue: "Adaptación", hint: "Adela te cambió los botones. Qué chistosa",
    tip: "En las zonas moradas, izquierda es derecha y derecha es izquierda",
    verse: "«Los postreros serán primeros» — Mateo 20:16",
    width: 4700, flagX: 4440, theme: mirror, thorns: [{ x: 1000, w: 60 }, { x: 2560, w: 60 }],
    swaps: [{ x: 640, w: 900 }, { x: 2200, w: 760 }, { x: 3300, w: 620 }],
    platforms: [
      ground(-120, 1340), mover(1290, 390, 150, "x", 40, 3), ground(1520, 480), ledge(2060, 370, 150), ground(2270, 700),
      ledge(3030, 370, 160), ground(3250, 300), crumble(3620, 370, 150), ground(3840, 980),
    ],
    hazards: [hazard("drone", 1760, 320, 24, { axis: "y", range: 90, period: 2.8 })],
    runes: [
      { x: 820, y: 330 }, { x: 1030, y: 310 }, { x: 1365, y: 290 },
      { x: 2590, y: 310 }, { x: 3110, y: 280 }, { x: 3695, y: 270 },
    ],
    signs: [{ x: 320, y: GROUND, text: "Atte: Adela 😜" }],
  },
  {
    id: 39, name: "Tu Propia Sombra", virtue: "Constancia", hint: "Todo lo que haga Jaleita, su sombra lo repite detrás",
    tip: "No te detengas ni regreses por donde viniste: la sombra viene pisándote",
    verse: "«Sigue la justicia, la fe, la caridad, la paz» — 2 Timoteo 2:22",
    width: 5000, flagX: 4740, theme: dusk, star: "Jaleita", shadow: 1.5,
    thorns: [{ x: 620, w: 50 }, { x: 2700, w: 60 }, { x: 4180, w: 50 }],
    platforms: [
      ground(-120, 1120), ledge(1050, 380, 150), ledge(1270, 310, 150), ground(1500, 620), ledge(1660, 340, 150),
      crumble(2170, 380, 140), ground(2370, 760), mover(3180, 390, 150, "y", 30, 2.8), ledge(3400, 320, 150), ground(3630, 1370),
    ],
    hazards: [hazard("rock", 1980, 436, 24), hazard("bird", 2960, 300, 20, { axis: "y", range: 60, period: 2.8 })],
    runes: [
      { x: 645, y: 320 }, { x: 1345, y: 220 }, { x: 1735, y: 250 },
      { x: 2240, y: 280 }, { x: 2730, y: 310 }, { x: 3475, y: 230 },
    ],
    signs: [{ x: 300, y: GROUND, text: "No voltees" }],
  },
  {
    id: 40, name: "La Posada", virtue: "Hospitalidad", hint: "Toda la familia pide posada y rompe piñatas",
    tip: "Toca cada puerta y pégale a las piñatas brincando desde abajo",
    verse: "«Gloria en las alturas a Dios, y en la tierra paz» — Lucas 2:14",
    width: 5000, flagX: 4700, theme: posada, pack: true, companion: true, sister: true, goal: "nativity", gate: 4480, thorns: [],
    platforms: [
      ground(-120, 1100), ledge(520, 350, 190), ledge(1060, 380, 150), ground(1290, 900), ledge(1690, 340, 200),
      mover(2260, 380, 150, "x", 40, 3), ground(2500, 920), crumble(3490, 380, 150), ground(3710, 1290),
    ],
    pinatas: [{ x: 615, y: 190 }, { x: 1480, y: 270 }, { x: 2720, y: 270 }, { x: 3260, y: 270 }, { x: 4240, y: 270 }],
    orders: [
      { x: 820, y: GROUND, text: "«Aquí no es mesón, sigan adelante»" },
      { x: 1790, y: 340, text: "«Ya se pueden ir y no molestar»" },
      { x: 2960, y: GROUND, text: "«No hay lugar… pero tomen un ponche»" },
      { x: 4000, y: GROUND, text: "«¡Entren, santos peregrinos!» 🎉" },
    ],
    runes: [
      { x: 1135, y: 290 }, { x: 1380, y: 330 }, { x: 1790, y: 250 },
      { x: 2335, y: 290 }, { x: 3565, y: 280 }, { x: 3850, y: 330 },
    ],
    signs: [{ x: 300, y: GROUND, text: "Nochebuena" }],
  },
];
