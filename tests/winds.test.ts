/** A wind drawn going up must lift the hero, even one who is falling and touches nothing. */
import { describe, expect, it } from "vitest";
import { LEVELS } from "../src/game/levels";
import { createWorld, step } from "../src/game/physics";

const STILL = { left: false, right: false, jump: false, jumpPressed: false };

describe.each(LEVELS.filter((l) => l.winds))("winds of level $id", (level) => {
  const up = level.winds!.map((wind, index) => ({ wind, index })).filter(({ wind }) => wind.ay < 0);
  it.each(up)("wind $index lifts", ({ wind }) => {
    const world = createWorld({ ...level, hazards: [] });
    const start = wind.y + wind.h * 0.6;
    Object.assign(world.player, { x: wind.x + wind.w / 4, y: start - world.player.h / 2, vx: 0, vy: level.swim ? 130 : 300, grounded: false });
    for (let f = 0; f < 120; f++) expect(step(world, STILL, 1 / 60)).not.toContain("fall");
    expect(world.player.y + world.player.h / 2).toBeLessThan(start - 60);
  });
});

describe("the wide wind of the kite level", () => {
  const level = LEVELS.find((l) => l.id === 28)!;
  it.each([0, 0.35, 9])("carries the hero across after holding right for %d s", (hold) => {
    for (let phase = 0; phase < 28; phase++) {
      const world = createWorld(level);
      world.time = phase / 10;
      Object.assign(world.player, { x: hold ? 1850 : 1990, y: 84, vx: 0, vy: 0, grounded: hold > 0 });
      let landed = false;
      for (let f = 0; f < 480 && !landed; f++) {
        const events = step(world, { ...STILL, right: f / 60 < hold }, 1 / 60);
        expect(events).not.toContain("fall");
        expect(events).not.toContain("hurt");
        landed = world.player.grounded && world.player.x > 2360;
      }
      expect(landed).toBe(true);
    }
  });
});
