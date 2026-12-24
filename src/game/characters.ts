/** Fany, the Nahual and the aliens, drawn as flat cartoons. */
type Ctx = CanvasRenderingContext2D;

function path(ctx: Ctx, fill: string, d: string): void {
  ctx.fillStyle = fill;
  ctx.fill(new Path2D(d));
}

function dot(ctx: Ctx, color: string, x: number, y: number, rx: number, ry = rx): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function limb(ctx: Ctx, color: string, width: number, points: number[]): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.stroke();
}

export function drawHeart(ctx: Ctx, x: number, y: number, size: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 20, size / 20);
  path(ctx, "#ff4f7b", "M0 8 C-14 -1 -11 -12 -5 -11 Q-1 -10 0 -6 Q1 -10 5 -11 C11 -12 14 -1 0 8 Z");
  ctx.restore();
}

export function drawAlien(ctx: Ctx, x: number, y: number, t: number): void {
  dot(ctx, "rgba(120,255,160,.25)", x, y, 28);
  dot(ctx, "#7df2a0", x, y - 3, 15, 17);
  dot(ctx, "#7df2a0", x, y + 15, 8, 8);
  dot(ctx, "#0b1a12", x - 6, y - 4, 4.5, 7);
  dot(ctx, "#0b1a12", x + 6, y - 4, 4.5, 7);
  limb(ctx, "#7df2a0", 2, [x - 6, y - 18, x - 11, y - 27 + Math.sin(t * 6) * 2]);
  limb(ctx, "#7df2a0", 2, [x + 6, y - 18, x + 11, y - 27 - Math.sin(t * 6) * 2]);
}

/** A saucer with a light beam, part of the desert sky. */
export function drawUfo(ctx: Ctx, x: number, y: number, t: number): void {
  path(ctx, "rgba(150,255,190,.10)", `M${x - 18} ${y + 8} L${x - 70} ${y + 260} L${x + 70} ${y + 260} L${x + 18} ${y + 8} Z`);
  dot(ctx, "#9fe8ff", x, y - 8, 22, 17);
  dot(ctx, "#8b93a8", x, y + 2, 56, 14);
  for (let i = -2; i <= 2; i++) dot(ctx, Math.sin(t * 7 + i) > 0 ? "#ffe66d" : "#ff4fd8", x + i * 20, y + 5, 3.5);
}

/** The Nahual: a big shadow coyote with amber eyes. `x` is the tip of its nose. */
export function drawNahual(ctx: Ctx, x: number, feet: number, t: number): void {
  const run = Math.sin(t * 11) * 22;
  ctx.save();
  ctx.translate(x - 110, feet + Math.abs(Math.sin(t * 11)) * -10);
  for (let i = 0; i < 6; i++) dot(ctx, "rgba(8,4,20,.35)", -70 - i * 26, -60 + Math.sin(t * 4 + i) * 14, 46 - i * 4);
  limb(ctx, "#0b0714", 16, [-50, -60, -70 - run, -28, -60 - run, -4]);
  limb(ctx, "#0b0714", 16, [30, -60, 46 + run, -28, 52 + run, -4]);
  path(ctx, "#140d24", "M-86 -78 Q-60 -112 -20 -96 Q10 -118 44 -100 L58 -132 L70 -104 L90 -130 L90 -96 Q112 -86 112 -74 L82 -62 Q60 -40 10 -48 L-50 -46 Q-80 -50 -86 -78 Z");
  path(ctx, "#140d24", "M-80 -80 Q-128 -110 -140 -72 Q-112 -84 -80 -58 Z");
  dot(ctx, "#ffb52e", 74, -90, 6, 4);
  dot(ctx, "#ffb52e", 92, -88, 5, 3.5);
  ctx.restore();
}
