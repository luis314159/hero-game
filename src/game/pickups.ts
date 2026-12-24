/** Things found along the way, scattered over the solid ground of every level. */
import type { Level } from "./types";

export type PickupKind = "token" | "monster" | "asada" | "rosary" | "cross" | "weight" | "guitar" | "math" | "money" | "communism" | "bat" | "spider" | "bible" | "book";

export interface Pickup {
  x: number;
  y: number;
  kind: PickupKind;
}

export const PICKUP_TEXT: Record<PickupKind, string> = {
  token: "+1 token",
  monster: "Monster blanco: ¡velocidad!",
  asada: "Carne asada: +1 vida",
  rosary: "Rosario: escudo",
  cross: "La cruz: escudo",
  weight: "Pesas: ¡invencible!",
  guitar: "Guitarra: doble salto",
  math: "∫ π Σ: salto lunar",
  money: "¡Lana! +5 tokens",
  communism: "Comunismo: −1 vida",
  bat: "Murciélago: a planear",
  spider: "Sentido arácnido: doble salto",
  bible: "La Biblia: vida completa y escudo",
  book: "Un buen libro: +3 tokens",
};

const ORDER: PickupKind[] = ["monster", "bible", "money", "communism", "book", "rosary", "bat", "asada", "spider", "math", "communism", "guitar", "weight", "communism", "cross"];
const SPACING = 430;

/** Deterministic layout: clear of the start, the finish, signs and obstacles. */
export function pickupsFor(level: Level): Pickup[] {
  const busy = (x: number, margin: number): boolean =>
    x < 380 ||
    x > level.flagX - 260 ||
    level.thorns.some((t) => x > t.x - margin && x < t.x + t.w + margin) ||
    level.signs.some((s) => Math.abs(s.x - x) < 90) ||
    (level.portals ?? []).some((q) => Math.abs(q.x - x) < 70) ||
    (level.lasers ?? []).some((l) => Math.abs(l.x - x) < 50) ||
    (level.walls ?? []).some((w) => x > w.x - 40 && x < w.x + w.w + 40) ||
    (level.tonics ?? []).some((q) => Math.abs(q.x - x) < 60) ||
    // Never buried inside a rock.
    level.platforms.some((p) => (p.type === "stone" || p.type === "boulder") && x > p.x - 30 && x < p.x + p.w + 30) ||
    (level.hazards ?? []).some((h) => Math.abs(h.x - x) < margin + (h.move?.axis === "x" ? h.move.range : 0));

  const list: Pickup[] = [];
  if (level.flying) {
    // Waves of tokens in the sky, with a Monster now and then.
    for (let x = 500, i = 0; x < level.flagX - 200; x += 140, i++) {
      list.push({ x, y: 240 + Math.sin(i / 2) * 120, kind: i % 12 === 11 ? "monster" : "token" });
    }
    return list;
  }
  let next = level.id;
  for (const p of level.platforms) {
    if (p.type !== "ground" || p.ceiling) continue;
    for (let x = p.x + 160; x < p.x + p.w - 110; x += SPACING) {
      if (busy(x, 130)) continue;
      let kind = ORDER[next++ % ORDER.length];
      if ((level.calm || level.goal === "nativity") && kind === "communism") kind = "book";
      list.push({ x, y: p.y - (kind === "communism" ? 26 : 62), kind });
      // A short trail of tokens between power-ups.
      for (let i = 1; i <= 3; i++) {
        const tx = x + 105 + i * 46;
        if (tx < p.x + p.w - 40 && !busy(tx, 60)) list.push({ x: tx, y: p.y - 40, kind: "token" });
      }
    }
  }
  return list;
}
