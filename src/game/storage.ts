/** Player progress persisted in localStorage. */

export interface Progress {
  /** Best rune count per level id. A level is completed once it has an entry. */
  best: Record<number, number>;
  skin: string;
}

const KEY = "hero-game-progress";

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { best: {}, skin: "original", ...JSON.parse(raw) };
  } catch {
    // Storage may be unavailable (private mode); start fresh.
  }
  return { best: {}, skin: "original" };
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
