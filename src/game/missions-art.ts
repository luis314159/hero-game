/** Drawings for the family missions. */
import { box, circle, label, shape } from "./extras-art";
import { cannonAngle, platformAt, shadowAt, taskCount, type World } from "./physics";
import type { Camera } from "./render";
import type { Hazard } from "./types";

type Ctx = CanvasRenderingContext2D;

/** Middle-distance scenery: autumn trees and a street of painted houses. */
export function drawMissionProp(ctx: Ctx, kind: "park" | "barrio", x: number, base: number, h: number, color: string, i: number): void {
  if (kind === "park") {
    box(ctx, "#7a5534", x - 5, base - h * 0.6, 10, h * 0.6);
    for (const [dx, dy, r] of [[-0.18, 0.62, 0.2], [0.18, 0.62, 0.2], [0, 0.8, 0.24]]) circle(ctx, color, x + dx * h, base - dy * h, r * h);
    return;
  }
  const hue = (i * 53 + 10) % 360;
  box(ctx, `hsl(${hue},45%,52%)`, x - 50, base - h * 0.9, 100, h * 0.9, 3);
  box(ctx, color, x - 56, base - h * 0.9 - 10, 112, 14, 3);
  for (const side of [-30, 12]) box(ctx, "#ffe9a8", x + side, base - h * 0.72, 20, 24, 2);
  box(ctx, "#5a3426", x - 11, base - h * 0.4, 22, h * 0.4, 3);
}

export function drawAlarm(ctx: Ctx, h: Hazard, t: number): void {
  const { x, y, r } = h;
  const ring = Math.sin(t * 50) * 2;
  for (const side of [-1, 1]) {
    circle(ctx, "#ffd166", x + side * r * 0.6 + ring, y - r * 0.85, r * 0.36);
    box(ctx, "#5a2030", x + side * r * 0.55 - 3, y + r * 0.7, 6, 11, 2);
  }
  circle(ctx, "#e8384f", x + ring, y, r);
  circle(ctx, "#fff", x + ring, y, r * 0.74);
  box(ctx, "#222", x + ring - 1.5, y - r * 0.55, 3, r * 0.58, 1);
  box(ctx, "#222", x + ring - 1.5, y - 1.5, 3, r * 0.5, 1);
}

function drawBox(ctx: Ctx, x: number, y: number): void {
  box(ctx, "#c98f52", x - 21, y - 24, 42, 24, 3);
  box(ctx, "#e8b878", x - 4, y - 24, 8, 24);
  label(ctx, "Ithza", x, y - 11, 12, "#4a2a14");
}

/** Seven-pointed star piñata hanging from a rope. */
function drawPinata(ctx: Ctx, x: number, y: number, t: number): void {
  const swing = Math.sin(t * 1.6 + x) * 6;
  ctx.strokeStyle = "#d9c9a0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 260);
  ctx.lineTo(x + swing, y);
  ctx.stroke();
  for (let n = 0; n < 7; n++) {
    const a = (n / 7) * Math.PI * 2 - Math.PI / 2;
    const at = (angle: number, d: number): [number, number] => [x + swing + Math.cos(angle) * d, y + Math.sin(angle) * d];
    shape(ctx, `hsl(${n * 51},90%,60%)`, [at(a - 0.34, 17), at(a, 42), at(a + 0.34, 17)]);
  }
  circle(ctx, "#ff4f8f", x + swing, y, 19);
  circle(ctx, "#ffe066", x + swing, y, 12);
  circle(ctx, "#2fb0d9", x + swing, y, 6);
}

/** The Nativity: a stable under the star. */
export function drawNativity(ctx: Ctx, x: number, t: number): void {
  const glow = 0.28 + 0.08 * Math.sin(t * 3);
  circle(ctx, `rgba(255,235,160,${glow})`, x, 250, 90);
  for (let n = 0; n < 4; n++) {
    const a = (n / 4) * Math.PI * 2;
    shape(ctx, "#fff3b8", [[x + Math.cos(a) * 38, 250 + Math.sin(a) * 38], [x + Math.cos(a + 0.8) * 9, 250 + Math.sin(a + 0.8) * 9], [x + Math.cos(a - 0.8) * 9, 250 + Math.sin(a - 0.8) * 9]]);
  }
  box(ctx, "#3a2418", x - 80, 366, 160, 92);
  circle(ctx, `rgba(255,220,130,${glow + 0.1})`, x, 430, 44);
  for (const side of [-84, 74]) box(ctx, "#7a4f2e", x + side, 362, 10, 96);
  shape(ctx, "#a8733f", [[x - 108, 370], [x, 312], [x + 108, 370]]);
  // Mary, Joseph and the manger.
  for (const [dx, robe, veil] of [[-42, "#3f7fd9", "#bfe0ff"], [42, "#8a5a34", "#d9b98a"]] as const) {
    shape(ctx, robe, [[x + dx - 17, 456], [x + dx, 398], [x + dx + 17, 456]]);
    circle(ctx, veil, x + dx, 398, 12);
    circle(ctx, "#f0c8a0", x + dx, 401, 8);
  }
  shape(ctx, "#8a5a34", [[x - 20, 438], [x + 20, 438], [x + 13, 456], [x - 13, 456]]);
  box(ctx, "#ffe9a8", x - 18, 433, 36, 7, 3);
  box(ctx, "#fff", x - 8, 427, 20, 9, 4);
  circle(ctx, "#f0c8a0", x - 9, 430, 6);
}

function drawDoors(ctx: Ctx, world: World, t: number): void {
  const { level } = world;
  level.orders?.forEach((o, i) => {
    const done = world.tasks.has(i);
    box(ctx, "#5a3426", o.x + 14, o.y - 104, 58, 104, 4);
    box(ctx, done ? "#5fb05a" : "#e8485a", o.x + 20, o.y - 98, 46, 98, 3);
    circle(ctx, "#ffd166", o.x + 28, o.y - 46, 4);
    if (!done) {
      const y = o.y - 140 + Math.sin(t * 5 + i) * 6;
      circle(ctx, "#fff", o.x + 42, y, 21);
      label(ctx, level.clock ? "📦" : "🔔", o.x + 42, y + 1, 21, "#222");
    } else if (level.clock) drawBox(ctx, o.x - 8, o.y - 6);
  });
}

function drawDigs(ctx: Ctx, world: World, t: number): void {
  const { level, player: p } = world;
  level.digs?.forEach((d, i) => {
    if (world.tasks.has(i)) return label(ctx, d.item, d.x, d.y - 24, 28, "#222");
    // Only betrayed by a little mound, and only from up close.
    const away = Math.abs(p.x + p.w / 2 - d.x);
    ctx.globalAlpha = Math.max(0, 1 - away / 170);
    ctx.fillStyle = level.theme.soil;
    ctx.beginPath();
    ctx.ellipse(d.x, d.y - 4, 26, 11 + Math.sin(t * 9) * 2, 0, Math.PI, 0);
    ctx.fill();
    ctx.globalAlpha = 1;
    if (world.digging > 0 && away < 44) {
      for (let n = 0; n < 6; n++) circle(ctx, level.theme.soil, d.x - 20 - ((t * 160 + n * 17) % 60), d.y - 8 - Math.abs(Math.sin(t * 9 + n)) * 40, 4);
    }
  });
}

function drawWalls(ctx: Ctx, world: World): void {
  world.level.walls?.forEach((w, i) => {
    if (world.broken.has(i)) return;
    box(ctx, "#7a3f2a", w.x, w.y, w.w, w.h, 4);
    for (let row = 0; row * 22 < w.h - 4; row++) {
      for (let x = row % 2 ? -15 : 0; x < w.w; x += 30) {
        const left = Math.max(w.x + 2, w.x + x + 2);
        box(ctx, "#c4643a", left, w.y + row * 22 + 2, Math.min(w.x + w.w - 2, w.x + x + 28) - left, 18, 2);
      }
    }
  });
}

function drawCannons(ctx: Ctx, world: World, t: number): void {
  world.level.cannons?.forEach((c, i) => {
    const angle = (cannonAngle(c, t) * Math.PI) / 180;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(angle);
    if (world.cannon === i) ctx.scale(1 + Math.sin(t * 25) * 0.04, 1);
    box(ctx, "#e8384f", -28, -46, 56, 76, 12);
    box(ctx, "#ffd166", -31, -48, 62, 13, 5);
    box(ctx, "#ffd166", -30, 10, 60, 9, 4);
    circle(ctx, "#1f1530", 0, -46, 20);
    ctx.restore();
    circle(ctx, "#ffd166", c.x, c.y + 16, 14);
    label(ctx, c.auto ? "!" : "★", c.x, c.y + 17, 16, "#8a2a3a");
    if (world.cannon !== i) return;
    for (let n = 1; n < 6; n++) circle(ctx, "rgba(255,255,255,.85)", c.x + Math.sin(angle) * (46 + n * 24), c.y - Math.cos(angle) * (46 + n * 24), 6 - n * 0.7);
  });
}

/** Everything of the mission that stands behind the hero. */
export function drawMission(ctx: Ctx, world: World, t: number): void {
  const { level } = world;
  for (const s of level.swaps ?? []) {
    ctx.fillStyle = "rgba(255,90,220,.2)";
    ctx.fillRect(s.x, -200, s.w, 662);
    for (let x = s.x + 90; x < s.x + s.w - 40; x += 180) label(ctx, "⇄", x, 150 + Math.sin(t * 2 + x) * 10, 46, "rgba(255,255,255,.65)");
  }
  for (const base of level.platforms) {
    if (!base.hot) continue;
    const r = platformAt(base, t);
    box(ctx, "#2a2022", r.x, r.y - 8, r.w, 20, 4);
    for (let x = r.x + 8; x < r.x + r.w - 6; x += 18) {
      box(ctx, `rgba(255,${100 + 50 * Math.sin(t * 6 + x)},40,.95)`, x, r.y - 5, 10, 13, 3);
    }
    for (let x = r.x + 30; x < r.x + r.w; x += 74) {
      const rise = (t * 0.8 + x * 0.013) % 1;
      circle(ctx, `rgba(255,255,255,${0.25 * (1 - rise)})`, x + Math.sin(t * 3 + x) * 8, r.y - 14 - rise * 60, 8 + rise * 10);
    }
  }
  drawDoors(ctx, world, t);
  drawDigs(ctx, world, t);
  for (const q of level.tonics ?? []) {
    const y = q.y + Math.sin(t * 3 + q.x) * 5;
    circle(ctx, "rgba(255,255,255,.55)", q.x, y, 27 + Math.sin(t * 5) * 2);
    label(ctx, q.size > 1 ? "🌮" : q.size < 1 ? "☕" : "💧", q.x, y + 2, 29, "#222");
    label(ctx, q.size > 1 ? "¡GRANDE!" : q.size < 1 ? "chiquito" : "normal", q.x, y - 40, q.size > 1 ? 18 : 14, "#3a2010");
  }
  drawWalls(ctx, world);
  drawCannons(ctx, world, t);
  level.pinatas?.forEach((q, i) => {
    if (!world.broken.has(i)) drawPinata(ctx, q.x, q.y, t);
  });
  if (level.gate && world.tasks.size < taskCount(level)) {
    for (let n = 0; n < 4; n++) box(ctx, "#6b4a26", level.gate + n * 9, 120, 6, 342, 3);
    for (const y of [150, 290, 430]) box(ctx, "#96682f", level.gate - 6, y, 45, 10, 3);
    box(ctx, "#96682f", level.gate - 40, 200, 112, 44, 8);
    label(ctx, `${level.digs ? "🐾" : level.clock ? "📦" : "🔔"} ${world.tasks.size}/${taskCount(level)}`, level.gate + 16, 223, 21, "#fff3d6");
  }
}

/** Around the hero: boxes, what the nose says, the heat, the trail of stars. */
export function drawCarried(ctx: Ctx, world: World, t: number): void {
  const { level, player: p } = world;
  const x = p.x + p.w / 2;
  const feet = p.y + p.h;
  const bubble = (text: string, color: string): void => {
    ctx.font = "800 15px Archivo, sans-serif";
    const w = ctx.measureText(text).width + 24;
    box(ctx, color, x - w / 2, feet - 190, w, 30, 12);
    shape(ctx, color, [[x - 8, feet - 162], [x + 8, feet - 162], [x - 4, feet - 152]]);
    label(ctx, text, x, feet - 174, 15, "#24304a");
  };
  if (level.clock) {
    const lean = p.vx / 45 + Math.sin(t * 6) * 1.5;
    for (let n = 0; n < taskCount(level) - world.tasks.size; n++) drawBox(ctx, x - lean * n * 0.9, feet - 148 - n * 23);
  }
  if (level.digs && world.tasks.size < level.digs.length) {
    const far = Math.min(...level.digs.map((d, i) => (world.tasks.has(i) ? Infinity : Math.abs(d.x - x) + Math.abs(d.y - feet) * 0.5)));
    if (world.digging > 0) bubble("¡Escarbando!", "#ffd166");
    else if (far < 44) bubble("¡CALIENTE! Quieta 🔥", "#ff9f7b");
    else if (far < 260) bubble("Tibio… snif snif", "#ffd9a0");
    else bubble("Frío ❄️", "#cfe9ff");
  }
  if (world.heat > 0.05) {
    box(ctx, "rgba(0,0,0,.6)", x - 32, feet - 164, 64, 11, 5);
    box(ctx, world.heat > 0.65 ? "#ff3c2e" : "#ffae3c", x - 30, feet - 162, 60 * Math.min(1, world.heat), 7, 3);
    if (world.heat > 0.5) label(ctx, "🔥", x, feet - 180, 20, "#fff");
  }
  if (world.flung) {
    for (let n = 1; n < 6; n++) label(ctx, "★", x - p.vx * n * 0.035, feet - p.h / 2 - p.vy * n * 0.035, 24 - n * 2, `rgba(255,209,102,${0.85 - n * 0.13})`);
  }
}

/** Where the shadow is, if it has already woken up; feet at `y`. */
export function shadowSpot(world: World): { x: number; feet: number; facing: 1 | -1 } | null {
  const at = shadowAt(world);
  return at && { x: at.x + world.player.w / 2, feet: at.y + world.player.h, facing: at.facing };
}

/** The dark, with whatever still shines in it, and the delivery clock. */
export function drawMissionVeil(ctx: Ctx, world: World, cam: Camera, t: number): void {
  const { level, player: p } = world;
  const area = [cam.x - 60, cam.y - 80, cam.viewW + 120, cam.viewH + 160] as const;
  if (level.dark) {
    const x = p.x + p.w / 2;
    const y = p.y + p.h / 2;
    const reach = 160 + Math.sin(t * 4) * 5 + 640 * world.light ** 2;
    const night = ctx.createRadialGradient(x, y, reach * 0.35, x, y, reach);
    night.addColorStop(0, "rgba(3,5,18,0)");
    night.addColorStop(1, "rgba(3,5,18,.96)");
    ctx.fillStyle = night;
    ctx.fillRect(...area);
    level.runes.forEach((r, i) => {
      if (!world.collected.has(i)) circle(ctx, `rgba(120,220,255,${0.5 + 0.3 * Math.sin(t * 3 + i)})`, r.x, r.y, 5);
    });
    for (const h of level.hazards ?? []) {
      const at = platformAt(h, t);
      for (const side of [-5, 5]) circle(ctx, "#ff4f4f", at.x + side, at.y - 12, 3);
    }
  }
  if (level.frozen && !world.moving) {
    ctx.fillStyle = "rgba(120,170,255,.22)";
    ctx.fillRect(...area);
    label(ctx, "❚❚ tiempo detenido", cam.x + cam.viewW / 2, cam.y + cam.viewH * 0.24, 20, "#fff");
  }
  if (level.clock) {
    const hurry = world.clock < 6;
    const y = cam.y + cam.viewH * 0.93;
    box(ctx, hurry ? "rgba(200,20,50,.85)" : "rgba(20,12,40,.7)", cam.x + cam.viewW / 2 - 112, y - 23, 224, 46, 20);
    label(ctx, `⏳ ${Math.max(0, Math.ceil(world.clock))} s   📦 ${world.tasks.size}/${taskCount(level)}`, cam.x + cam.viewW / 2, y + 1, 23 + (hurry ? Math.sin(t * 14) * 2 : 0), "#fff");
  }
}
