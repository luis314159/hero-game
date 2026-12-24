/** The white Civic, drawn side-on and facing right. Origin: middle of the road under it. */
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

export function drawCar(ctx: Ctx, hero: HTMLCanvasElement | null, spin: number, headlights: boolean, passenger = false, driver?: (ctx: Ctx) => void): void {
  if (headlights) {
    const beam = ctx.createLinearGradient(80, 0, 330, 0);
    beam.addColorStop(0, "rgba(255,244,190,.55)");
    beam.addColorStop(1, "rgba(255,244,190,0)");
    ctx.fillStyle = beam;
    ctx.fill(new Path2D("M82 -36 L330 -70 L330 4 L82 -28 Z"));
  }
  // Body: long hood, fastback roof.
  path(ctx, "#f4f6f8", "M-86 -18 L-87 -38 Q-84 -44 -70 -45 L-44 -63 Q-30 -71 -4 -71 Q18 -70 34 -58 L52 -45 Q76 -42 84 -34 Q89 -26 86 -16 L78 -12 L-80 -12 Z");
  // Glass and pillar.
  path(ctx, "#1d2733", "M-56 -46 L-38 -62 Q-26 -66 -6 -66 Q14 -65 29 -55 L41 -46 Z");
  // Driver: the hero's own face.
  if (driver || hero) {
    ctx.save();
    ctx.clip(new Path2D("M-56 -46 L-38 -62 Q-26 -66 -6 -66 Q14 -65 29 -55 L41 -46 Z"));
    if (driver) driver(ctx);
    else if (hero) ctx.drawImage(hero, 455, 0, 200, 200, -4, -70, 30, 30);
    ctx.restore();
  }
  // Fany in the back window: white cap and long hair.
  if (passenger) {
    path(ctx, "#6b3d24", "M-42 -63 Q-50 -52 -45 -46 L-27 -46 Q-24 -56 -30 -63 Z");
    path(ctx, "#f0c3a2", "M-40 -56 a7 8 0 1 0 14 0 a7 8 0 1 0 -14 0 Z");
    path(ctx, "#fff", "M-41 -60 Q-38 -69 -30 -67 Q-25 -66 -20 -60 L-27 -60 Z");
  }
  ctx.strokeStyle = "#f4f6f8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-8, -66);
  ctx.lineTo(-6, -45);
  ctx.stroke();
  // Lower skirt, crease, lights and grille.
  path(ctx, "#23262d", "M-80 -12 L78 -12 L74 -18 L-76 -18 Z");
  ctx.strokeStyle = "#c3c9d2";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-80, -33);
  ctx.lineTo(78, -34);
  ctx.stroke();
  path(ctx, "#fff6c8", "M68 -38 L84 -34 L83 -30 L69 -33 Z");
  path(ctx, "#c8242c", "M-87 -39 L-74 -39 L-76 -34 L-87 -33 Z");
  path(ctx, "#16181d", "M76 -24 L87 -24 L85 -16 L78 -14 Z");
  path(ctx, "#f4f6f8", "M30 -47 L42 -49 L40 -43 L31 -43 Z");
  // Vanity plate.
  path(ctx, "#fff", "M-86 -29 h24 v10 h-24 Z");
  ctx.fillStyle = "#15171c";
  ctx.font = "900 8px Archivo, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("HERO", -74, -23.5);
  // Wheel arches, then wheels.
  for (const x of [-52, 52]) {
    ctx.fillStyle = "#23262d";
    ctx.beginPath();
    ctx.arc(x, -15, 21, Math.PI, 0);
    ctx.fill();
    wheel(ctx, x, spin);
  }
}
