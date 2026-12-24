/** Dev-only contact sheet: one frame per level, then every skin. Open /shots.html. */
import heroUrl from "../src/assets/hero.webp";
import { LEVELS } from "../src/game/levels";
import { createWorld } from "../src/game/physics";
import { drawWorld } from "../src/game/render";
import { SKINS, paintSkin } from "../src/game/skins";

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.src = src;
  });

const image = await load(heroUrl);
await new Promise((resolve) => setTimeout(resolve, 1500));

/** Where to put the camera for each level id (defaults to the start). */
const SPOTS: Record<number, number> = { 1: 2420, 4: 1650, 5: 1000, 6: 640, 7: 1400, 8: 2560, 9: 3400, 10: 5550, 11: 1100, 12: 900, 13: 2120, 14: 4250, 15: 2300, 16: 4230, 17: 620, 18: 700, 19: 1500, 20: 1400, 21: 1500 };

for (const level of LEVELS) {
  const canvas = document.body.appendChild(document.createElement("canvas"));
  canvas.width = 960;
  canvas.height = 540;
  const world = createWorld(level);
  const x = SPOTS[level.id] ?? 150;
  world.time = 1.3;
  world.player.x = x;
  world.chaseX = x - 210;
  const camX = Math.max(0, x - 330);
  world.dogFound = level.id === 8;
  if (level.flying) {
    world.player.y = 250;
    world.rivalX = x + 260;
  }
  drawWorld(canvas.getContext("2d")!, world, { x: camX, y: 0, viewW: 960, viewH: 540 }, paintSkin(image, SKINS[1]), level.id === 15);
}

for (const skin of SKINS) {
  const figure = document.body.appendChild(paintSkin(image, skin));
  figure.style.cssText = "width:300px;height:382px;background:#1b5a44";
}
