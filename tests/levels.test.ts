/** A search bot proves that every flag and rune is reachable without falling. */
import { describe, expect, it } from "vitest";
import { LEVELS } from "../src/game/levels";
import { bossX, createWorld, step, type World } from "../src/game/physics";

const DT = 1 / 60;
const FRAMES = 6;

const clone = (w: World): World => ({
  ...w,
  player: { ...w.player },
  collected: new Set(w.collected),
  crumbling: new Map(w.crumbling),
  taken: new Set(w.taken),
  stomped: new Set(w.stomped),
});

/** What to walk towards: the target, the next right door on the way, or the boss. */
function progressScore(w: World, targetX: number): number {
  const { x } = w.player;
  const { fight } = w.level;
  const doors = (w.level.portals ?? []).filter((q) => q.ok && q.x > x - 700 && q.to.x <= targetX + 100 && q.to.x > x + 100);
  if (doors.length) return -Math.abs(x - doors[0].x) - doors.length * 10000;
  if (fight && w.bossHp > 0 && targetX > fight.wall) return -Math.abs(x - bossX(fight, w.time)) - w.bossHp * 5000;
  return -Math.abs(x - targetX);
}

/** Best-first search over held inputs; returns how far it got and whether `goal` was met. */
function search(level: (typeof LEVELS)[number], targetX: number, goal: (w: World) => boolean) {
  const queue: { world: World; jump: boolean; score: number }[] = [{ world: createWorld(level), jump: false, score: 0 }];
  const seen = new Set<string>();
  let farthest = 0;
  for (let n = 0; n < 120000 && queue.length; n++) {
    const node = queue.pop()!;
    for (const dir of [1, 0, -1]) {
      for (const jump of [false, true]) {
        const world = clone(node.world);
        let found = false;
        for (let f = 0; f < FRAMES && !found; f++) {
          step(world, { left: dir < 0, right: dir > 0, jump, jumpPressed: jump && !node.jump && f === 0 }, DT);
          found = goal(world);
        }
        if (world.falls > 0) continue;
        if (found) return { ok: true, farthest };
        const p = world.player;
        farthest = Math.max(farthest, Math.round(p.x));
        const key = [p.x / 12, p.y / 12, p.vx / 80, p.vy / 120, (world.time % 36) * 3].map(Math.round).join() + jump + p.airJumps + world.flip + world.stomped.size + world.bossHp;
        if (seen.has(key)) continue;
        seen.add(key);
        const score = progressScore(world, targetX) - world.time * 20;
        let lo = 0;
        let hi = queue.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (queue[mid].score > score) hi = mid;
          else lo = mid + 1;
        }
        queue.splice(lo, 0, { world, jump, score });
      }
    }
  }
  return { ok: false, farthest };
}

/** Keeps many attempts alive in lockstep; better than best-first where timing matters. */
function beam(level: (typeof LEVELS)[number], targetX: number, goal: (w: World) => boolean) {
  let front = [{ world: createWorld(level), jump: false }];
  let farthest = 0;
  for (let depth = 0; depth < 600 && front.length; depth++) {
    const next = new Map<string, (typeof front)[number]>();
    for (const node of front) {
      for (const dir of [1, 0, -1]) {
        for (const jump of [false, true]) {
          const world = clone(node.world);
          for (let f = 0; f < FRAMES; f++) {
            step(world, { left: dir < 0, right: dir > 0, jump, jumpPressed: jump && !node.jump && f === 0 }, DT);
            if (world.falls === 0 && goal(world)) return { ok: true, farthest };
          }
          if (world.falls > 0) continue;
          const p = world.player;
          farthest = Math.max(farthest, Math.round(p.x));
          const key = [p.x / 12, p.y / 12, p.vx / 80, p.vy / 120].map(Math.round).join() + jump + p.airJumps;
          if (!next.has(key)) next.set(key, { world, jump });
        }
      }
    }
    front = [...next.values()].sort((a, b) => progressScore(b.world, targetX) - progressScore(a.world, targetX)).slice(0, 800);
  }
  return { ok: false, farthest };
}

describe.each(LEVELS)("level $id", (level) => {
  const solve = level.platforms.some((p) => p.beat) ? beam : search;

  it("can be finished", () => {
    const result = solve(level, level.flagX, (w) => w.done);
    expect(result, `stuck near x=${result.farthest}`).toMatchObject({ ok: true });
  });

  it.each(level.runes.map((r, i) => ({ ...r, i })))("rune $i is reachable", ({ x, i }) => {
    const result = solve(level, x, (w) => w.collected.has(i));
    expect(result, `stuck near x=${result.farthest}`).toMatchObject({ ok: true });
  });
});
