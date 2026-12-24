/** Fany and Adela. Origin at the feet, facing right. A stride of 0 means celebrating. */
import { drawSprite } from "./sprites";

type Ctx = CanvasRenderingContext2D;

const INK = "#1a1216";

export function drawFany(ctx: Ctx, x: number, feet: number, stride: number, facing: 1 | -1, wave: number): void {
  const hop = stride === 0 && wave > 0 ? Math.abs(Math.sin(wave * 4)) * 7 : 0;
  drawSprite(ctx, stride ? "fany" : "fany-fiesta", x, feet - hop, stride ? 122 : 130, facing, stride);
}

export function drawAdela(ctx: Ctx, x: number, feet: number, t: number, facing: 1 | -1, stride = 0): void {
  const hop = stride === 0 ? Math.abs(Math.sin(t * 4)) * 7 : 0;
  drawSprite(ctx, stride ? "adela" : "adela-fiesta", x, feet - hop, stride ? 122 : 130, facing, stride);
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
