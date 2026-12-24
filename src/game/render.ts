/** Canvas drawing for one frame of the world. */
import { PLAYER_H, PLAYER_W, RUN_SPEED, isGone, platformAt, type World } from "./physics";
import type { Platform, Theme } from "./types";

export interface Camera {
  x: number;
  y: number;
  viewW: number;
  viewH: number;
}

type Ctx = CanvasRenderingContext2D;

/** Deterministic pseudo-random number in [0, 1) used to scatter scenery. */
const seeded = (n: number): number => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function polygon(ctx: Ctx, color: string, points: [number, number][]): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fill();
}

function box(ctx: Ctx, color: string, x: number, y: number, w: number, h: number, radius: number): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fill();
}

function circle(ctx: Ctx, color: string, x: number, y: number, r: number): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawTree(ctx: Ctx, theme: Theme, x: number, base: number, h: number, color: string): void {
  if (theme.decoration === "pine") {
    for (let i = 0; i < 3; i++) {
      const y = base - h * (0.12 + i * 0.27);
      const w = h * 0.34 * (1 - i * 0.24);
      polygon(ctx, color, [[x - w / 2, y], [x, y - h * 0.42], [x + w / 2, y]]);
    }
    ctx.fillRect(x - h * 0.022, base - h * 0.14, h * 0.044, h * 0.14);
  } else if (theme.decoration === "cactus") {
    const w = h * 0.1;
    box(ctx, color, x - w / 2, base - h * 0.7, w, h * 0.7, w / 2);
    box(ctx, color, x - w * 1.8, base - h * 0.5, w * 2, w * 0.7, w / 3);
    box(ctx, color, x - w * 1.8, base - h * 0.66, w * 0.7, h * 0.2, w / 3);
    box(ctx, color, x, base - h * 0.38, w * 2, w * 0.7, w / 3);
    box(ctx, color, x + w * 1.3, base - h * 0.55, w * 0.7, h * 0.2, w / 3);
  }
}

function drawBackground(ctx: Ctx, theme: Theme, cam: Camera, t: number): void {
  const sky = ctx.createLinearGradient(0, -cam.viewH * 0.4, 0, 540);
  theme.sky.forEach((color, i) => sky.addColorStop(i / 2, color));
  ctx.fillStyle = sky;
  ctx.fillRect(cam.x - 60, cam.y - 80, cam.viewW + 120, cam.viewH + 160);

  const dark = theme.weather === "stars";
  circle(ctx, dark ? "#e8ecff" : "#fff6cf", cam.x + cam.viewW * 0.8, cam.y + cam.viewH * 0.16, 32);

  const ridge: [number, number][] = [[cam.x - 60, 640]];
  for (let x = -60; x <= cam.viewW + 150; x += 90) {
    const world = x + cam.x * 0.4;
    ridge.push([cam.x + x, 340 - Math.sin(world * 0.004) * 50]);
  }
  ridge.push([cam.x + cam.viewW + 150, 640]);
  polygon(ctx, theme.ridge, ridge);

  [{ par: 0.35, base: 540, size: 150, gap: 100 }, { par: 0.6, base: 620, size: 210, gap: 150 }].forEach((layer, li) => {
    const start = Math.floor((cam.x * layer.par - 200) / layer.gap);
    for (let i = start; i < start + Math.ceil((cam.viewW + 400) / layer.gap) + 1; i++) {
      const x = i * layer.gap + seeded(i * 13 + li) * 44 + cam.x * (1 - layer.par);
      drawTree(ctx, theme, x, layer.base, layer.size + seeded(i * 29 + li) * 100, theme.trees[li]);
    }
  });

  if (theme.weather === "none") return;
  const count = theme.weather === "stars" ? 60 : 90;
  ctx.strokeStyle = "rgba(200,225,255,.55)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < count; i++) {
    const speed = theme.weather === "rain" ? 620 : theme.weather === "snow" ? 55 : 0;
    const x = cam.x + seeded(i) * cam.viewW;
    const y = cam.y + ((seeded(i + 500) * cam.viewH + t * speed) % cam.viewH);
    if (theme.weather === "rain") {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 5, y + 16);
      ctx.stroke();
    } else {
      circle(ctx, "rgba(255,255,255,.8)", x, y, theme.weather === "snow" ? 2.6 : 1.4);
    }
  }
}

function drawPlatform(ctx: Ctx, theme: Theme, r: Platform): void {
  if (r.type === "ground") {
    ctx.fillStyle = theme.soil;
    ctx.fillRect(r.x, r.y, r.w, 640 - r.y);
    box(ctx, theme.grass, r.x - 3, r.y - 8, r.w + 6, 22, 10);
  } else if (r.type === "stone" || r.type === "boulder") {
    box(ctx, "#7d7060", r.x, r.y, r.w, r.h, r.type === "boulder" ? 40 : 14);
    box(ctx, theme.grass, r.x + 8, r.y - 6, r.w - 16, 12, 6);
  } else {
    const color = r.type === "moving" ? "#5b86a8" : r.type === "crumble" ? "#a8765a" : "#9a6a38";
    box(ctx, color, r.x, r.y, r.w, r.h, 9);
    box(ctx, theme.grass, r.x, r.y - 4, r.w, 8, 4);
    if (r.type === "crumble") {
      ctx.strokeStyle = "#3b2416";
      ctx.lineWidth = 2;
      for (let x = r.x + 25; x < r.x + r.w - 10; x += 35) {
        ctx.beginPath();
        ctx.moveTo(x, r.y + 4);
        ctx.lineTo(x + 8, r.y + 12);
        ctx.lineTo(x + 2, r.y + r.h - 2);
        ctx.stroke();
      }
    }
  }
}

function drawGoal(ctx: Ctx, x: number, last: boolean, t: number): void {
  box(ctx, "#7d7060", x - 34, 446, 68, 16, 6);
  if (last) {
    // The final summit is crowned with a cross.
    box(ctx, "#ffd166", x - 7, 252, 14, 196, 4);
    box(ctx, "#ffd166", x - 40, 292, 80, 14, 4);
    return;
  }
  box(ctx, "#e8e2d4", x - 3, 254, 6, 196, 3);
  const wave = Math.sin(t * 6) * 7;
  polygon(ctx, "#12a5e8", [[x + 3, 256], [x + 82, 274 + wave], [x + 3, 298]]);
}

export function drawWorld(ctx: Ctx, world: World, cam: Camera, hero: HTMLCanvasElement | null, last: boolean): void {
  const { level, player: p, time: t } = world;
  ctx.save();
  ctx.translate(-cam.x, -cam.y);
  drawBackground(ctx, level.theme, cam, t);

  level.platforms.forEach((base, index) => {
    if (isGone(world, index)) return;
    const r = platformAt(base, t);
    const shake = world.crumbling.has(index) ? Math.sin(t * 60) * 3 : 0;
    drawPlatform(ctx, level.theme, { ...r, x: r.x + shake });
  });

  for (const thorn of level.thorns) {
    for (let x = thorn.x; x < thorn.x + thorn.w; x += 14) {
      polygon(ctx, "#4a2d22", [[x, 456], [x + 7, 430], [x + 14, 456]]);
    }
  }

  for (const sign of level.signs) {
    box(ctx, "#6b4a26", sign.x - 4, sign.y - 52, 8, 52, 2);
    box(ctx, "#96682f", sign.x - 62, sign.y - 96, 124, 46, 9);
    ctx.fillStyle = "#fff3d6";
    ctx.font = "800 17px Archivo, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(sign.text, sign.x, sign.y - 72);
  }

  drawGoal(ctx, level.flagX + 26, last, t);

  level.runes.forEach((rune, index) => {
    if (world.collected.has(index)) return;
    const y = rune.y + Math.sin(t * 2.4 + index) * 7;
    circle(ctx, "rgba(56,200,255,.28)", rune.x, y, 30);
    polygon(ctx, "#19b8f5", [[rune.x, y - 21], [rune.x + 14, y], [rune.x, y + 21], [rune.x - 14, y]]);
    polygon(ctx, "#e8fbff", [[rune.x, y - 11], [rune.x + 7, y], [rune.x, y + 11], [rune.x - 7, y]]);
  });

  if (hero) {
    const running = p.grounded ? Math.min(1, Math.abs(p.vx) / RUN_SPEED) : 0;
    const bob = -Math.abs(Math.sin(p.runPhase)) * 6 * running;
    const height = 138;
    const width = height * (hero.width / hero.height);
    ctx.save();
    ctx.translate(p.x + PLAYER_W / 2, p.y + PLAYER_H + bob);
    ctx.scale(p.facing, 1);
    ctx.rotate(p.grounded ? 0.07 * running : Math.max(-0.14, Math.min(0.2, p.vy / 4200)));
    ctx.drawImage(hero, -width / 2, -height, width, height);
    ctx.restore();
  }
  ctx.restore();
}
