/** Canvas drawing for one frame of the world. */
import forestUrl from "../assets/photos/forest.webp";
import lakeUrl from "../assets/photos/lake.webp";
import { drawCar, drawFit } from "./car";
import { drawFany, nameTag } from "./people";
import { drawAlien, drawHeart, drawNahual, drawUfo } from "./characters";
import { drawAlarm, drawCarried, drawMission, drawMissionProp, drawMissionVeil, drawNativity, shadowSpot } from "./missions-art";
import { drawBat, drawDog, drawPickup, drawWeb } from "./friends";
import { RUN_SPEED, isGone, isOn, platformAt, type World } from "./physics";
import { drawCivic } from "./sprites";
import { drawFriend, type Character, type Friend } from "./cast";
import { drawAvalanche, drawCanal, drawExtraHazard, drawExtraProp, drawExtras, drawGhost, drawPicnic, drawSled, drawTulip, drawVeil } from "./extras-art";
import type { DogName, Hazard, Platform, Theme } from "./types";

export const PACK: DogName[] = ["Yuuki", "Jupy", "Jaleita", "Lobito"];

export interface Camera {
  x: number;
  y: number;
  viewW: number;
  viewH: number;
}

type Ctx = CanvasRenderingContext2D;

const photos: Record<"lake" | "forest", HTMLImageElement> = { lake: new Image(), forest: new Image() };
photos.lake.src = lakeUrl;
photos.forest.src = forestUrl;
export const photosReady = Promise.all([photos.lake.decode(), photos.forest.decode()]).catch(() => undefined);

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

/** One piece of the middle-distance scenery, standing on `base`. */
function drawProp(ctx: Ctx, theme: Theme, x: number, base: number, h: number, color: string, i: number, t: number): void {
  if (theme.decoration === "pine") {
    for (let n = 0; n < 3; n++) {
      const y = base - h * (0.12 + n * 0.27);
      const w = h * 0.34 * (1 - n * 0.24);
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
  } else if (theme.decoration === "stage") {
    // Sweeping spotlight above a speaker stack.
    const sway = Math.sin(t * 1.3 + i) * 90;
    const hue = (i * 70 + 280) % 360;
    polygon(ctx, `hsla(${hue},100%,65%,.13)`, [[x, base - 560], [x + sway - 60, base], [x + sway + 60, base]]);
    for (let n = 0; n < 2; n++) {
      box(ctx, color, x - 36, base - 80 * (n + 1), 72, 76, 8);
      circle(ctx, "#0d0418", x, base - 80 * n - 42, 24);
      circle(ctx, `hsl(${hue},90%,60%)`, x, base - 80 * n - 42, 6 + Math.abs(Math.sin(t * 8 + i)) * 4);
    }
  } else if (theme.decoration === "canyon") {
    // Layered mesa with a flat top.
    const w = h * 0.9;
    polygon(ctx, color, [[x - w / 2, base], [x - w * 0.34, base - h * 0.8], [x + w * 0.3, base - h * 0.8], [x + w / 2, base]]);
    ctx.fillStyle = "rgba(255,220,180,.18)";
    for (let n = 1; n < 4; n++) ctx.fillRect(x - w * 0.34, base - h * 0.8 + n * h * 0.15, w * 0.66, 5);
  } else if (theme.decoration === "city") {
    // Skyscraper with blinking windows.
    const w = h * 0.34;
    box(ctx, color, x - w / 2, base - h * 1.3, w, h * 1.3, 4);
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 3; col++) {
        if (seeded(i * 97 + row * 7 + col) < 0.55) continue;
        ctx.fillStyle = Math.sin(t * 2 + row + col * 3 + i) > 0.9 ? "#ff4fd8" : "rgba(0,229,255,.55)";
        ctx.fillRect(x - w / 2 + 8 + col * (w / 3.3), base - h * 1.22 + row * h * 0.12, w / 7, h * 0.045);
      }
    }
  } else if (theme.decoration === "matrix") {
    // Falling code.
    ctx.font = "700 16px monospace";
    ctx.textAlign = "center";
    for (let n = 0; n < 16; n++) {
      const y = ((t * (90 + seeded(i) * 90) + n * 26 + seeded(i * 3) * 400) % 620) - 40;
      ctx.fillStyle = `rgba(57,255,106,${0.08 + (n / 16) * 0.5})`;
      ctx.fillText(seeded(i * 31 + n + Math.floor(t * 3)) > 0.5 ? "1" : "0", x, y);
    }
  } else if (theme.decoration === "circus") {
    // Striped tent with a pennant.
    const w = h * 0.55;
    const top = base - h * 0.95;
    for (let n = 0; n < 6; n++) {
      const a = x - w + (n * w) / 3;
      polygon(ctx, n % 2 ? "#fff6e6" : color, [[x, top], [a, base - h * 0.5], [a + w / 3, base - h * 0.5]]);
      ctx.fillStyle = n % 2 ? "#fff6e6" : color;
      ctx.fillRect(a, base - h * 0.5, w / 3 + 1, h * 0.5);
    }
    ctx.fillStyle = "#ffd166";
    ctx.fillRect(x - 2, top - 26, 4, 28);
    polygon(ctx, "#ffd166", [[x + 2, top - 26], [x + 24, top - 19], [x + 2, top - 12]]);
  } else if (theme.decoration === "gym") {
    // Rack with a loaded bar.
    box(ctx, color, x - 50, base - h * 0.75, 10, h * 0.75, 3);
    box(ctx, color, x + 40, base - h * 0.75, 10, h * 0.75, 3);
    box(ctx, color, x - 80, base - h * 0.62, 160, 7, 3);
    for (const side of [-78, -66, 58, 70]) box(ctx, color, x + side, base - h * 0.62 - 26, 9, 58, 4);
  } else {
    // Kept soft so it never competes with platforms and runes.
    ctx.globalAlpha = 0.6;
    if (theme.decoration === "park" || theme.decoration === "barrio") drawMissionProp(ctx, theme.decoration, x, base, h, color, i);
    else drawExtraProp(ctx, theme, x, base, h, color, i, t);
  }
}

function drawPhoto(ctx: Ctx, image: HTMLImageElement, cam: Camera, dim: boolean): void {
  if (!image.complete || !image.naturalWidth) return;
  const h = 600;
  const w = (image.naturalWidth / image.naturalHeight) * h;
  const offset = cam.x * 0.22;
  for (let i = Math.floor(offset / w); i * w - offset < cam.viewW + 4; i++) {
    const x = cam.x + i * w - offset;
    ctx.save();
    // Mirror every other copy so the seams do not show.
    ctx.translate(i % 2 ? x + w : x, 480 - h);
    ctx.scale(i % 2 ? -1 : 1, 1);
    ctx.drawImage(image, 0, 0, w + 1, h);
    ctx.restore();
  }
  if (dim) {
    ctx.fillStyle = "rgba(8,14,40,.58)";
    ctx.fillRect(cam.x - 60, cam.y - 80, cam.viewW + 120, cam.viewH + 160);
  }
}

function drawBackground(ctx: Ctx, theme: Theme, cam: Camera, t: number): void {
  const sky = ctx.createLinearGradient(0, -cam.viewH * 0.4, 0, 540);
  theme.sky.forEach((color, i) => sky.addColorStop(i / 2, color));
  ctx.fillStyle = sky;
  ctx.fillRect(cam.x - 60, cam.y - 80, cam.viewW + 120, cam.viewH + 160);

  if (theme.photo) {
    drawPhoto(ctx, photos[theme.photo], cam, theme.photo === "forest");
  } else {
    const dark = theme.weather === "stars";
    if (theme.decoration === "space") {
      circle(ctx, "#2b6fd6", cam.x + cam.viewW * 0.78, cam.y + cam.viewH * 0.22, 62);
      circle(ctx, "#4fbf7a", cam.x + cam.viewW * 0.78 - 18, cam.y + cam.viewH * 0.2, 22);
      circle(ctx, "#4fbf7a", cam.x + cam.viewW * 0.78 + 24, cam.y + cam.viewH * 0.27, 14);
    } else if (!["gym", "reef", "cinema", "chip", "chalk"].includes(theme.decoration)) {
      circle(ctx, dark ? "#e8ecff" : "#fff6cf", cam.x + cam.viewW * 0.8, cam.y + cam.viewH * 0.16, 32);
    }

    const ridge: [number, number][] = [[cam.x - 60, 640]];
    for (let x = -60; x <= cam.viewW + 150; x += 90) {
      const world = x + cam.x * 0.4;
      ridge.push([cam.x + x, 340 - Math.sin(world * 0.004) * 50]);
    }
    ridge.push([cam.x + cam.viewW + 150, 640]);
    polygon(ctx, theme.ridge, ridge);

    const spread = theme.decoration === "stage" || theme.decoration === "gym" ? 2.4 : 1;
    [{ par: 0.35, base: 540, size: 150, gap: 100 }, { par: 0.6, base: 620, size: 210, gap: 150 }].forEach((layer, li) => {
      const gap = layer.gap * spread;
      const start = Math.floor((cam.x * layer.par - 200) / gap);
      for (let i = start; i < start + Math.ceil((cam.viewW + 400) / gap) + 1; i++) {
        const x = i * gap + seeded(i * 13 + li) * 44 + cam.x * (1 - layer.par);
        const base = spread > 1 ? layer.base - 80 : layer.base;
        // Stage scenery stays faint so it is not mistaken for an obstacle.
        ctx.globalAlpha = theme.decoration === "stage" ? 0.4 : theme.soft ? 0.35 : 1;
        drawProp(ctx, theme, x, base, layer.size + seeded(i * 29 + li) * 100, theme.trees[li], i + li, t);
        ctx.globalAlpha = 1;
      }
    });
  }

  if (theme.weather === "none") return;
  const count = theme.weather === "stars" ? 70 : 90;
  ctx.strokeStyle = "rgba(200,225,255,.55)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < count; i++) {
    const speed = { rain: 620, snow: 55, stars: 0, embers: -45 }[theme.weather];
    const x = cam.x + seeded(i) * cam.viewW;
    const y = cam.y + ((((seeded(i + 500) * cam.viewH + t * speed) % cam.viewH) + cam.viewH) % cam.viewH);
    if (theme.weather === "rain") {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 5, y + 16);
      ctx.stroke();
    } else if (theme.weather === "embers") {
      circle(ctx, `hsla(${30 + seeded(i) * 30},100%,70%,.7)`, x + Math.sin(t + i) * 10, y, 2);
    } else {
      circle(ctx, "rgba(255,255,255,.8)", x, y, theme.weather === "snow" ? 2.6 : 1.4);
    }
  }
}

function drawPlatform(ctx: Ctx, theme: Theme, r: Platform, t: number): void {
  if (r.ceiling) {
    ctx.fillStyle = theme.soil;
    ctx.fillRect(r.x, r.y - 1800, r.w, 1800 + r.h);
    box(ctx, theme.grass, r.x - 3, r.y + r.h - 14, r.w + 6, 22, 10);
  } else if (r.type === "ground") {
    ctx.fillStyle = theme.soil;
    ctx.fillRect(r.x, r.y, r.w, 1800);
    box(ctx, theme.grass, r.x - 3, r.y - 8, r.w + 6, 22, 10);
  } else if (r.type === "stone" || r.type === "boulder") {
    box(ctx, "#7d7060", r.x, r.y, r.w, r.h, r.type === "boulder" ? 40 : 14);
    box(ctx, theme.grass, r.x + 8, r.y - 6, r.w - 16, 12, 6);
  } else if (r.type === "spring") {
    const lift = Math.abs(Math.sin(t * 5)) * 3;
    box(ctx, "#2a2d36", r.x, r.y + 8, r.w, r.h - 8, 4);
    box(ctx, "#ff4f5e", r.x + 4, r.y - lift, r.w - 8, 10, 5);
    polygon(ctx, "#ffe66d", [[r.x + r.w / 2 - 10, r.y - 12 - lift], [r.x + r.w / 2, r.y - 26 - lift], [r.x + r.w / 2 + 10, r.y - 12 - lift]]);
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

function drawHazard(ctx: Ctx, h: Hazard, t: number): void {
  if (h.kind === "alarm") return drawAlarm(ctx, h, t);
  if (drawExtraHazard(ctx, h, t)) return;
  const { x, y, r } = h;
  if (h.kind === "weight") {
    box(ctx, "#8b909c", x - r - 8, y - 4, r * 2 + 16, 8, 3);
    circle(ctx, "#15171c", x, y, r);
    circle(ctx, "#c8f135", x, y, r * 0.55);
    circle(ctx, "#15171c", x, y, r * 0.3);
  } else if (h.kind === "speaker") {
    circle(ctx, `rgba(255,79,216,${0.25 + 0.2 * Math.sin(t * 8)})`, x, y, r + 10);
    circle(ctx, "#12061f", x, y, r);
    circle(ctx, "#ff4fd8", x, y, r * 0.35);
  } else if (h.kind === "balloon") {
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y + r);
    ctx.lineTo(x + Math.sin(t * 3) * 8, y + r + 34);
    ctx.stroke();
    circle(ctx, "#e8485a", x, y, r);
    circle(ctx, "rgba(255,255,255,.55)", x - r * 0.35, y - r * 0.35, r * 0.2);
  } else if (h.kind === "drone") {
    box(ctx, "#2a3350", x - r, y - 9, r * 2, 18, 9);
    for (const side of [-1, 1]) box(ctx, "#9fe8ff", x + side * r - 14, y - 17 + Math.sin(t * 40) * 1.5, 28, 3, 2);
    circle(ctx, "rgba(255,60,80,.35)", x, y, 11 + Math.sin(t * 9) * 3);
    circle(ctx, "#ff3c50", x, y, 5);
  } else if (h.kind === "clown") {
    // A plain, smiling circus clown head bouncing on a ball.
    for (const side of [-1, 1]) circle(ctx, "#ff8a2a", x + side * r * 0.85, y - 4, r * 0.42);
    circle(ctx, "#ffe9dc", x, y, r * 0.86);
    polygon(ctx, "#2f8fd8", [[x - r * 0.5, y - r * 0.7], [x, y - r * 1.6], [x + r * 0.5, y - r * 0.7]]);
    for (const side of [-1, 1]) circle(ctx, "#24303f", x + side * r * 0.3, y - r * 0.18, 3);
    circle(ctx, "#e8485a", x, y + r * 0.08, r * 0.18);
    ctx.strokeStyle = "#e8485a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y + r * 0.16, r * 0.42, 0.25, Math.PI - 0.25);
    ctx.stroke();
  } else {
    if (h.kind === "meteor") {
      circle(ctx, "rgba(255,120,40,.35)", x, y, r + 9 + Math.sin(t * 20) * 3);
      circle(ctx, "#ff7b2e", x, y, r);
    }
    const color = h.kind === "meteor" ? "#5a3426" : "#6f6a66";
    polygon(ctx, color, Array.from({ length: 9 }, (_, i): [number, number] => {
      const a = (i / 9) * Math.PI * 2 + (h.kind === "meteor" ? t * 2 : 0);
      const d = r * (0.8 + seeded(i + r) * 0.25);
      return [x + Math.cos(a) * d, y + Math.sin(a) * d];
    }));
    circle(ctx, "rgba(0,0,0,.25)", x + r * 0.2, y - r * 0.2, r * 0.25);
  }
}

function drawGoal(ctx: Ctx, x: number, last: boolean, t: number): void {
  box(ctx, "#7d7060", x - 34, 446, 68, 16, 6);
  if (last) {
    // The final summit is crowned with a cross.
    circle(ctx, `rgba(255,220,130,${0.2 + 0.08 * Math.sin(t * 3)})`, x, 310, 90);
    box(ctx, "#ffd166", x - 7, 252, 14, 196, 4);
    box(ctx, "#ffd166", x - 40, 292, 80, 14, 4);
    return;
  }
  box(ctx, "#e8e2d4", x - 3, 254, 6, 196, 3);
  const wave = Math.sin(t * 6) * 7;
  polygon(ctx, "#12a5e8", [[x + 3, 256], [x + 82, 274 + wave], [x + 3, 298]]);
}

function drawStorm(ctx: Ctx, chaseX: number, cam: Camera, t: number): void {
  if (chaseX < cam.x - 60) return;
  const wall = ctx.createLinearGradient(chaseX - 200, 0, chaseX + 40, 0);
  wall.addColorStop(0, "rgba(10,0,8,.96)");
  wall.addColorStop(1, "rgba(60,0,30,0)");
  ctx.fillStyle = wall;
  ctx.fillRect(cam.x - 60, cam.y - 80, chaseX + 100 - cam.x, cam.viewH + 160);
  for (let i = 0; i < 14; i++) {
    const y = cam.y + i * (cam.viewH / 13);
    circle(ctx, "rgba(35,4,22,.85)", chaseX - 40 + Math.sin(t * 3 + i * 2) * 22, y, 46);
  }
  if (Math.sin(t * 7) > 0.8) {
    ctx.strokeStyle = "#ffe9a8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    let x = chaseX - 30;
    ctx.moveTo(x, cam.y);
    for (let y = cam.y; y < 460; y += 55) ctx.lineTo((x += (seeded(y + Math.floor(t * 8)) - 0.5) * 50), y);
    ctx.stroke();
  }
}

let silhouette: CanvasRenderingContext2D | null = null;

/** A friend painted black with a purple glow. Canvas filters are missing in some Safari versions, so it is tinted by hand. */
function drawShadow(ctx: Ctx, who: Friend, x: number, feet: number, facing: 1 | -1, t: number): void {
  if (!silhouette) {
    const canvas = document.createElement("canvas");
    canvas.width = 440;
    canvas.height = 440;
    silhouette = canvas.getContext("2d")!;
  }
  const s = silhouette;
  s.setTransform(1, 0, 0, 1, 0, 0);
  s.globalCompositeOperation = "source-over";
  s.clearRect(0, 0, 440, 440);
  s.setTransform(2.6, 0, 0, 2.6, 220, 420);
  drawFriend(s, who, 0, 0, t * 14, facing, t);
  s.setTransform(1, 0, 0, 1, 0, 0);
  s.globalCompositeOperation = "source-in";
  s.fillStyle = "#0a0412";
  s.fillRect(0, 0, 440, 440);
  circle(ctx, `rgba(176,70,255,${0.28 + 0.08 * Math.sin(t * 8)})`, x, feet - 38, 62);
  ctx.drawImage(s.canvas, x - 110, feet - 210, 220, 220);
}

/** Recent hero positions, so the companion can follow them. */
const trail: { x: number; feet: number; t: number; facing: 1 | -1 }[] = [];

export function drawWorld(ctx: Ctx, world: World, cam: Camera, hero: HTMLCanvasElement | null, last: boolean, as: Character = "luis"): void {
  const { level, player: p, time: t } = world;
  ctx.save();
  ctx.translate(-cam.x, -cam.y);
  drawBackground(ctx, level.theme, cam, t);
  // Night levels get bats in the sky and a web in the corner.
  if (level.theme.weather === "stars" && level.theme.decoration !== "space" && level.goal !== "nativity") {
    for (let i = 0; i < 6; i++) {
      const x = cam.x + ((seeded(i + 40) * cam.viewW + t * (30 + i * 9)) % (cam.viewW + 80)) - 40;
      drawBat(ctx, x, cam.y + 110 + seeded(i + 90) * 130 + Math.sin(t * 2 + i) * 14, 0.6 + seeded(i) * 0.6, t * 10 + i, "#05030d");
    }
    drawWeb(ctx, cam.x, cam.y);
  }

  if (level.calm) drawCanal(ctx, cam, t);
  level.platforms.forEach((base, index) => {
    if (isGone(world, index)) {
      if (base.beat) drawGhost(ctx, base.x, base.y, base.w, base.h);
      return;
    }
    const r = platformAt(base, t);
    // Tremble when about to fall or to switch off.
    const leaving = base.beat && !isOn(base.beat, t + 0.4);
    const shake = world.crumbling.has(index) || leaving ? Math.sin(t * 60) * 3 : 0;
    drawPlatform(ctx, level.theme, { ...r, x: r.x + shake }, t);
  });
  drawExtras(ctx, world, t);
  drawMission(ctx, world, t);

  for (const thorn of level.thorns) {
    if (level.sled) {
      // A stump under the snow.
      box(ctx, "#6b4a30", thorn.x + 2, 430, thorn.w - 4, 28, 5);
      box(ctx, "#fff", thorn.x - 2, 424, thorn.w + 4, 12, 6);
    } else if (level.drive) {
      // Traffic cones when driving.
      for (let x = thorn.x; x < thorn.x + thorn.w; x += 26) {
        polygon(ctx, "#ff6a1f", [[x + 3, 454], [x + 12, 424], [x + 16, 424], [x + 25, 454]]);
        box(ctx, "#fff", x + 8, 436, 12, 6, 2);
        box(ctx, "#2a2d36", x, 452, 28, 6, 2);
      }
    } else {
      for (let x = thorn.x; x < thorn.x + thorn.w; x += 14) {
        polygon(ctx, "#4a2d22", [[x, 456], [x + 7, 430], [x + 14, 456]]);
      }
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

  const goalX = level.flagX + 26;
  if (level.welcome) {
    ctx.save();
    ctx.translate(135, 456);
    drawCivic(ctx, 250);
    ctx.restore();
  }
  const drawLuis = (x: number, feet: number, facing: 1 | -1) => {
    if (!hero) return;
    const height = 138;
    const width = height * (hero.width / hero.height);
    ctx.save();
    ctx.translate(x, feet);
    ctx.scale(facing, 1);
    ctx.drawImage(hero, -width / 2, -height, width, height);
    ctx.restore();
  };
  // Whoever is being played is replaced by Luis wherever they would appear.
  const friend = (who: Friend, x: number, feet: number, stride: number, facing: 1 | -1) => {
    if (who === as) drawLuis(x, feet, facing);
    else drawFriend(ctx, who, x, feet, stride, facing, world.time);
    if (who === "fany" || who === "adela") {
      nameTag(ctx, who === as ? "Luis" : who === "fany" ? "Fany" : "Adela", x, feet - 138 - (who === as ? 8 : 0));
    }
  };
  if (level.goal === "picnic") drawPicnic(ctx, goalX + 60, t);
  else if (level.goal === "nativity") drawNativity(ctx, goalX + 70, t);
  else if (level.goal) {
    if (level.goal === "adela") {
      friend("adela", goalX, 456, 0, -1);
    } else if (level.goal === "fit") {
      ctx.save();
      ctx.translate(goalX + 90, 456);
      drawFit(ctx, t);
      ctx.restore();
    }
    if (level.goal !== "adela") {
      if (as === "fany") drawLuis(goalX, 456, -1);
      else drawFany(ctx, goalX, 456, 0, -1, t);
      nameTag(ctx, as === "fany" ? "Luis" : "Fany", goalX, as === "fany" ? 308 : 318);
    }
    for (let i = 0; i < 3; i++) {
      const rise = (t * 0.6 + i / 3) % 1;
      drawHeart(ctx, goalX - 12 + Math.sin(i * 2 + t * 2) * 16, 335 - rise * 70, 18 * (1 - rise * 0.6));
    }
  } else {
    drawGoal(ctx, goalX, last, t);
    if (level.welcome) {
      friend("fany", goalX + 55, 456, 0, -1);
      friend("adela", goalX + 112, 456, 0, -1);
    }
  }

  if (level.aliens) {
    for (let i = 0; i < 4; i++) {
      drawUfo(ctx, 600 + i * 1150 + Math.sin(t * 0.7 + i) * 90, 80 + Math.sin(t * 1.3 + i * 2) * 25, t);
    }
  }

  level.runes.forEach((rune, index) => {
    if (world.collected.has(index)) return;
    const y = rune.y + Math.sin(t * 2.4 + index) * 7;
    if (level.aliens) {
      drawAlien(ctx, rune.x, y, t);
      return;
    }
    if (level.calm) {
      drawTulip(ctx, rune.x, y);
      return;
    }
    circle(ctx, "rgba(56,200,255,.28)", rune.x, y, 30);
    polygon(ctx, "#19b8f5", [[rune.x, y - 21], [rune.x + 14, y], [rune.x, y + 21], [rune.x - 14, y]]);
    polygon(ctx, "#e8fbff", [[rune.x, y - 11], [rune.x + 7, y], [rune.x, y + 11], [rune.x - 7, y]]);
  });

  for (const h of level.hazards ?? []) drawHazard(ctx, platformAt(h, t), t);

  world.pickups.forEach((item, index) => {
    if (!world.taken.has(index)) drawPickup(ctx, item.kind, item.x, item.y, t);
  });
  if (level.dog && !world.dogFound) {
    if (level.dog.name === as) drawLuis(level.dog.x, 456, -1);
    else drawDog(ctx, level.dog.name, level.dog.x, 456, 0, -1, true);
    ctx.fillStyle = "#fff";
    ctx.font = "800 15px Archivo, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`¡${level.dog.name === as ? "Luis" : level.dog.name}!`, level.dog.x, 366 + Math.sin(t * 4) * 3);
  }

  const feet = p.y + p.h;
  const dogs = level.pack ? PACK : level.buddy ? [level.buddy] : level.dog && world.dogFound ? [level.dog.name] : [];
  const followers: ("Fany" | "Adela" | DogName)[] = [
    ...(level.companion ? (["Fany"] as const) : []),
    ...(level.sister ? (["Adela"] as const) : []),
    ...dogs,
  ];
  if (followers.length) {
    // Each friend follows the path the hero took a little while ago.
    for (let i = followers.length - 1; i >= 0; i--) {
      const delay = 0.22 + i * 0.14;
      const step = [...trail].reverse().find((q) => q.t <= t - delay) ?? { x: p.x, feet, t, facing: p.facing };
      const x = step.x + p.w / 2 - step.facing * (44 + i * 40);
      const who = followers[i];
      if (who === "Fany") friend("fany", x, step.feet, step.x / 17, step.facing);
      else if (who === "Adela") friend("adela", x, step.feet, step.x / 17 + 2, step.facing);
      else friend(who, x, step.feet, step.x / 14 + i, step.facing);
    }
    if (trail.length && trail[trail.length - 1].t > t) trail.length = 0;
    trail.push({ x: p.x, feet, t, facing: p.facing });
    if (trail.length > 240) trail.shift();
  }
  if (world.strong > 0 || world.shield) {
    const color = world.strong > 0 ? "200,241,53" : "255,209,102";
    circle(ctx, `rgba(${color},${0.2 + 0.08 * Math.sin(t * 8)})`, p.x + p.w / 2, p.y + p.h / 2 - (level.drive ? 8 : 14), level.drive ? 92 : 72);
  }
  const shadow = shadowSpot(world);
  if (shadow) {
    drawShadow(ctx, as === "luis" ? "Jaleita" : as, shadow.x, shadow.feet, shadow.facing, t);
  }
  ctx.save();
  // Blink during the grace period.
  ctx.globalAlpha = world.grace > 0 && Math.sin(t * 30) > 0 ? 0.35 : 1;
  if (world.cannon >= 0) ctx.globalAlpha = 0;
  if (world.flip < 0) {
    // Upside down: feet on the ceiling.
    ctx.translate(0, p.y * 2 + p.h);
    ctx.scale(1, -1);
  }
  if (level.drive) {
    ctx.translate(p.x + p.w / 2, feet);
    ctx.rotate(p.grounded ? 0 : Math.max(-0.2, Math.min(0.22, p.vy / 3200)));
    if (level.flying) {
      for (const x of [-68, 68]) {
        polygon(ctx, "#59d8ff", [[x - 10, -4], [x, 24 + Math.sin(t * 30 + x) * 8], [x + 10, -4]]);
        polygon(ctx, "#fff", [[x - 4, -4], [x, 10], [x + 4, -4]]);
      }
    }
    if (level.sled) drawSled(ctx, hero, as, t);
    else drawCar(ctx, hero, level.theme.photo === "forest", level.passenger && as !== "fany", as === "luis" ? undefined : as);
  } else if (as !== "luis") {
    const running = p.grounded ? Math.min(1, Math.abs(p.vx) / RUN_SPEED) : 0;
    const size = (as === "fany" || as === "adela" ? 1.05 : 1.3) * world.size;
    ctx.translate(p.x + p.w / 2, feet - Math.abs(Math.sin(p.runPhase)) * 5 * running);
    ctx.scale(size, size);
    drawFriend(ctx, as, 0, 0, running > 0.05 || !p.grounded ? p.runPhase || 1 : 0, p.facing, t);
    if (world.flip > 0 && !level.star && (as === "fany" || as === "adela")) nameTag(ctx, as === "fany" ? "Fany" : "Adela", 0, -138);
  } else if (hero) {
    const running = p.grounded ? Math.min(1, Math.abs(p.vx) / RUN_SPEED) : 0;
    const bob = -Math.abs(Math.sin(p.runPhase)) * 6 * running;
    const height = 138 * world.size;
    const width = height * (hero.width / hero.height);
    ctx.translate(p.x + p.w / 2, feet + bob);
    ctx.scale(p.facing, 1);
    ctx.rotate(p.grounded ? 0.07 * running : level.swim ? 0.35 : Math.max(-0.14, Math.min(0.2, p.vy / 4200)));
    ctx.drawImage(hero, -width / 2, -height, width, height);
  }
  ctx.restore();

  if (level.rival) {
    const y = 140 + Math.sin(t * 2.2) * 60;
    const shown = Math.min(cam.x + cam.viewW - 70, Math.max(cam.x + 70, world.rivalX));
    drawUfo(ctx, shown, y, t);
    ctx.fillStyle = "#7df2a0";
    ctx.font = "800 15px Archivo, sans-serif";
    ctx.textAlign = "center";
    const gap = Math.round((world.rivalX - p.x) / 10);
    ctx.fillText(gap > 0 ? `Va ${gap} m adelante` : `Le ganas por ${-gap} m`, shown, y - 36);
  }
  if (level.chaser === "nahual") {
    ctx.save();
    ctx.translate(world.chaseX + 24, 456);
    ctx.scale(level.boss ?? 1, level.boss ?? 1);
    drawNahual(ctx, 0, 0, t);
    ctx.restore();
  }
  else if (level.chaser === "avalanche") drawAvalanche(ctx, world.chaseX, cam, t);
  else if (level.chase) drawStorm(ctx, world.chaseX, cam, t);
  drawCarried(ctx, world, t);
  drawVeil(ctx, world, cam, t);
  drawMissionVeil(ctx, world, cam, t);
  ctx.restore();
}
