/** Illustrated characters and the Civic, all facing right. */
import { lookOf } from "./looks";
type Ctx = CanvasRenderingContext2D;

export const SPRITE_URL = Object.fromEntries(
  Object.entries(import.meta.glob("../assets/cast/*.webp", { eager: true, query: "?url", import: "default" })).map(
    ([path, url]) => [path.split("/").pop()!.replace(".webp", ""), url as string],
  ),
);

const images: Record<string, HTMLImageElement> = {};

/** Resolves once every sprite has loaded. */
export const spritesReady: Promise<unknown> = Promise.all(
  typeof Image === "undefined"
    ? []
    : Object.entries(SPRITE_URL).map(([name, url]) => {
        const img = (images[name] = new Image());
        img.src = url;
        return img.decode().catch(() => undefined);
      }),
);

/** Feet at (x, feet). A stride other than 0 adds a running bounce. */
export function drawSprite(ctx: Ctx, name: string, x: number, feet: number, height: number, facing: 1 | -1, stride = 0): void {
  const img = images[name];
  if (!img?.naturalWidth) return;
  const width = height * (img.naturalWidth / img.naturalHeight);
  ctx.save();
  ctx.translate(x, feet - (stride ? Math.abs(Math.sin(stride)) * 4 : 0));
  ctx.scale(facing, 1);
  ctx.rotate(stride ? Math.sin(stride * 2) * 0.03 : 0);
  ctx.drawImage(img, -width / 2, -height, width, height);
  ctx.restore();
}

/** Square crop around each head, for the car windows: sprite, x, y, size. */
const HEADS: Record<string, [string, number, number, number]> = {
  fany: ["fany", 160, 0, 120],
  adela: ["adela", 175, 0, 120],
  "fany-fiesta": ["fany-fiesta", 115, 35, 125],
  "adela-fiesta": ["adela-fiesta", 45, 50, 105],
  Jupy: ["jupy-sit", 20, 5, 185],
  Jaleita: ["jaleita-sit", 5, 5, 195],
  Yuuki: ["yuuki-sit", 0, 0, 210],
  Lobito: ["lobito-sit", 15, 0, 205],
};

export function drawHead(ctx: Ctx, who: string, x: number, y: number, size: number): void {
  // Girls show the head of the outfit they are wearing.
  const worn = who === "fany" || who === "adela" ? lookOf(who).run : "";
  const [name, sx, sy, side] = HEADS[worn] ?? (worn ? [worn, ...HEADS[who].slice(1)] : HEADS[who]) as [string, number, number, number];
  const img = images[name];
  if (img?.naturalWidth) ctx.drawImage(img, sx, sy, side, side, x, y, size, size);
}

/** The white Civic. Origin: middle of the road under it. */
export function drawCivic(ctx: Ctx, width = 220): void {
  const img = images.civic;
  if (!img?.naturalWidth) return;
  const height = width * (img.naturalHeight / img.naturalWidth);
  ctx.drawImage(img, -width / 2, -height, width, height);
}
