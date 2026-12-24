/** The characters that can be played once the game is beaten. */
import { drawDog } from "./friends";
import { drawAdela, drawFany } from "./people";
import { lookOf } from "./looks";
import { SPRITE_URL } from "./sprites";
import type { DogName } from "./types";

type Ctx = CanvasRenderingContext2D;

export type Character = "luis" | "fany" | "adela" | DogName;
export type Friend = Exclude<Character, "luis">;

export const CHARACTERS: { id: Character; name: string }[] = [
  { id: "luis", name: "Luis" },
  { id: "fany", name: "Fany" },
  { id: "adela", name: "Adela, la mensa" },
  { id: "Yuuki", name: "Yuuki" },
  { id: "Jupy", name: "Jupy" },
  { id: "Jaleita", name: "Jaleita" },
  { id: "Lobito", name: "Lobito" },
];

export const shortName = (id: Character): string => (id === "fany" ? "Fany" : id === "adela" ? "Adela" : id === "luis" ? "Luis" : id);

/** Draws a friend with its feet at (x, feet). A stride of 0 means standing. */
export function drawFriend(ctx: Ctx, who: Friend, x: number, feet: number, stride: number, facing: 1 | -1, t: number): void {
  if (who === "fany") drawFany(ctx, x, feet, stride, facing, 0);
  else if (who === "adela") drawAdela(ctx, x, feet, t, facing, stride);
  else drawDog(ctx, who, x, feet, stride, facing);
}

/** Picture for the menu. */
export const portrait = (who: Friend): string =>
  SPRITE_URL[who === "fany" || who === "adela" ? lookOf(who).run : `${who.toLowerCase()}-sit`];
