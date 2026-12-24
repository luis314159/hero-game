/** Every level needs its own tune, written in whole bars, and its story. */
import { describe, expect, it } from "vitest";
import { LEVELS } from "../src/game/levels";
import { STORY } from "../src/game/story";
import { TRACKS } from "../src/game/tracks";

it("level ids are unique", () => {
  expect(new Set(LEVELS.map((l) => l.id)).size).toBe(LEVELS.length);
});

describe.each(LEVELS)("content of level $id", ({ id }) => {
  it("has a story", () => {
    expect(STORY[id]?.intro.length).toBeGreaterThan(0);
    expect(STORY[id]?.outro.length).toBeGreaterThan(0);
  });

  it("has a tune in whole bars", () => {
    const track = TRACKS[id];
    const bar = track.kick.length;
    expect([track.snare.length, track.hat.length, track.bass.split(" ").length]).toEqual([bar, bar, bar]);
    expect([track.a, track.b].map((part) => part.split(" ").length)).toEqual([bar * 4, bar * 4]);
  });
});
