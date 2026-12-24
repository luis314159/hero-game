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
  /** Only there on its beat. */
  beat?: Beat;
  /** Conveyor belt: drags whoever stands on it at this speed (px/s). */
  belt?: number;
  /** Grill: burns whoever stays on it. */
  hot?: boolean;
  /** Ground hanging upside down. */
  ceiling?: boolean;
}

/** On for the first `on` seconds of every `period`. */
export interface Beat {
  period: number;
  on: number;
  offset: number;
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
  kind: "rock" | "weight" | "meteor" | "speaker" | "clown" | "balloon" | "drone" | "puffer" | "jelly" | "bird" | "alarm";
  move?: { axis: "x" | "y"; range: number; period: number };
}

export interface Theme {
  sky: [string, string, string];
  ridge: string;
  trees: [string, string];
  grass: string;
  soil: string;
  decoration:
    | "pine" | "cactus" | "stage" | "gym" | "space" | "circus" | "canyon" | "city" | "matrix" | "none"
    | "dream" | "reef" | "cinema" | "chip" | "chalk" | "kites" | "gears" | "willow" | "park" | "barrio";
  weather: "none" | "snow" | "rain" | "stars" | "embers";
  /** Fades the scenery so it does not compete with what matters. */
  soft?: boolean;
  /** Real photo used as the far background. */
  photo?: "lake" | "forest";
}

/** Walks back and forth around `x`; `y` is the floor. */
export interface Enemy {
  kind: "popcorn" | "robot";
  x: number;
  y: number;
  range: number;
  period: number;
}

/** Degrees from the vertical, swinging back and forth. */
export interface Cannon {
  x: number;
  y: number;
  angle: number;
  swing: number;
  period: number;
  power: number;
  /** Fires by itself. */
  auto?: boolean;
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
  chaser?: "storm" | "nahual" | "avalanche";
  /** What waits at the end instead of a flag. */
  goal?: "fany" | "fit" | "adela" | "picnic" | "nativity";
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
  /** How the new mechanic works, shown before starting. */
  tip?: string;
  /** Jumping turns gravity around instead. */
  flip?: boolean;
  /** Under water: every jump press is a stroke. */
  swim?: boolean;
  /** Zones that push the hero: `ay` is an acceleration, `ax` a drift in px/s. */
  winds?: { x: number; y: number; w: number; h: number; ax: number; ay: number }[];
  /** Doors that send the hero somewhere else; `ok` marks the right answer. */
  portals?: { x: number; y: number; label: string; to: Point; ok?: boolean; say: string }[];
  boards?: (Point & { text: string })[];
  lasers?: { x: number; y: number; h: number; beat: Beat }[];
  /** Turbo strips on the ground. */
  pads?: { x: number; w: number }[];
  enemies?: Enemy[];
  /** Boss to be stomped `hp` times; until then `wall` stays closed. */
  fight?: { x: number; y: number; range: number; period: number; hp: number; wall: number };
  /** Moments remembered along the way. */
  memories?: { x: number; icon: string; text: string }[];
  /** The dogs pull a sled instead of the Civic. */
  sled?: boolean;
  /** Who is played here, whatever was chosen in the menu. */
  star?: "fany" | "adela" | DogName;
  /** A dog that comes along from the start. */
  buddy?: DogName;
  /** Closed until every dig or order is done. */
  gate?: number;
  /** Buried things: stand still on one and the dog digs it out. */
  digs?: (Point & { item: string; text: string })[];
  /** Doors to call at. */
  orders?: (Point & { text: string })[];
  /** Seconds to begin with, and how many each delivery adds. */
  clock?: number;
  bonus?: number;
  /** Change the size of the hero. */
  tonics?: (Point & { size: number })[];
  /** Only a giant breaks them. */
  walls?: { x: number; y: number; w: number; h: number }[];
  cannons?: Cannon[];
  /** Time only runs while the hero moves. */
  frozen?: boolean;
  /** Pitch black; every jump lights it up for a moment. */
  dark?: boolean;
  /** Zones where left and right are swapped. */
  swaps?: { x: number; w: number }[];
  /** A shadow repeats every move this many seconds later. */
  shadow?: number;
  /** Broken by jumping into them from below. */
  pinatas?: Point[];
  /** Nothing in this level hurts. */
  calm?: boolean;
}

export interface Input {
  left: boolean;
  right: boolean;
  jump: boolean;
  /** True only on the frame where jump was pressed. */
  jumpPressed: boolean;
}
