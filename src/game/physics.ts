/** Pure game simulation: no DOM, no React, so it can be unit tested. */
import type { Input, Level, Platform } from "./types";

export const GRAVITY = 1550;
export const RUN_SPEED = 315;
export const JUMP_SPEED = 680;
export const PLAYER_W = 42;
export const PLAYER_H = 96;

const FALL_LIMIT = 640;
const CRUMBLE_DELAY = 0.55;
const CRUMBLE_RESPAWN = 2.5;

export interface Player {
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  grounded: boolean;
  coyote: number;
  jumpBuffer: number;
  safeX: number;
  safeY: number;
  runPhase: number;
}

export interface World {
  level: Level;
  time: number;
  player: Player;
  collected: Set<number>;
  /** Seconds since a crumbling platform was first stepped on, keyed by platform index. */
  crumbling: Map<number, number>;
  falls: number;
  done: boolean;
}

export type GameEvent = "jump" | "land" | "rune" | "fall" | "win";

export function createWorld(level: Level): World {
  const y = 462 - PLAYER_H;
  return {
    level,
    time: 0,
    player: {
      x: 150, y, vx: 0, vy: 0, facing: 1, grounded: true, coyote: 0, jumpBuffer: 0,
      safeX: 150, safeY: y, runPhase: 0,
    },
    collected: new Set(),
    crumbling: new Map(),
    falls: 0,
    done: false,
  };
}

/** Position of a platform at a given time (static platforms never change). */
export function platformAt(p: Platform, time: number): Platform {
  if (!p.move) return p;
  const offset = Math.sin((time / p.move.period) * Math.PI * 2) * p.move.range;
  return p.move.axis === "x" ? { ...p, x: p.x + offset } : { ...p, y: p.y + offset };
}

/** A crumbling platform disappears after a delay and comes back later. */
export function isGone(world: World, index: number): boolean {
  return (world.crumbling.get(index) ?? 0) > CRUMBLE_DELAY;
}

const isSolid = (p: Platform): boolean => p.type === "ground" || p.type === "stone" || p.type === "boulder";

function overlaps(x: number, y: number, r: Platform): boolean {
  return x < r.x + r.w && x + PLAYER_W > r.x && y < r.y + r.h && y + PLAYER_H > r.y;
}

/** Advance the world by `dt` seconds and return what happened during this step. */
export function step(world: World, input: Input, dt: number): GameEvent[] {
  if (world.done) return [];
  const events: GameEvent[] = [];
  const { level, player: p } = world;
  const before = world.time;
  world.time += dt;

  for (const [index, age] of world.crumbling) {
    if (age > CRUMBLE_RESPAWN) world.crumbling.delete(index);
    else world.crumbling.set(index, age + dt);
  }

  // Carry the hero along with the moving platform under his feet.
  if (p.grounded) {
    for (const base of level.platforms) {
      if (!base.move) continue;
      const old = platformAt(base, before);
      const onTop = Math.abs(p.y + PLAYER_H - old.y) < 2 && p.x + PLAYER_W > old.x && p.x < old.x + old.w;
      if (onTop) {
        const now = platformAt(base, world.time);
        p.x += now.x - old.x;
        p.y += now.y - old.y;
        break;
      }
    }
  }

  const dir = Number(input.right) - Number(input.left);
  if (dir !== 0) {
    p.vx += dir * (p.grounded ? 2600 : 1700) * dt;
    p.facing = dir > 0 ? 1 : -1;
  } else {
    const friction = (p.grounded ? 2400 : 260) * dt;
    p.vx = Math.abs(p.vx) <= friction ? 0 : p.vx - Math.sign(p.vx) * friction;
  }
  p.vx = Math.max(-RUN_SPEED, Math.min(RUN_SPEED, p.vx));

  // Jump buffering and coyote time make the controls forgiving.
  p.jumpBuffer = input.jumpPressed ? 0.14 : p.jumpBuffer - dt;
  p.coyote -= dt;
  if (p.jumpBuffer > 0 && (p.grounded || p.coyote > 0)) {
    p.vy = -JUMP_SPEED;
    p.grounded = false;
    p.coyote = 0;
    p.jumpBuffer = 0;
    events.push("jump");
  }
  if (!input.jump && p.vy < -260) p.vy += GRAVITY * 1.9 * dt; // variable jump height
  p.vy = Math.min(p.vy + GRAVITY * dt, 980);

  const wasGrounded = p.grounded;
  const fallSpeed = p.vy;

  p.x = Math.max(6, Math.min(level.width - 60, p.x + p.vx * dt));
  for (const r of level.platforms) {
    if (!isSolid(r) || !overlaps(p.x, p.y, r)) continue;
    if (p.vx > 0) p.x = r.x - PLAYER_W;
    else if (p.vx < 0) p.x = r.x + r.w;
    p.vx = 0;
  }

  const prevBottom = p.y + PLAYER_H;
  p.y += p.vy * dt;
  p.grounded = false;
  let standing: Platform | null = null;
  level.platforms.forEach((base, index) => {
    if (isGone(world, index)) return;
    const r = platformAt(base, world.time);
    if (!(p.x + PLAYER_W > r.x + 4 && p.x < r.x + r.w - 4)) return;
    if (p.vy >= 0 && prevBottom <= r.y + 14 && p.y + PLAYER_H >= r.y) {
      p.y = r.y - PLAYER_H;
      p.vy = 0;
      p.grounded = true;
      standing = base;
      if (base.type === "crumble" && !world.crumbling.has(index)) world.crumbling.set(index, 0);
    } else if (isSolid(r) && p.vy < 0 && overlaps(p.x, p.y, r) && prevBottom - PLAYER_H >= r.y + r.h - 14) {
      p.y = r.y + r.h;
      p.vy = 10;
    }
  });

  const center = p.x + PLAYER_W / 2;
  const nearThorns = (margin: number): boolean =>
    level.thorns.some((t) => center > t.x - margin && center < t.x + t.w + margin);

  if (p.grounded && standing !== null) {
    const s: Platform = standing;
    p.coyote = 0.12;
    if (!wasGrounded && fallSpeed > 260) events.push("land");
    if (Math.abs(p.vx) > 40) p.runPhase += (dt * Math.abs(p.vx)) / 26;
    // Only stable ground, away from edges and thorns, becomes a respawn spot.
    if (isSolid(s) && center > s.x + 34 && center < s.x + s.w - 34 && !nearThorns(70)) {
      p.safeX = p.x;
      p.safeY = p.y;
    }
  }

  level.runes.forEach((rune, index) => {
    if (world.collected.has(index)) return;
    if (Math.hypot(center - rune.x, p.y + PLAYER_H / 2 - rune.y) < 62) {
      world.collected.add(index);
      events.push("rune");
    }
  });

  const hitThorns = p.y + PLAYER_H > 444 && p.y + PLAYER_H <= 470 && nearThorns(-6);
  if (p.y > FALL_LIMIT || hitThorns) {
    world.falls += 1;
    Object.assign(p, { x: p.safeX, y: p.safeY, vx: 0, vy: 0, grounded: true, jumpBuffer: 0 });
    world.crumbling.clear();
    events.push("fall");
  }

  if (p.x + PLAYER_W / 2 >= level.flagX) {
    world.done = true;
    events.push("win");
  }
  return events;
}
