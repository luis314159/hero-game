/** The characters that can be played once the game is beaten. */
import { drawDog } from "./friends";
import { drawAdela, drawFany } from "./people";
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

/** A standing portrait, for the menu. */
export function portrait(who: Friend): string {
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 460;
  const ctx = canvas.getContext("2d")!;
  const dog = who !== "fany" && who !== "adela";
  const k = dog ? 3.2 : 3.35;
  ctx.translate(dog ? 165 : 172, dog ? 400 : 450);
  ctx.scale(k, k);
  drawFriend(ctx, who, 0, 0, 0, 1, 0);
  return canvas.toDataURL();
}
