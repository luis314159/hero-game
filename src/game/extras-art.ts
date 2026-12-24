/** Drawings that only the extra levels need. */
import { drawFriend, type Character } from "./cast";
import { drawHeart } from "./characters";
import { drawDog } from "./friends";
import { BOSS, ENEMY, bossX, enemyX, isOn, type World } from "./physics";
import type { Camera } from "./render";
import type { DogName, Hazard, Theme } from "./types";

type Ctx = CanvasRenderingContext2D;

export function box(ctx: Ctx, color: string, x: number, y: number, w: number, h: number, radius = 0): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fill();
}

export function circle(ctx: Ctx, color: string, x: number, y: number, r: number): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function shape(ctx: Ctx, color: string, points: [number, number][]): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fill();
}

export function label(ctx: Ctx, text: string, x: number, y: number, size: number, color: string, font = "Archivo, sans-serif"): void {
  ctx.fillStyle = color;
  ctx.font = `800 ${size}px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}

/** Middle-distance scenery, standing on `base`. */
export function drawExtraProp(ctx: Ctx, theme: Theme, x: number, base: number, h: number, color: string, i: number, t: number): void {
  if (theme.decoration === "dream") {
    // Trees growing both ways.
    for (const dir of [1, -1]) {
      const foot = dir > 0 ? base : base - 560;
      box(ctx, color, x - 5, dir > 0 ? foot - h * 0.6 : foot, 10, h * 0.6);
      circle(ctx, color, x, foot - dir * h * 0.7, h * 0.24);
      circle(ctx, "rgba(255,255,255,.12)", x - 10, foot - dir * h * 0.76, h * 0.09);
    }
  } else if (theme.decoration === "reef") {
    ctx.strokeStyle = color;
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    for (const side of [-18, 0, 20]) {
      ctx.beginPath();
      ctx.moveTo(x + side, base);
      ctx.quadraticCurveTo(x + side + Math.sin(t + i + side) * 26, base - h * 0.4, x + side + Math.sin(t * 1.2 + i) * 18, base - h * 0.8);
      ctx.stroke();
    }
  } else if (theme.decoration === "cinema") {
    // Seats, and a flickering screen now and then.
    if (base < 600 && i % 8 === 0) {
      box(ctx, "#111", x - 130, base - 420, 260, 160, 6);
      box(ctx, `rgba(255,255,255,${0.55 + 0.1 * Math.sin(t * 17)})`, x - 120, base - 410, 240, 140, 4);
      label(ctx, "EL ATAQUE DEL", x, base - 360, 19, "#222");
      label(ctx, "TAMAL GIGANTE", x, base - 334, 24, "#222");
      label(ctx, "★☆☆☆☆", x, base - 302, 18, "#444");
    }
    box(ctx, color, x - 32, base - h * 0.55, 64, h * 0.55, 16);
    box(ctx, "rgba(0,0,0,.25)", x - 24, base - h * 0.48, 48, h * 0.2, 10);
  } else if (theme.decoration === "chip") {
    box(ctx, color, x - 46, base - h * 0.8, 92, h * 0.8, 6);
    box(ctx, "#04140c", x - 34, base - h * 0.74, 68, 50, 4);
    label(ctx, ["CUDA", "TENSOR", "VRAM", "RTX"][Math.abs(i) % 4], x, base - h * 0.74 + 26, 15, "#76e05a", "monospace");
    for (let n = 0; n < 5; n++) box(ctx, "#ffd166", x - 40 + n * 18, base - h * 0.8 - 10, 8, 10);
    circle(ctx, `rgba(118,224,90,${0.3 + 0.3 * Math.sin(t * 5 + i)})`, x + 30, base - h * 0.3, 7);
  } else if (theme.decoration === "chalk") {
    ctx.globalAlpha *= 0.3;
    label(ctx, ["∑ 1/n²", "E = mc²", "lím x→0", "∫ eˣ dx", "a²+b²=c²", "∇·E", "π ≈ 3.1416"][Math.abs(i) % 7], x, base - 150 - h * 0.9, 26, color, "Georgia, serif");
    ctx.globalAlpha /= 0.3;
  } else if (theme.decoration === "kites") {
    // A mesa below and a kite above it.
    const w = h * 0.9;
    shape(ctx, color, [[x - w / 2, base], [x - w * 0.34, base - h * 0.7], [x + w * 0.3, base - h * 0.7], [x + w / 2, base]]);
    if (i % 3) return;
    const kx = x + Math.sin(t * 0.8 + i) * 30;
    const ky = base - 380 - (Math.abs(i) % 3) * 50 + Math.cos(t + i) * 14;
    const hue = (i * 67) % 360;
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(kx, ky + 30);
    ctx.quadraticCurveTo(x + 30, base - 260, x, base - h * 0.7);
    ctx.stroke();
    shape(ctx, `hsl(${hue},85%,60%)`, [[kx, ky - 34], [kx + 24, ky], [kx, ky + 34], [kx - 24, ky]]);
    shape(ctx, `hsl(${hue + 50},90%,70%)`, [[kx, ky - 34], [kx + 24, ky], [kx, ky]]);
  } else if (theme.decoration === "gears") {
    ctx.save();
    ctx.translate(x, base - h * 0.75);
    ctx.rotate((i % 2 ? 1 : -1) * t * 0.5 + i);
    for (let n = 0; n < 8; n++) {
      ctx.rotate(Math.PI / 4);
      box(ctx, color, -9, -h * 0.34, 18, h * 0.14, 3);
    }
    circle(ctx, color, 0, 0, h * 0.25);
    circle(ctx, "rgba(0,0,0,.45)", 0, 0, h * 0.09);
    ctx.restore();
  } else if (theme.decoration === "willow") {
    box(ctx, "#6a4a34", x - 7, base - h * 0.8, 14, h * 0.8, 4);
    for (let n = -4; n <= 4; n++) {
      const sway = Math.sin(t * 0.9 + i + n) * 6;
      ctx.strokeStyle = color;
      ctx.lineWidth = 9;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, base - h * 0.84);
      ctx.quadraticCurveTo(x + n * 17, base - h * 0.98, x + n * 19 + sway, base - h * (0.4 + Math.abs(n % 3) * 0.07));
      ctx.stroke();
    }
  }
}

/** Hazards of the extra levels. Returns false when it is not one of them. */
export function drawExtraHazard(ctx: Ctx, h: Hazard, t: number): boolean {
  const { x, y, r } = h;
  if (h.kind === "puffer") {
    for (let n = 0; n < 10; n++) {
      const a = (n / 10) * Math.PI * 2;
      shape(ctx, "#b5832a", [[x + Math.cos(a - 0.15) * r * 0.85, y + Math.sin(a - 0.15) * r * 0.85], [x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3], [x + Math.cos(a + 0.15) * r * 0.85, y + Math.sin(a + 0.15) * r * 0.85]]);
    }
    circle(ctx, "#ffcf5a", x, y, r * 0.95);
    circle(ctx, "#fff3cf", x - 2, y + r * 0.35, r * 0.55);
    for (const side of [-1, 1]) {
      circle(ctx, "#fff", x - 4 + side * r * 0.36, y - r * 0.25, r * 0.24);
      circle(ctx, "#1a1a1a", x - 6 + side * r * 0.36, y - r * 0.25, r * 0.12);
    }
    circle(ctx, "#c4643a", x - 4, y + r * 0.22, r * 0.14);
    return true;
  }
  if (h.kind === "jelly") {
    ctx.strokeStyle = "rgba(255,160,230,.8)";
    ctx.lineWidth = 3;
    for (let n = -2; n <= 2; n++) {
      ctx.beginPath();
      ctx.moveTo(x + n * r * 0.36, y);
      ctx.quadraticCurveTo(x + n * r * 0.36 + Math.sin(t * 4 + n) * 9, y + r, x + n * r * 0.36, y + r * 1.7);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(255,120,215,.85)";
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI, 0);
    ctx.fill();
    circle(ctx, "rgba(255,255,255,.6)", x - r * 0.3, y - r * 0.45, r * 0.16);
    return true;
  }
  if (h.kind === "bird") {
    const flap = Math.sin(t * 9) * 16;
    shape(ctx, "#2b2530", [[x - 4, y], [x - 38, y - flap - 8], [x - 16, y + 8]]);
    shape(ctx, "#2b2530", [[x + 4, y], [x + 38, y - flap - 8], [x + 16, y + 8]]);
    circle(ctx, "#2b2530", x, y + 2, 13);
    circle(ctx, "#e85a4a", x, y - 12, 8);
    shape(ctx, "#ffd166", [[x - 4, y - 10], [x + 4, y - 10], [x, y]]);
    return true;
  }
  return false;
}

/** Flower collected in the canal level. */
export function drawTulip(ctx: Ctx, x: number, y: number): void {
  circle(ctx, "rgba(255,150,190,.3)", x, y, 30);
  box(ctx, "#4f9a4a", x - 2, y, 4, 26, 2);
  shape(ctx, "#5fb05a", [[x, y + 22], [x + 15, y + 6], [x + 5, y + 24]]);
  shape(ctx, "#ff5f8f", [[x - 13, y - 14], [x - 5, y - 6], [x, y - 20], [x + 5, y - 6], [x + 13, y - 14], [x + 10, y + 5], [x, y + 10], [x - 10, y + 5]]);
  shape(ctx, "#ff8fb3", [[x - 5, y - 6], [x, y - 20], [x + 5, y - 6], [x, y + 8]]);
}

/** Shallow water running below the path. */
export function drawCanal(ctx: Ctx, cam: Camera, t: number): void {
  ctx.fillStyle = "#4aa3b8";
  ctx.fillRect(cam.x - 60, 476, cam.viewW + 120, cam.viewH + 400);
  ctx.strokeStyle = "rgba(255,240,215,.6)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (let i = 0; i < 40; i++) {
    const x = cam.x + ((((i * 97.3 + t * 40 - cam.x) % (cam.viewW + 80)) + cam.viewW + 80) % (cam.viewW + 80)) - 40;
    const y = 484 + (i % 5) * 15;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 12, y - 4 + Math.sin(t * 3 + i) * 2, x + 24, y);
    ctx.stroke();
  }
}

/** The picnic waiting at the end of the canal. */
export function drawPicnic(ctx: Ctx, x: number, t: number): void {
  for (let n = 0; n < 6; n++) box(ctx, n % 2 ? "#fff" : "#e8485a", x - 60 + n * 24, 448, 24, 10, 2);
  box(ctx, "#8a5a34", x + 30, 420, 40, 28, 5);
  box(ctx, "#a87444", x + 26, 414, 48, 9, 4);
  for (const side of [-34, -8]) {
    box(ctx, "#fff", x + side, 432, 16, 16, 3);
    box(ctx, "#5a3420", x + side + 2, 433, 12, 4, 2);
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + side + 8, 428);
    ctx.quadraticCurveTo(x + side + 8 + Math.sin(t * 3) * 6, 418, x + side + 8, 408);
    ctx.stroke();
  }
  drawHeart(ctx, x, 300, 58 + Math.sin(t * 3) * 8);
}

function drawRobot(ctx: Ctx, x: number, feet: number, t: number): void {
  const step = Math.sin(t * 12) * 4;
  box(ctx, "#4a4f63", x - 15 + step, feet - 9, 11, 9, 2);
  box(ctx, "#4a4f63", x + 4 - step, feet - 9, 11, 9, 2);
  box(ctx, "#8b93ad", x - 22, feet - 38, 44, 31, 7);
  box(ctx, "#1b1e2a", x - 16, feet - 33, 32, 14, 5);
  for (const side of [-7, 7]) circle(ctx, "#ff4f5e", x + side, feet - 26, 3.6);
  box(ctx, "#8b93ad", x - 1.5, feet - 48, 3, 11);
  circle(ctx, Math.sin(t * 8) > 0 ? "#ffd166" : "#7a5a20", x, feet - 49, 4);
}

function drawPopcorn(ctx: Ctx, x: number, feet: number, t: number): void {
  const hop = Math.abs(Math.sin(t * 8)) * 3;
  for (const [dx, dy] of [[-13, 0], [0, -7], [13, 0], [-6, -3], [7, -3]]) circle(ctx, "#fff6d8", x + dx, feet - 34 + dy - hop, 9);
  shape(ctx, "#f4f4f4", [[x - 21, feet - 31 - hop], [x + 21, feet - 31 - hop], [x + 16, feet - 2], [x - 16, feet - 2]]);
  for (const s of [-14, 0, 14]) box(ctx, "#8a8a8a", x + s - 3, feet - 31 - hop, 6, 29 + hop);
  for (const side of [-7, 7]) circle(ctx, "#111", x + side, feet - 20 - hop, 3);
  box(ctx, "#111", x - 6, feet - 12 - hop, 12, 3, 1);
}

/** The mechanical Nahual: ears, jaw and three hearts over its head. */
function drawBoss(ctx: Ctx, world: World, t: number): void {
  const { fight } = world.level;
  if (!fight || world.bossHp <= 0) return;
  const x = bossX(fight, t);
  const dizzy = world.bossRest > 0;
  ctx.save();
  ctx.translate(x, fight.y);
  if (dizzy) ctx.scale(1.1, 0.8);
  const facing = Math.cos((t / fight.period) * Math.PI * 2) >= 0 ? 1 : -1;
  ctx.scale(facing, 1);
  const step = Math.sin(t * 9) * 7;
  for (const [dx, s] of [[-38, step], [-14, -step], [18, step], [40, -step]]) box(ctx, "#3a3f52", dx - 8 + s, -26, 16, 26, 4);
  box(ctx, "#5a6078", -BOSS.w / 2, -84, 104, 62, 16);
  for (let n = 0; n < 4; n++) box(ctx, "#ff9f43", -52 + n * 20, -66, 10, 26, 3);
  box(ctx, "#6e7590", 8, -112, 58, 52, 12);
  shape(ctx, "#6e7590", [[12, -108], [18, -138], [32, -110]]);
  shape(ctx, "#6e7590", [[40, -110], [54, -136], [60, -108]]);
  box(ctx, "#1b1e2a", 34, -76, 34, 12, 3);
  for (let n = 0; n < 4; n++) shape(ctx, "#fff", [[36 + n * 8, -76], [40 + n * 8, -68], [44 + n * 8, -76]]);
  circle(ctx, dizzy ? "#ffd166" : "#ff2f45", 46, -94, 7 + Math.sin(t * 10));
  shape(ctx, "#5a6078", [[-58, -76], [-94, -98 + step], [-60, -58]]);
  ctx.restore();
  for (let n = 0; n < fight.hp; n++) {
    ctx.globalAlpha = n < world.bossHp ? 1 : 0.2;
    drawHeart(ctx, x - 28 + n * 28, fight.y - 168, 22);
    ctx.globalAlpha = 1;
  }
}

/** Things behind the hero: winds, belts, lasers, portals, boards, enemies. */
export function drawExtras(ctx: Ctx, world: World, t: number): void {
  const { level } = world;
  for (const w of level.winds ?? []) {
    ctx.fillStyle = "rgba(255,255,255,.1)";
    ctx.fillRect(w.x, w.y, w.w, w.h);
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255,255,255,.55)";
    for (let i = 0; i < 9; i++) {
      const x = w.x + 14 + ((i * 53) % (w.w - 24));
      const run = (t * 0.7 + i * 0.37) % 1;
      const y = w.ay < 0 ? w.y + w.h * (1 - run) : w.y + w.h * run;
      if (level.swim) {
        circle(ctx, "rgba(220,245,255,.5)", x, y, 4 + (i % 3) * 2);
        continue;
      }
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 8 + w.ax * 0.1, y - 16, x + w.ax * 0.2, y - 34);
      ctx.stroke();
    }
  }
  for (const p of level.platforms) {
    if (!p.belt) continue;
    const dir = Math.sign(p.belt);
    ctx.save();
    ctx.beginPath();
    ctx.rect(p.x, p.y - 10, p.w, 26);
    ctx.clip();
    box(ctx, "#20242c", p.x, p.y - 8, p.w, 22);
    const shift = (t * p.belt) % 44;
    for (let x = p.x - 44; x < p.x + p.w + 44; x += 44) {
      const at = x + shift;
      shape(ctx, dir > 0 ? "#76e05a" : "#ff9f43", [[at, p.y - 4], [at + dir * 12, p.y + 3], [at, p.y + 10]]);
    }
    ctx.restore();
  }
  for (const pad of level.pads ?? []) {
    for (let n = 0; n < 4; n++) {
      ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 7 - n * 0.7));
      const x = pad.x + 10 + n * 28;
      shape(ctx, "#1fa8ff", [[x, 450], [x + 14, 450], [x + 26, 457], [x + 14, 464], [x, 464], [x + 12, 457]]);
    }
    ctx.globalAlpha = 1;
  }
  for (const l of level.lasers ?? []) {
    box(ctx, "#3a4256", l.x - 15, l.y - 18, 30, 20, 5);
    if (isOn(l.beat, t)) {
      box(ctx, "rgba(255,60,80,.3)", l.x - 14, l.y, 28, l.h);
      box(ctx, "#ff3c50", l.x - 6, l.y, 12, l.h);
      box(ctx, "#ffe0e4", l.x - 2, l.y, 4, l.h);
    } else {
      // A thin line warns where it will come back.
      ctx.globalAlpha = 0.35;
      box(ctx, "#ff3c50", l.x - 1, l.y, 2, l.h);
      ctx.globalAlpha = 1;
    }
  }
  for (const b of level.boards ?? []) {
    ctx.font = "800 28px Archivo, sans-serif";
    const w = ctx.measureText(b.text).width + 50;
    box(ctx, "#8a5a34", b.x - w / 2 - 8, b.y - 42, w + 16, 84, 8);
    box(ctx, "#123a2e", b.x - w / 2, b.y - 34, w, 68, 4);
    label(ctx, b.text, b.x, b.y, 28, "#f4fff9");
  }
  for (const q of level.portals ?? []) {
    ctx.save();
    ctx.translate(q.x, q.y - 48);
    for (let n = 3; n > 0; n--) {
      ctx.fillStyle = `hsla(${(t * 90 + n * 40) % 360},90%,65%,.4)`;
      ctx.beginPath();
      ctx.ellipse(0, 0, 13 + n * 8 + Math.sin(t * 5 + n) * 2, 24 + n * 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    box(ctx, "#fff", q.x - 44, q.y - 142, 88, 34, 10);
    label(ctx, q.label, q.x, q.y - 124, 21, "#17352c");
  }
  for (const m of level.memories ?? []) {
    const y = 268 + Math.sin(t * 2 + m.x) * 6;
    circle(ctx, "rgba(255,255,255,.75)", m.x, y, 30);
    label(ctx, m.icon, m.x, y + 2, 30, "#5a3420");
  }
  level.enemies?.forEach((e, i) => {
    if (world.stomped.has(i)) return;
    (e.kind === "robot" ? drawRobot : drawPopcorn)(ctx, enemyX(e, t), e.y - (ENEMY.h - 40) - 6, t + i);
  });
  drawBoss(ctx, world, t);
  if (level.fight && world.bossHp > 0) {
    // Energy wall that opens when the boss falls.
    for (let n = 0; n < 3; n++) box(ctx, `rgba(255,159,67,${0.25 + 0.2 * Math.sin(t * 8 + n)})`, level.fight.wall + n * 5, 60, 4, 400);
  }
}

/** The outline of a platform that is about to come back. */
export function drawGhost(ctx: Ctx, x: number, y: number, w: number, h: number): void {
  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = "rgba(255,255,255,.4)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
}

/** Film grain, water and the like, over everything. */
export function drawVeil(ctx: Ctx, world: World, cam: Camera, t: number): void {
  const area = [cam.x - 60, cam.y - 80, cam.viewW + 120, cam.viewH + 160] as const;
  if (world.level.swim) {
    ctx.fillStyle = "rgba(20,110,180,.22)";
    ctx.fillRect(...area);
    for (let i = 0; i < 22; i++) {
      const x = cam.x + ((i * 127.3) % cam.viewW) + Math.sin(t * 2 + i) * 8;
      const y = cam.y + cam.viewH - ((t * (30 + (i % 5) * 12) + i * 71) % cam.viewH);
      ctx.strokeStyle = "rgba(230,248,255,.55)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, 3 + (i % 4) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  if (world.level.theme.decoration === "cinema") {
    ctx.save();
    ctx.globalCompositeOperation = "saturation";
    ctx.fillStyle = "#777";
    ctx.fillRect(...area);
    ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,.18)";
    for (let i = 0; i < 4; i++) {
      const seed = Math.sin(Math.floor(t * 9) * 12.9 + i * 78.2) * 43758.5;
      ctx.fillRect(cam.x + (seed - Math.floor(seed)) * cam.viewW, cam.y - 80, 1.5, cam.viewH + 160);
    }
  }
}

/** Snow wall behind the sled. */
export function drawAvalanche(ctx: Ctx, chaseX: number, cam: Camera, t: number): void {
  if (chaseX < cam.x - 90) return;
  ctx.fillStyle = "#f4faff";
  ctx.fillRect(cam.x - 60, cam.y - 80, chaseX - cam.x + 20, cam.viewH + 160);
  for (let i = 0; i < 16; i++) {
    const y = cam.y + i * (cam.viewH / 15);
    circle(ctx, i % 2 ? "#ffffff" : "#dcebf8", chaseX - 30 + Math.sin(t * 5 + i * 2.1) * 22, y, 50);
  }
}

/** The sled with the pack in front. Origin: ground under its middle. */
export function drawSled(ctx: Ctx, hero: HTMLCanvasElement | null, as: Character, t: number): void {
  const team = (["Yuuki", "Jupy", "Lobito", "Jaleita"] as DogName[]).filter((d) => d !== as);
  ctx.strokeStyle = "#7a4a28";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-20, -24);
  ctx.lineTo(112, -30);
  ctx.stroke();
  team.forEach((dog, i) => drawDog(ctx, dog, 16 + i * 32, 0, t * 15 + i * 1.7, 1));
  if (as === "luis" && hero) {
    const height = 112;
    const width = height * (hero.width / hero.height);
    ctx.drawImage(hero, -58 - width / 2, -20 - height, width, height);
  } else if (as !== "luis") {
    drawFriend(ctx, as, -58, -20, 1, 1, t);
  }
  box(ctx, "#a8642f", -104, -28, 92, 14, 5);
  box(ctx, "#c9824a", -108, -60, 10, 40, 4);
  ctx.strokeStyle = "#6a7890";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-108, -4);
  ctx.lineTo(-14, -4);
  ctx.quadraticCurveTo(4, -5, 4, -20);
  ctx.stroke();
}
