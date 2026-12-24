/** Leaving a ledge or bumping a wall must never throw the hero across the block. */
import { describe, expect, it } from "vitest";
import { LEVELS } from "../src/game/levels";
import { createWorld, step } from "../src/game/physics";

const solid = ["ground", "stone", "boulder"];

describe.each(LEVELS.filter((l) => !l.drive))("edges of level $id", (level) => {
  it("never teleports", () => {
    const jumps: string[] = [];
    // Blocks that start above the screen cannot be walked on.
    for (const r of level.platforms.filter((p) => solid.includes(p.type) && !p.move && p.y > 0)) {
      for (const dir of [-1, 1]) {
        // Walk off each edge, starting at several distances to hit every frame offset.
        for (let back = 0; back <= 12; back++) {
          const world = createWorld(level);
          const p = world.player;
          const edge = dir < 0 ? r.x : r.x + r.w;
          p.x = edge - p.w / 2 - dir * (30 + back);
          p.y = r.y - p.h;
          if (p.x < 6 || p.x > level.width - p.w - 18) continue;
          for (let f = 0; f < 40; f++) {
            const x = p.x;
            const events = step(world, { left: dir < 0, right: dir > 0, jump: false, jumpPressed: false }, 1 / 60);
            if (events.includes("fall") || events.includes("portal") || events.includes("load")) break;
            if (Math.abs(p.x - x) > 30) {
              jumps.push(`block ${r.x},${r.y} dir ${dir}: ${Math.round(x)} -> ${Math.round(p.x)}`);
              break;
            }
          }
        }
      }
    }
    expect([...new Set(jumps)].slice(0, 6)).toEqual([]);
  });
});
