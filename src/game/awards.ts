/** Achievements, all worked out from the saved progress. */
import { FINALE, LEVELS } from "./levels";
import { stars, totalRunes, type Progress } from "./storage";

export interface Award {
  icon: string;
  name: string;
  how: string;
  won: (p: Progress) => boolean;
}

const passed = (p: Progress, ids: number[]): boolean => ids.every((id) => p.best[id] !== undefined);
const ids = LEVELS.map((level) => level.id);
const tokens = (p: Progress): number => Object.values(p.tokens).reduce((a, b) => a + b, 0);

export const AWARDS: Award[] = [
  { icon: "👟", name: "Primer paso", how: "Termina un nivel", won: (p) => Object.keys(p.best).length > 0 },
  { icon: "🐾", name: "Manada completa", how: "Encuentra a los cuatro perritos", won: (p) => passed(p, [1, 4, 8, 13]) },
  { icon: "🏁", name: "Terror de los OVNIS", how: "Gana la carrera contra el alien", won: (p) => passed(p, [19]) },
  { icon: "✝️", name: "Hasta la cima", how: "Termina la historia", won: (p) => passed(p, ids.slice(0, FINALE + 1)) },
  { icon: "🙃", name: "De cabeza", how: "Sal del Mundo al Revés", won: (p) => passed(p, [22]) },
  { icon: "🎓", name: "Exento", how: "Aprueba Cálculo sin caerte", won: (p) => Boolean(p.clean[26]) },
  { icon: "🤖", name: "Chatarrero", how: "Vence al Robo-Nahual", won: (p) => passed(p, [29]) },
  { icon: "🌷", name: "Ramo completo", how: "Junta los 6 tulipanes del Canalito", won: (p) => p.best[30] === 6 },
  { icon: "🔑", name: "Detective canino", how: "Encuentra las llaves de Adela", won: (p) => passed(p, [31]) },
  { icon: "📦", name: "Envío exprés", how: "Entrega todo lo de Itzha a tiempo", won: (p) => passed(p, [32]) },
  { icon: "🌮", name: "Talla única", how: "Termina Chiquito y Grandote", won: (p) => passed(p, [33]) },
  { icon: "🔦", name: "Lamparita con patas", how: "Cruza el Apagón sin caerte", won: (p) => Boolean(p.clean[36]) },
  { icon: "🥩", name: "Término medio", how: "Sal de la parrilla sin caerte", won: (p) => Boolean(p.clean[37]) },
  { icon: "🌟", name: "Nochebuena", how: "Llega al Nacimiento con toda la familia", won: (p) => passed(p, [40]) },
  { icon: "🛡️", name: "Intocable", how: "Pasa 10 niveles sin caerte", won: (p) => Object.values(p.clean).filter(Boolean).length >= 10 },
  { icon: "✳", name: "Millonario en tokens", how: "Junta 500 tokens", won: (p) => tokens(p) >= 500 },
  { icon: "◆", name: "Cazador de runas", how: "Junta 100 runas", won: (p) => totalRunes(p) >= 100 },
  { icon: "👑", name: "Perfecto", how: "Tres estrellas en todos los niveles", won: (p) => LEVELS.every((l) => stars(p, l.id, l.runes.length) === 3) },
];
