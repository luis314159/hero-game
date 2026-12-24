/** Fany and Adela. Origin at the feet, facing right. A stride of 0 means celebrating. */
import { lookOf } from "./looks";
import { drawSprite } from "./sprites";

type Ctx = CanvasRenderingContext2D;

const INK = "#1a1216";

export function drawFany(ctx: Ctx, x: number, feet: number, stride: number, facing: 1 | -1, wave: number): void {
  const hop = stride === 0 && wave > 0 ? Math.abs(Math.sin(wave * 4)) * 7 : 0;
  const sprite = stride ? lookOf("fany").run : lookOf("fany").party;
  // The jumping poses raise an arm, so they are a little taller.
  drawSprite(ctx, sprite, x, feet - hop, sprite.endsWith("-fiesta") ? 130 : 122, facing, stride);
}

export function drawAdela(ctx: Ctx, x: number, feet: number, t: number, facing: 1 | -1, stride = 0): void {
  const hop = stride === 0 ? Math.abs(Math.sin(t * 4)) * 7 : 0;
  const sprite = stride ? lookOf("adela").run : lookOf("adela").party;
  drawSprite(ctx, sprite, x, feet - hop, sprite.endsWith("-fiesta") ? 130 : 122, facing, stride);
}

/** A small name label, centred on (x, y). */
export function nameTag(ctx: Ctx, name: string, x: number, y: number): void {
  ctx.save();
  ctx.font = "800 13px Archivo, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 3.5;
  ctx.lineJoin = "round";
  ctx.strokeStyle = INK;
  ctx.strokeText(name, x, y);
  ctx.fillStyle = "#fff";
  ctx.fillText(name, x, y);
  ctx.restore();
}
