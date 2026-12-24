/** A search bot proves that every flag and rune is reachable. */
import { describe, expect, it } from "vitest";
import { LEVELS } from "../src/game/levels";
import { createWorld, step, type World } from "../src/game/physics";

const DT = 1 / 60;
const FRAMES = 6;

const clone = (w: World): World => ({
  ...w,
  player: { ...w.player },
  collected: new Set(w.collected),
  crumbling: new Map(w.crumbling),
});

/** Best-first search over held inputs; returns true once `goal` is met without falling. */
function reachable(level: (typeof LEVELS)[number], targetX: number, goal: (w: World) => boolean): boolean {
  const queue: { world: World; jump: boolean; score: number }[] = [{ world: createWorld(level), jump: false, score: 0 }];
  const seen = new Set<string>();
  for (let n = 0; n < 60000 && queue.length; n++) {
    const node = queue.pop()!;
    for (const dir of [1, 0, -1]) {
      for (const jump of [false, true]) {
        const world = clone(node.world);
        let found = false;
        for (let f = 0; f < FRAMES && !found; f++) {
          step(world, { left: dir < 0, right: dir > 0, jump, jumpPressed: jump && !node.jump && f === 0 }, DT);
          found = goal(world);
        }
        if (world.falls > 0) continue;
        if (found) return true;
        const p = world.player;
        const key = [p.x / 12, p.y / 12, p.vx / 80, p.vy / 120, (world.time % 36) * 3].map(Math.round).join() + jump;
        if (seen.has(key)) continue;
        seen.add(key);
        const score = -Math.abs(p.x - targetX) - world.time * 20;
        let i = queue.length;
        while (i > 0 && queue[i - 1].score > score) i--;
        queue.splice(i, 0, { world, jump, score });
      }
    }
  }
  return false;
}

describe.each(LEVELS)("level $id", (level) => {
  it("can be finished", () => {
    expect(reachable(level, level.flagX, (w) => w.done)).toBe(true);
  });

  it.each(level.runes.map((r, i) => ({ ...r, i })))("rune $i is reachable", ({ x, i }) => {
    expect(reachable(level, x, (w) => w.collected.has(i))).toBe(true);
  });
});
