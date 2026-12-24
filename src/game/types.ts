/** Shared domain types for levels, player state and input. */

export type PlatformType = "ground" | "wood" | "stone" | "boulder" | "moving" | "crumble";

export interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
  type: PlatformType;
  /** Only for "moving" platforms: oscillation axis, amplitude (px) and period (s). */
  move?: { axis: "x" | "y"; range: number; period: number };
}

export interface Point {
  x: number;
  y: number;
}

export interface Theme {
  sky: [string, string, string];
  ridge: string;
  trees: [string, string];
  grass: string;
  soil: string;
  decoration: "pine" | "cactus" | "none";
  weather: "none" | "snow" | "rain" | "stars";
}

export interface Level {
  id: number;
  name: string;
  virtue: string;
  /** Short verse, Reina-Valera 1909 (public domain). */
  verse: string;
  width: number;
  flagX: number;
  platforms: Platform[];
  /** Thorn patches: touching one sends the hero back to the last safe spot. */
  thorns: { x: number; w: number }[];
  runes: Point[];
  signs: (Point & { text: string })[];
  theme: Theme;
}

export interface Input {
  left: boolean;
  right: boolean;
  jump: boolean;
  /** True only on the frame where jump was pressed. */
  jumpPressed: boolean;
}
