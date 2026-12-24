/** Pure game simulation: no DOM, no React, so it can be unit tested. */
import { pickupsFor, type Pickup, type PickupKind } from "./pickups";
import type { Beat, Enemy, Hazard, Input, Level, Platform } from "./types";

export const MAX_HEARTS = 5;

export const GRAVITY = 1550;
export const RUN_SPEED = 315;
export const JUMP_SPEED = 680;
export const AIR_JUMP_SPEED = 600;
export const SPRING_SPEED = 960;
export const GROUND_Y = 462;

const RUNNER = { w: 42, h: 96 };
const CAR = { w: 140, h: 58 };
const FALL_LIMIT = 640;
const CRUMBLE_DELAY = 0.55;
const CRUMBLE_RESPAWN = 2.5;
/** How far behind the respawn spot the storm restarts. */
const CHASE_GAP = 520;
/** Under water everything is slow and light. */
const SWIM = { gravity: 0.2, stroke: 250, sink: 130, speed: 0.72 };
export const ENEMY = { w: 46, h: 40 };
export const BOSS = { w: 130, h: 118 };
/** How long the boss stays dizzy after a stomp. */
const BOSS_REST = 1.3;

export interface Player {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  grounded: boolean;
  coyote: number;
  jumpBuffer: number;
  airJumps: number;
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
  chaseX: number;
  falls: number;
  done: boolean;
  pickups: Pickup[];
  taken: Set<number>;
  hearts: number;
  tokens: number;
  /** Seconds left of each power-up. */
  boost: number;
  strong: number;
  jumps: number;
  floaty: number;
  /** Seconds of grace after the shield or a $ hit. */
  grace: number;
  shield: boolean;
  dogFound: boolean;
  rivalX: number;
  /** When the current race attempt began. */
  raceStart: number;
  /** The last pickup taken, for the on-screen message. */
  last: PickupKind | null;
  /** 1 on the floor, -1 when gravity is upside down. */
  flip: 1 | -1;
  safeFlip: 1 | -1;
  /** Seconds before another portal can be used. */
  warp: number;
  /** The last portal used. */
  portal: number;
  stomped: Set<number>;
  bossHp: number;
  bossRest: number;
  /** How many memories have been passed. */
  memory: number;
}

export type GameEvent = "jump" | "land" | "rune" | "fall" | "win" | "spring" | "pickup" | "hurt" | "dog" | "flip" | "portal" | "stomp" | "boss" | "memory";

export function createWorld(level: Level): World {
  const size = level.drive ? CAR : RUNNER;
  const y = GROUND_Y - size.h;
  return {
    level,
    time: 0,
    player: {
      x: 150, y, ...size, vx: 0, vy: 0, facing: 1, grounded: true, coyote: 0, jumpBuffer: 0,
      airJumps: 0, safeX: 150, safeY: y, runPhase: 0,
    },
    collected: new Set(),
    crumbling: new Map(),
    chaseX: -CHASE_GAP,
    falls: 0,
    done: false,
    pickups: pickupsFor(level),
    taken: new Set(),
    hearts: MAX_HEARTS,
    tokens: 0,
    boost: 0,
    strong: 0,
    jumps: 0,
    floaty: 0,
    grace: 0,
    shield: false,
    dogFound: false,
    rivalX: 150,
    raceStart: 0,
    last: null,
    flip: 1,
    safeFlip: 1,
    warp: 0,
    portal: -1,
    stomped: new Set(),
    bossHp: level.fight?.hp ?? 0,
    bossRest: 0,
    memory: 0,
  };
}

export const isOn = (beat: Beat, time: number): boolean => (time + beat.offset) % beat.period < beat.on;

const sway = (x: number, range: number, period: number, time: number): number => x + range * Math.sin((time / period) * Math.PI * 2);
export const enemyX = (e: Enemy, time: number): number => sway(e.x, e.range, e.period, time);
export const bossX = (f: NonNullable<Level["fight"]>, time: number): number => sway(f.x, f.range, f.period, time);

/** Position of something that oscillates, at a given time. */
export function platformAt<T extends Platform | Hazard>(p: T, time: number): T {
  if (!p.move) return p;
  const offset = Math.sin((time / p.move.period) * Math.PI * 2) * p.move.range;
  return p.move.axis === "x" ? { ...p, x: p.x + offset } : { ...p, y: p.y + offset };
}

/** A crumbling platform disappears after a delay and comes back later; others follow a beat. */
export function isGone(world: World, index: number): boolean {
  const { beat } = world.level.platforms[index];
  if (beat && !isOn(beat, world.time)) return true;
  return (world.crumbling.get(index) ?? 0) > CRUMBLE_DELAY;
}

const isSolid = (p: Platform): boolean => p.type === "ground" || p.type === "stone" || p.type === "boulder";

function overlaps(p: Player, r: Platform): boolean {
  return p.x < r.x + r.w && p.x + p.w > r.x && p.y < r.y + r.h && p.y + p.h > r.y;
}

/** Horizontal velocity for this step: free movement on foot, always forward in the car. */
function steer(world: World, input: Input, dt: number): void {
  const { player: p, level } = world;
  if (level.drive) {
    const target = level.drive + (world.boost > 0 ? (level.sled ? 150 : 70) : 0) + (input.right ? 90 : 0) - (input.left ? 150 : 0);
    const change = 900 * dt;
    p.vx += Math.max(-change, Math.min(change, target - p.vx));
    return;
  }
  const dir = Number(input.right) - Number(input.left);
  if (dir !== 0) {
    p.vx += dir * (p.grounded ? 2600 : 1700) * dt;
    p.facing = dir > 0 ? 1 : -1;
  } else {
    const friction = (p.grounded ? 2400 : 260) * dt;
    p.vx = Math.abs(p.vx) <= friction ? 0 : p.vx - Math.sign(p.vx) * friction;
  }
  const max = RUN_SPEED * (level.turbo ?? 1) * (level.swim ? SWIM.speed : 1) * (world.boost > 0 ? 1.25 : 1);
  p.vx = Math.max(-max, Math.min(max, p.vx));
}

/** Advance the world by `dt` seconds and return what happened during this step. */
export function step(world: World, input: Input, dt: number): GameEvent[] {
  if (world.done) return [];
  const events: GameEvent[] = [];
  const { level, player: p } = world;
  const gravity = GRAVITY * (level.gravity ?? 1) * (world.floaty > 0 ? 0.7 : 1) * (level.swim ? SWIM.gravity : 1);
  for (const key of ["boost", "strong", "jumps", "floaty", "grace", "warp", "bossRest"] as const) world[key] = Math.max(0, world[key] - dt);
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
      const onTop = Math.abs(p.y + p.h - old.y) < 2 && p.x + p.w > old.x && p.x < old.x + old.w;
      if (onTop) {
        const now = platformAt(base, world.time);
        p.x += now.x - old.x;
        p.y += now.y - old.y;
        break;
      }
    }
  }

  steer(world, input, dt);

  // Jump buffering and coyote time make the controls forgiving.
  p.jumpBuffer = input.jumpPressed ? 0.14 : p.jumpBuffer - dt;
  p.coyote -= dt;
  if (level.flying) {
    if (input.jumpPressed) {
      p.vy = -360;
      events.push("jump");
    }
    p.jumpBuffer = 0;
  } else if (level.swim) {
    if (input.jumpPressed) {
      p.vy = -SWIM.stroke;
      events.push("jump");
    }
    p.jumpBuffer = 0;
  } else if (level.flip) {
    if (p.jumpBuffer > 0 && (p.grounded || p.coyote > 0)) {
      world.flip = world.flip === 1 ? -1 : 1;
      p.vy = 120 * world.flip;
      p.grounded = false;
      p.coyote = 0;
      p.jumpBuffer = 0;
      events.push("flip");
    }
  } else if (p.jumpBuffer > 0 && (p.grounded || p.coyote > 0)) {
    p.vy = -JUMP_SPEED;
    p.grounded = false;
    p.coyote = 0;
    p.jumpBuffer = 0;
    events.push("jump");
  } else if (input.jumpPressed && !p.grounded && p.airJumps > 0) {
    p.vy = -AIR_JUMP_SPEED;
    p.airJumps -= 1;
    p.jumpBuffer = 0;
    events.push("jump");
  }
  const middle = { x: p.x + p.w / 2, y: p.y + p.h / 2 };
  const wind = level.winds?.find((w) => middle.x > w.x && middle.x < w.x + w.w && middle.y > w.y && middle.y < w.y + w.h);
  // Variable jump height. Springs launch past the cut-off on purpose.
  const cuts = !level.flying && !level.swim && !level.flip && !wind;
  if (cuts && !input.jump && p.vy < -260 && p.vy >= -JUMP_SPEED) p.vy += gravity * 1.9 * dt;
  p.vy = Math.max(-980, Math.min(p.vy + gravity * world.flip * dt, 980));
  if (level.swim && !wind) p.vy = Math.min(p.vy, SWIM.sink);
  if (wind) {
    // Strong enough to lift, never faster than a comfortable glide.
    p.vy += wind.ay * dt;
    if (wind.ay < 0) p.vy = Math.max(p.vy, Math.min(-460, p.vy - wind.ay * dt));
    p.x += wind.ax * dt;
  }

  const wasGrounded = p.grounded;
  const fallSpeed = p.vy;

  p.x = Math.max(6, Math.min(level.width - p.w - 18, p.x + p.vx * dt));
  for (const r of level.platforms) {
    if (!isSolid(r) || !overlaps(p, r)) continue;
    // Push out through the nearest side. Choosing by direction of travel would throw
    // the hero across the whole block when he clips the edge he is leaving.
    const left = p.x + p.w / 2 < r.x + r.w / 2;
    p.x = left ? r.x - p.w : r.x + r.w;
    if (p.vx > 0 === left) p.vx = 0;
  }

  const { fight } = level;
  if (fight && world.bossHp > 0 && p.x + p.w > fight.wall && p.x + p.w / 2 < fight.wall) p.x = fight.wall - p.w;

  const prevBottom = p.y + p.h;
  p.y += p.vy * dt;
  p.grounded = false;
  let standing: Platform | null = null;
  level.platforms.forEach((base, index) => {
    if (isGone(world, index)) return;
    const r = platformAt(base, world.time);
    if (!(p.x + p.w > r.x + 4 && p.x < r.x + r.w - 4)) return;
    const tolerance = base.type === "spring" ? 20 : 14;
    if (world.flip < 0 && isSolid(r) && p.vy <= 0 && prevBottom - p.h >= r.y + r.h - 14 && p.y <= r.y + r.h) {
      p.y = r.y + r.h;
      p.vy = 0;
      p.grounded = true;
      standing = base;
    } else if (p.vy >= 0 && prevBottom <= r.y + tolerance && p.y + p.h >= r.y) {
      p.y = r.y - p.h;
      p.vy = 0;
      p.grounded = true;
      standing = base;
      if (base.type === "crumble" && !world.crumbling.has(index)) world.crumbling.set(index, 0);
    } else if (isSolid(r) && p.vy < 0 && overlaps(p, r) && prevBottom - p.h >= r.y + r.h - 14) {
      p.y = r.y + r.h;
      p.vy = 10;
    }
  });

  // Flying levels have an invisible floor and ceiling.
  if (level.flying) {
    const clamped = Math.max(20, Math.min(440 - p.h, p.y));
    if (clamped !== p.y) {
      p.y = clamped;
      p.vy = 0;
    }
  }

  if (level.swim && p.y < 20) {
    p.y = 20;
    p.vy = Math.max(0, p.vy);
  }

  const center = p.x + p.w / 2;
  const nearThorns = (behind: number, ahead: number): boolean =>
    level.thorns.some((t) => center > t.x - ahead && center < t.x + t.w + behind);

  if (p.grounded && standing !== null) {
    const s: Platform = standing;
    if (level.doubleJump || world.jumps > 0) p.airJumps = 1;
    if (s.type === "spring") {
      p.vy = -SPRING_SPEED;
      p.grounded = false;
      events.push("spring");
    } else {
      p.coyote = 0.12;
      if (!wasGrounded && Math.abs(fallSpeed) > 260) events.push("land");
      if (s.belt) p.x += s.belt * dt;
      if (Math.abs(p.vx) > 40) p.runPhase += (dt * Math.abs(p.vx)) / 26;
      // Only stable ground, away from edges and obstacles, becomes a respawn spot.
      const runway = level.drive ? 340 : 34;
      const clear = level.drive ? !nearThorns(110, 340) : !nearThorns(70, 70);
      const beam = level.lasers?.some((l) => Math.abs(l.x - center) < 90);
      if (isSolid(s) && center > s.x + 34 && center < s.x + s.w - runway && clear && !beam) {
        p.safeX = p.x;
        p.safeY = p.y;
        world.safeFlip = world.flip;
      }
      if (level.pads?.some((pad) => center > pad.x && center < pad.x + pad.w)) world.boost = Math.max(world.boost, 1.5);
    }
  }
  // Swimmers rarely touch the bottom, so any clear spot over it counts as safe.
  if (level.swim) {
    const over = level.platforms.some((s) => s.type === "ground" && center > s.x + 60 && center < s.x + s.w - 60);
    const blocked =
      level.platforms.some((s) => s.type === "stone" && center > s.x - 60 && center < s.x + s.w + 60) ||
      level.hazards?.some((h) => Math.abs(h.x - center) < 110 + (h.move?.axis === "x" ? h.move.range : 0));
    if (over && !blocked) {
      p.safeX = p.x;
      p.safeY = GROUND_Y - p.h;
    }
  }

  if (world.warp === 0) {
    const index = (level.portals ?? []).findIndex((q) => Math.abs(center - q.x) < 24 && p.y < q.y && p.y + p.h > q.y - 80);
    const door = level.portals?.[index];
    if (door) {
      Object.assign(p, { x: door.to.x - p.w / 2, y: door.to.y - p.h, vx: 0, vy: 0, facing: 1 });
      world.warp = 0.8;
      world.portal = index;
      events.push("portal");
      return events;
    }
  }
  if (level.memories && center > (level.memories[world.memory]?.x ?? Infinity)) {
    world.memory += 1;
    events.push("memory");
  }

  level.runes.forEach((rune, index) => {
    if (world.collected.has(index)) return;
    const hit = level.drive
      ? Math.hypot(Math.max(p.x - rune.x, 0, rune.x - p.x - p.w), Math.max(p.y - rune.y, 0, rune.y - p.y - p.h)) < 34
      : Math.hypot(center - rune.x, p.y + p.h / 2 - rune.y) < 62;
    if (hit) {
      world.collected.add(index);
      events.push("rune");
    }
  });

  const low = p.y + p.h > 444 && p.y + p.h <= 470;
  const hitThorns =
    low &&
    level.thorns.some((t) =>
      level.drive ? p.x + 16 < t.x + t.w && p.x + p.w - 16 > t.x : center > t.x + 6 && center < t.x + t.w - 6,
    );
  const hitHazard = (level.hazards ?? []).some((h) => {
    const at = platformAt(h, world.time);
    const dx = at.x - Math.max(p.x + 4, Math.min(at.x, p.x + p.w - 4));
    const dy = at.y - Math.max(p.y + 4, Math.min(at.y, p.y + p.h - 4));
    return Math.hypot(dx, dy) < at.r - 3;
  });
  const hitLaser = (level.lasers ?? []).some(
    (l) => isOn(l.beat, world.time) && Math.abs(l.x - center) < p.w / 2 + 3 && p.y < l.y + l.h && p.y + p.h > l.y,
  );
  // Falling on an enemy defeats it; any other touch hurts.
  const feet = p.y + p.h;
  const meets = (x: number, w: number, top: number, bottom: number): "stomp" | "touch" | null => {
    if (Math.abs(x - center) > (w + p.w) / 2 - 6 || feet < top || p.y > bottom) return null;
    return fallSpeed > 0 && prevBottom <= top + 14 ? "stomp" : "touch";
  };
  const bounce = (): void => {
    p.vy = input.jump ? -640 : -430;
    p.grounded = false;
    p.coyote = 0;
    if (level.doubleJump) p.airJumps = 1;
  };
  let bitten = false;
  level.enemies?.forEach((e, index) => {
    if (world.stomped.has(index)) return;
    const touch = meets(enemyX(e, world.time), ENEMY.w, e.y - ENEMY.h, e.y);
    if (touch === "stomp" || (touch && world.strong > 0)) {
      world.stomped.add(index);
      if (touch === "stomp") bounce();
      events.push("stomp");
    } else if (touch) bitten = true;
  });
  if (fight && world.bossHp > 0 && world.bossRest === 0) {
    const touch = meets(bossX(fight, world.time), BOSS.w, fight.y - BOSS.h, fight.y);
    if (touch === "stomp") {
      world.bossHp -= 1;
      world.bossRest = BOSS_REST;
      bounce();
      p.vy = -640;
      events.push(world.bossHp > 0 ? "stomp" : "boss");
    } else if (touch) bitten = true;
  }
  if (level.chase && world.time > 1.2) world.chaseX += level.chase * dt;
  const caught = level.chase !== undefined && center < world.chaseX;

  world.pickups.forEach((item, index) => {
    if (world.taken.has(index)) return;
    const dx = item.x - Math.max(p.x, Math.min(item.x, p.x + p.w));
    const dy = item.y - Math.max(p.y, Math.min(item.y, p.y + p.h));
    if (Math.hypot(dx, dy) > 18) return;
    world.taken.add(index);
    world.last = item.kind;
    if (item.kind === "communism") {
      if (world.strong > 0 || world.grace > 0) return;
      events.push("hurt");
      world.grace = 1.2;
      if (world.shield) world.shield = false;
      else world.hearts -= 1;
      return;
    }
    events.push("pickup");
    if (item.kind === "token") world.tokens += 1;
    else if (item.kind === "money") world.tokens += 5;
    else if (item.kind === "book") world.tokens += 3;
    else if (item.kind === "bible") {
      world.hearts = MAX_HEARTS;
      world.shield = true;
    }
    else if (item.kind === "monster") world.boost = 4;
    else if (item.kind === "asada") world.hearts = Math.min(MAX_HEARTS, world.hearts + 1);
    else if (item.kind === "rosary" || item.kind === "cross") world.shield = true;
    else if (item.kind === "weight") world.strong = 5;
    else if (item.kind === "guitar" || item.kind === "spider") world.jumps = 8;
    else world.floaty = 5;
  });

  if (level.dog && !world.dogFound && Math.abs(center - level.dog.x) < 46 && p.y + p.h > 420) {
    world.dogFound = true;
    world.hearts = MAX_HEARTS;
    events.push("dog");
  }

  let hit = (hitThorns || hitHazard || hitLaser || bitten) && world.strong === 0 && world.grace === 0;
  if (hit && world.shield) {
    world.shield = false;
    world.grace = 1.4;
    events.push("hurt");
    hit = false;
  }

  // A crash in the air costs speed and a life, without going back.
  if (level.flying && hit) {
    world.falls += 1;
    world.hearts -= 1;
    world.grace = 1.5;
    p.vx = 120;
    events.push("hurt");
    hit = false;
  }
  let lost = false;
  if (level.rival) {
    world.rivalX = 150 + level.rival * Math.max(0, world.time - world.raceStart - 1);
    lost = world.rivalX >= level.flagX && center < level.flagX;
  }

  if (p.y > (level.swim ? 480 : FALL_LIMIT) || p.y < -260 || hit || caught || lost || world.hearts <= 0) {
    world.falls += 1;
    if (!level.calm) world.hearts -= 1;
    // Out of lives: back to the beginning of the level.
    if (world.hearts <= 0 || lost) {
      world.hearts = MAX_HEARTS;
      world.raceStart = world.time;
      world.rivalX = 150;
      p.safeX = 150;
      p.safeY = GROUND_Y - p.h;
      world.safeFlip = 1;
      world.bossHp = fight?.hp ?? 0;
    }
    world.flip = world.safeFlip;
    // A moment to get going again before anything can hurt.
    world.grace = 1.2;
    Object.assign(p, { x: p.safeX, y: p.safeY, vx: 0, vy: 0, grounded: true, jumpBuffer: 0 });
    world.crumbling.clear();
    world.chaseX = Math.min(world.chaseX, p.safeX - CHASE_GAP);
    events.push("fall");
  }

  if (p.x + p.w / 2 >= level.flagX) {
    world.done = true;
    events.push("win");
  }
  return events;
}
