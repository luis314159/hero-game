import { expect, it } from "vitest";
import { LEVELS } from "../src/game/levels";
import { createWorld, step } from "../src/game/physics";

it("the race cannot be won without touching anything", () => {
  const world = createWorld(LEVELS.find((l) => l.rival)!);
  for (let i = 0; i < 60 * 120 && !world.done; i++) step(world, { left: false, right: false, jump: false, jumpPressed: false }, 1 / 60);
  expect(world.done).toBe(false);
});
