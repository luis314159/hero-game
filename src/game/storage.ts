/** Player progress persisted in localStorage. */

import type { Outfits } from "./looks";

export interface Progress {
  /** Best rune count per level id. A level is completed once it has an entry. */
  best: Record<number, number>;
  /** Best time in seconds per level id. */
  time: Record<number, number>;
  /** Levels finished at least once without falling. */
  clean: Record<number, boolean>;
  skin: string;
  /** Who is being played; only counts once every level is done. */
  character?: string;
  /** The secret code was entered: everything is open. */
  cheat?: boolean;
  /** Chosen outfit for Fany and Adela. */
  outfits?: Outfits;
  /** Most Claude tokens picked up in each level. */
  tokens: Record<number, number>;
}

const KEY = "hero-game-progress";
export const emptyProgress = (): Progress => ({ best: {}, time: {}, clean: {}, tokens: {}, skin: "original" });

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...emptyProgress(), ...JSON.parse(raw) };
  } catch {
    // Storage may be unavailable (private mode); start fresh.
  }
  return emptyProgress();
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Not critical.
  }
}

export const totalRunes = (progress: Progress): number =>
  Object.values(progress.best).reduce((sum, n) => sum + n, 0);

/** One star for finishing, one for every rune, one for not falling. */
export function stars(progress: Progress, id: number, runeCount: number): number {
  if (progress.best[id] === undefined) return 0;
  return 1 + Number(progress.best[id] >= runeCount) + Number(Boolean(progress.clean[id]));
}

export const clock = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
