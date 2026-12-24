/** The white Civic, drawn side-on and facing right. Origin: middle of the road under it. */
import type { Friend } from "./cast";
import { drawCivic, drawHead } from "./sprites";

type Ctx = CanvasRenderingContext2D;

function path(ctx: Ctx, fill: string, d: string): void {
  ctx.fillStyle = fill;
  ctx.fill(new Path2D(d));
}

function wheel(ctx: Ctx, x: number, spin: number): void {
  ctx.save();
  ctx.translate(x, -15);
  ctx.fillStyle = "#101114";
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3a3d45";
  ctx.beginPath();
  ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.rotate(spin);
  ctx.strokeStyle = "#a9adb8";
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 5; i++) {
    ctx.rotate((Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(11, 0);
    ctx.stroke();
  }
  ctx.restore();
}

/** Fany's silver Fit, parked with a flat tyre and its hazard lights blinking. */
export function drawFit(ctx: Ctx, t: number): void {
  path(ctx, "#b9bfc9", "M-70 -16 L-72 -54 Q-68 -68 -46 -70 L6 -70 Q22 -68 42 -48 Q68 -44 72 -32 L72 -14 L-66 -12 Z");
  path(ctx, "#1d2733", "M-60 -48 L-57 -62 L4 -64 Q17 -62 33 -47 Z");
  path(ctx, "#b9bfc9", "M-26 -64 L-20 -64 L-20 -47 L-26 -47 Z");
  path(ctx, "#fff6c8", "M62 -38 L71 -33 L70 -28 L60 -32 Z");
  if (Math.sin(t * 7) > 0) {
    for (const x of [-70, 70]) {
      ctx.fillStyle = "rgba(255,170,40,.45)";
      ctx.beginPath();
      ctx.arc(x, -34, 13, 0, Math.PI * 2);
      ctx.fill();
      path(ctx, "#ffaa28", `M${x - 4} -38 h8 v7 h-8 Z`);
    }
  }
  wheel(ctx, -44, 0);
  ctx.save();
  // The flat one is squashed.
  ctx.translate(0, -4);
  ctx.scale(1, 0.76);
  wheel(ctx, 46, 0);
  ctx.restore();
}

export function drawCar(ctx: Ctx, hero: HTMLCanvasElement | null, headlights: boolean, passenger = false, driver?: Friend): void {
  if (headlights) {
    const beam = ctx.createLinearGradient(100, 0, 350, 0);
    beam.addColorStop(0, "rgba(255,244,190,.55)");
    beam.addColorStop(1, "rgba(255,244,190,0)");
    ctx.fillStyle = beam;
    ctx.fill(new Path2D("M102 -34 L350 -68 L350 6 L102 -26 Z"));
  }
  drawCivic(ctx);
  // Who is inside, seen through the windows.
  const window = (shape: string, draw: () => void) => {
    ctx.save();
    ctx.clip(new Path2D(shape));
    ctx.globalAlpha *= 0.92;
    draw();
    ctx.restore();
  };
  window("M-11 -47 L-11 -64 Q10 -65 27 -47 Z", () => {
    if (driver) drawHead(ctx, driver, -9, -67, 23);
    else if (hero) ctx.drawImage(hero, 455, 0, 200, 200, -9, -68, 27, 27);
  });
  if (passenger) window("M-48 -47 L-45 -60 Q-34 -64 -17 -64 L-17 -47 Z", () => drawHead(ctx, "fany", -44, -66, 22));
  // Vanity plate.
  path(ctx, "#fff", "M-108 -27 h24 v10 h-24 Z");
  ctx.fillStyle = "#15171c";
  ctx.font = "900 8px Archivo, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("HERO", -96, -21.5);
}
