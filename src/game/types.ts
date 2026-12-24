/** Shared domain types for levels, player state and input. */

export type PlatformType = "ground" | "wood" | "stone" | "boulder" | "moving" | "crumble" | "spring";

export interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
  type: PlatformType;
  /** Oscillation axis, amplitude (px) and period (s). */
  move?: { axis: "x" | "y"; range: number; period: number };
}

export interface Point {
  x: number;
  y: number;
}

/** A round obstacle that sends the hero back when touched. */
export interface Hazard {
  x: number;
  y: number;
  r: number;
  kind: "rock" | "weight" | "meteor" | "speaker" | "clown" | "balloon" | "drone";
  move?: { axis: "x" | "y"; range: number; period: number };
}

export interface Theme {
  sky: [string, string, string];
  ridge: string;
  trees: [string, string];
  grass: string;
  soil: string;
  decoration: "pine" | "cactus" | "stage" | "gym" | "space" | "circus" | "canyon" | "city" | "matrix" | "none";
  weather: "none" | "snow" | "rain" | "stars" | "embers";
  /** Real photo used as the far background. */
  photo?: "lake" | "forest";
}

export type DogName = "Yuuki" | "Jupy" | "Jaleita" | "Lobito";

export interface Level {
  id: number;
  name: string;
  virtue: string;
  /** Short verse, Reina-Valera 1909 (public domain). */
  verse: string;
  width: number;
  flagX: number;
  platforms: Platform[];
  /** Thorn patches (traffic cones when driving). */
  thorns: { x: number; w: number }[];
  hazards?: Hazard[];
  runes: Point[];
  signs: (Point & { text: string })[];
  theme: Theme;
  /** Gravity multiplier. */
  gravity?: number;
  doubleJump?: boolean;
  /** Driving level: the Civic keeps moving forward at this speed. */
  drive?: number;
  /** Speed of a wall of storm that chases the hero. */
  chase?: number;
  /** What the chasing thing looks like. */
  chaser?: "storm" | "nahual";
  /** What waits at the end instead of a flag. */
  goal?: "fany" | "fit" | "adela";
  /** A dog waiting somewhere in the level; it follows the hero once found. */
  dog?: { name: DogName; x: number };
  /** All the dogs run along from the start. */
  pack?: boolean;
  /** Fany runs along with the hero. */
  companion?: boolean;
  /** Adela runs along too. */
  sister?: boolean;
  /** The Civic parked at the start and Fany and Adela cheering at the flag. */
  welcome?: boolean;
  /** Draw the collectibles as little aliens. */
  aliens?: boolean;
  /** The car flies: every jump press is a flap. */
  flying?: boolean;
  /** Speed of a rival who must not reach the finish first. */
  rival?: number;
  /** Fany rides in the car. */
  passenger?: boolean;
  /** Size of the chasing Nahual. */
  boss?: number;
  /** Running speed multiplier. */
  turbo?: number;
  /** One line shown on the level card. */
  hint: string;
}

export interface Input {
  left: boolean;
  right: boolean;
  jump: boolean;
  /** True only on the frame where jump was pressed. */
  jumpPressed: boolean;
}
