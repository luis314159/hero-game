/** Fany and Adela, drawn from their photos. Origin at the feet, facing right. */
type Ctx = CanvasRenderingContext2D;

const INK = "#1a1216";

function shape(ctx: Ctx, fill: string | CanvasGradient, d: string, ink = 0.7): void {
  const p = new Path2D(d);
  ctx.fillStyle = fill;
  ctx.fill(p);
  if (ink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = ink;
    ctx.stroke(p);
  }
}

function stroke(ctx: Ctx, color: string, width: number, d: string): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(new Path2D(d));
}

/** A limb with a comic outline and a soft highlight. */
function limb(ctx: Ctx, color: string, shine: string, width: number, d: string): void {
  stroke(ctx, INK, width + 1.2, d);
  stroke(ctx, color, width, d);
  ctx.save();
  ctx.translate(width * 0.18, 0);
  stroke(ctx, shine, width * 0.22, d);
  ctx.restore();
}

function oval(ctx: Ctx, fill: string, x: number, y: number, rx: number, ry: number): void {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function blend(ctx: Ctx, y0: number, y1: number, top: string, bottom: string): CanvasGradient {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  return g;
}

/** Knee and ankle for one leg; `swing` runs from -1 to 1. */
function leg(swing: number, hip: number): { d: string; x: number; y: number } {
  const lift = Math.max(0, swing) * 7;
  const x = hip + swing * 13;
  const y = -6 - lift;
  return { d: `M${hip} -56 Q${hip + swing * 7 + 2} -34 ${hip + swing * 8 + 1} -30 L${x} ${y}`, x, y };
}

function shoe(ctx: Ctx, x: number, y: number): void {
  shape(ctx, "#17161b", `M${x - 4} ${y - 2} Q${x + 2} ${y - 4} ${x + 5} ${y} Q${x + 11} ${y + 1} ${x + 10} ${y + 5} L${x - 5} ${y + 5} Z`);
  stroke(ctx, "#57545e", 1.4, `M${x - 4} ${y + 4} L${x + 9} ${y + 4}`);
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

/** Three-quarter face looking right, with soft cel shading. */
function face(ctx: Ctx, skin: string, lips: string, brow: string, iris: string): void {
  shape(ctx, "#dda184", "M-2 -98 L-1.5 -88 L5.5 -88 L5.5 -98 Z", 0);
  const d = "M-7.5 -109 C-8 -122.5 12 -122.5 12 -109 C12.3 -101.5 9 -96.5 4.5 -93.8 Q3 -93 1.5 -94 C-3.5 -96.5 -7.3 -102 -7.5 -109 Z";
  shape(ctx, skin, d, 0.6);
  ctx.save();
  ctx.clip(new Path2D(d));
  oval(ctx, "rgba(190,100,80,.2)", -8.5, -103, 5, 11);
  oval(ctx, "rgba(255,236,220,.5)", 5, -112.5, 5, 3.4);
  ctx.restore();
  oval(ctx, "rgba(238,100,118,.3)", -1.8, -101.3, 2.8, 1.8);
  oval(ctx, "rgba(238,100,118,.3)", 9.8, -101.3, 1.9, 1.6);
  for (const [x, w] of [[0.6, 3], [7.9, 2.4]] as const) {
    oval(ctx, "#fffdfb", x, -105.6, w, 2.4);
    oval(ctx, iris, x + 0.4, -105.4, 1.9, 2.3);
    oval(ctx, "#140b08", x + 0.5, -105.3, 0.95, 1.2);
    oval(ctx, "#fff", x + 1.2, -106.5, 0.75, 0.75);
    oval(ctx, "#fff", x - 0.3, -104.3, 0.35, 0.35);
    // Upper lash line with a little flick.
    stroke(ctx, INK, 0.85, `M${x - w} -106.9 Q${x} -109.3 ${x + w} -106.9`);
    stroke(ctx, brow, 1, `M${x - w} -110.8 Q${x + 0.2} -112.8 ${x + w} -111.2`);
  }
  stroke(ctx, "#c4826a", 0.7, "M5.6 -101.7 Q7 -100.4 5.4 -100.2");
  shape(ctx, lips, "M1.6 -97.6 Q3.4 -99 4.8 -98.1 Q6.2 -99 8 -97.8 Q6.6 -95.3 4.8 -95.3 Q3 -95.3 1.6 -97.6 Z", 0);
  stroke(ctx, "#7a2733", 0.5, "M1.6 -97.6 Q4.8 -96.7 8 -97.8");
  oval(ctx, "rgba(255,255,255,.55)", 5.6, -96.3, 1.1, 0.45);
}

export function drawFany(ctx: Ctx, x: number, feet: number, stride: number, facing: 1 | -1, wave: number): void {
  const s = Math.sin(stride);
  ctx.save();
  ctx.translate(x, feet);
  ctx.scale(facing, 1);
  const hair = blend(ctx, -122, -62, "#4a2a1c", "#a4633a");
  shape(ctx, hair, "M-6 -116 C-16 -108 -12 -92 -17 -76 Q-19 -64 -10 -62 Q-2 -66 2 -82 L8 -106 Z");

  const back = leg(-s, -4);
  const front = leg(s, 4);
  limb(ctx, "#101015", "#26252e", 8, back.d);
  shoe(ctx, back.x, back.y);
  limb(ctx, "#1a1a21", "#3a3945", 8.6, front.d);
  shoe(ctx, front.x, front.y);
  shape(ctx, "#17161d", "M-9 -61 L10 -61 Q11 -54 8 -50 L-8 -50 Q-11 -55 -9 -61 Z", 0);

  limb(ctx, "#1c1c23", "#4b4a57", 6.4, `M-8 -83 Q-15 -72 ${-13 + s * 4} -68 L${-9 + s * 9} -58`);
  oval(ctx, "#eebb9c", -8.5 + s * 9, -55.5, 3, 3.6);

  // White turtleneck, belt and open leather jacket.
  shape(ctx, "#f4f2ef", "M-7 -88 Q-2 -92 -2 -95 L7 -95 Q6 -90 10 -87 L8 -61 L-7 -61 Z");
  stroke(ctx, "#cbc7c2", 0.9, "M-2 -93 L7 -93 M1 -84 Q3 -74 1 -64");
  stroke(ctx, "#0d0c11", 3.4, "M-8 -61 L9 -61");
  oval(ctx, "#c9c9d0", 2, -61, 1.6, 1.4);
  const leather = blend(ctx, -90, -62, "#3a3944", "#141319");
  shape(ctx, leather, "M-6 -90 Q-12 -87 -12 -82 L-10 -63 L-2 -62 L-1 -80 L-2 -89 Z");
  shape(ctx, leather, "M7 -90 Q14 -87 13 -81 L11 -63 L6 -62 L4 -80 L6 -89 Z");
  stroke(ctx, "#6c6a7a", 0.9, "M-9 -77 L-4 -76 M6 -76 L11 -77 M-1 -80 L-2 -63");

  face(ctx, "#f8ccb0", "#d4606e", "#5a3524", "#6e4426");
  // Locks falling over the jacket, then the white cap.
  shape(ctx, hair, "M-6 -114 C-11 -102 -6 -90 -9 -78 Q-10 -70 -4 -72 Q0 -82 -4 -92 Q-6 -104 -2 -112 Z");
  shape(ctx, hair, "M9 -112 C15 -108 12 -98 14 -84 Q15 -74 10 -73 Q8 -80 10 -88 Q13 -102 9 -110 Z");
  stroke(ctx, "#c98a5c", 0.8, "M-8 -100 Q-7 -88 -7 -78 M11 -96 Q10 -86 11 -78");
  stroke(ctx, "rgba(255,206,160,.55)", 1.8, "M-10 -104 Q-13 -94 -12 -86 M-13 -76 Q-14 -70 -11 -66");
  shape(ctx, blend(ctx, -127, -112, "#ffffff", "#d9d9de"), "M-8 -112 C-9 -129 13 -129 12.5 -113 Q2 -117 -8 -112 Z");
  shape(ctx, "#eeeef2", "M7 -115 Q20 -116 22 -111 Q15 -111 9 -112 Z");
  stroke(ctx, "#bdbdc6", 0.8, "M2 -124 Q4 -119 3 -115");

  const raise = wave > 0 ? `M9 -84 Q20 -82 21 -90 L${22 + Math.sin(wave * 9) * 5} -106` : `M9 -83 Q16 -73 ${14 - s * 4} -69 L${11 - s * 9} -58`;
  limb(ctx, "#201f27", "#55536a", 6.6, raise);
  oval(ctx, "#f3c5a8", wave > 0 ? 22.5 + Math.sin(wave * 9) * 5 : 11 - s * 9, wave > 0 ? -109.5 : -55.5, 3.1, 3.7);
  ctx.restore();
}

export function drawAdela(ctx: Ctx, x: number, feet: number, t: number, facing: 1 | -1, stride = 0): void {
  const s = Math.sin(stride);
  const waving = stride === 0;
  ctx.save();
  ctx.translate(x, feet);
  ctx.scale(facing * 0.98, 0.98);
  const hair = blend(ctx, -122, -60, "#1c1519", "#2e1f22");
  shape(ctx, hair, "M-5 -119 C-18 -110 -11 -94 -19 -80 C-24 -68 -15 -58 -7 -62 Q3 -72 2 -88 L10 -108 Z");

  const back = leg(-s, -4);
  const front = leg(s, 4);
  limb(ctx, "#335c96", "#4d7ab8", 8, back.d);
  shoe(ctx, back.x, back.y);
  limb(ctx, "#3f6dac", "#77a2d8", 8.6, front.d);
  shoe(ctx, front.x, front.y);
  shape(ctx, "#3f6dac", "M-9 -62 L10 -62 Q11 -54 8 -50 L-8 -50 Q-11 -55 -9 -62 Z", 0);
  // Rips in the jeans.
  stroke(ctx, "#dbe9fa", 1.3, `M${3 + s * 6} -37 l6 -1 M${3 + s * 6} -34 l5 0 M${5 + s * 7} -27 l5 -1 M${-7 - s * 6} -33 l5 1`);

  limb(ctx, "#e6ab8a", "#f4c9ab", 5, `M-9 -83 Q-15 -72 ${-13 + s * 4} -68 L${-10 + s * 9} -57`);
  limb(ctx, "#f4f4f4", "#ffffff", 7, "M-7 -85 L-11 -77");

  // White tee, belt and crossbody bag.
  shape(ctx, blend(ctx, -90, -62, "#ffffff", "#dcdde4"), "M-10 -86 Q-4 -91 -2 -91 Q2 -86 6 -91 Q11 -90 13 -85 L9 -74 L9 -63 L-8 -63 L-7 -76 Z");
  stroke(ctx, "#1b1a20", 3.2, "M-8 -62 L9 -62");
  stroke(ctx, "#16151b", 2.6, "M10 -86 L-10 -63");
  shape(ctx, "#1c1b22", "M-17 -68 Q-10 -72 -4 -68 L-6 -56 Q-12 -52 -17 -57 Z");
  stroke(ctx, "#8b8996", 0.9, "M-15 -64 L-6 -63");

  face(ctx, "#f7c8a8", "#a82845", "#241519", "#4a2a1c");
  // Middle parting, with long locks framing the face.
  shape(ctx, hair, "M3 -121 C-12 -123 -13 -104 -11 -92 C-9 -82 -15 -72 -9 -68 Q-2 -72 -3 -86 C-4 -96 -8 -104 -4 -110 Q1 -113 3 -121 Z");
  shape(ctx, hair, "M3 -121 C16 -123 17 -106 14.5 -98 C13 -90 17 -82 12 -77 Q9 -84 11 -94 Q13 -106 10.5 -112 Q5 -114 3 -121 Z");
  stroke(ctx, "#6a545c", 0.8, "M-6 -116 Q-10 -104 -8 -90 M9 -117 Q13 -108 12 -100");
  stroke(ctx, "rgba(190,170,200,.45)", 1.8, "M-7 -117 Q-10 -112 -10.5 -105 M7 -118.5 Q11 -116 12.5 -111");

  const hand = waving ? 23 + Math.sin(t * 8) * 5 : 11 - s * 9;
  const arm = waving ? `M10 -84 Q20 -80 21 -89 L${hand} -105` : `M10 -83 Q16 -73 ${14 - s * 4} -69 L${hand} -57`;
  limb(ctx, "#eeb797", "#f8d2b6", 5, arm);
  limb(ctx, "#fafafa", "#ffffff", 7, "M8 -85 L13 -79");
  oval(ctx, "#f2c3a3", hand, waving ? -108 : -54.5, 3, 3.6);
  ctx.restore();
}
