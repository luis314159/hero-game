/** A still frame of each level, used as its cover on the map. */
import { createWorld } from "./physics";
import { drawWorld, photosReady } from "./render";
import { spritesReady } from "./sprites";
import type { Level } from "./types";

/** The most telling spot of each level, by level id (defaults to the start). */
const SPOTS: Record<number, number> = {
  1: 2420, 4: 1650, 5: 1000, 6: 640, 7: 1400, 8: 2560, 9: 3400, 10: 5720, 11: 1100, 12: 900,
  13: 2120, 14: 4330, 15: 2300, 16: 4230, 17: 620, 18: 700, 19: 1500, 20: 1400, 21: 1500,
  22: 900, 23: 960, 24: 1000, 25: 700, 26: 420, 27: 640, 28: 1610, 29: 2900, 30: 3560,
  31: 860, 32: 1400, 33: 2020, 34: 1240, 35: 660, 36: 1080, 37: 720, 38: 860, 39: 1560, 40: 4560,
};

/** Draws the covers one at a time, so the menu never freezes while they are being made. */
export async function thumbnails(levels: Level[], hero: HTMLCanvasElement, onCover: (id: number, url: string) => void): Promise<void> {
  await Promise.all([photosReady, spritesReady]);
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 270;
  const ctx = canvas.getContext("2d")!;
  for (const level of levels) {
    const world = createWorld(level);
    const x = SPOTS[level.id] ?? 150;
    world.time = 1.3;
    world.player.x = x;
    world.chaseX = x - (level.boss ? 120 : 190);
    world.dogFound = false;
    if (level.flying) {
      world.player.y = 270;
      world.rivalX = x + 220;
    }
    if (level.flip) Object.assign(world, { flip: -1 }, { player: { ...world.player, y: 90 } });
    if (level.swim) Object.assign(world.player, { y: 280, grounded: false });
    if (level.winds && !level.swim) Object.assign(world.player, { y: 250, grounded: false });
    if (level.cannons) Object.assign(world, { flung: true }, { player: { ...world.player, y: 200, vx: 500, vy: -150, grounded: false } });
    if (level.dark) world.light = 0.6;
    world.moving = true;
    if (level.tonics) Object.assign(world, { size: 1.7 }, { player: { ...world.player, y: 462 - 163, w: 71, h: 163 } });
    if (level.shadow) world.steps = [{ x: x - 130, y: world.player.y, t: -9, facing: 1 }];
    if (level.goal === "nativity") world.tasks = new Set([0, 1, 2, 3]);
    // Zoom on the lower part of the scene, where the action is.
    ctx.setTransform(0.75, 0, 0, 0.75, 0, 0);
    drawWorld(ctx, world, { x: Math.max(0, x - 260), y: level.flip ? 70 : 150, viewW: 640, viewH: 360 }, hero, level.id === 15, level.star);
    onCover(level.id, canvas.toDataURL("image/webp", 0.8));
    await new Promise((resolve) => setTimeout(resolve));
  }
}
