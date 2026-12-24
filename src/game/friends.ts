/** The dogs, Adela and the pickups, drawn as flat cartoons. */
import type { PickupKind } from "./pickups";
import type { DogName } from "./types";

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

function line(ctx: Ctx, color: string, width: number, d: string): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(new Path2D(d));
}

interface Coat {
  size: number;
  body: string;
  back: string;
  legs: string;
  face: string;
  ears: string;
  eyes: string;
  floppy?: boolean;
  shirt?: boolean;
  patches?: boolean;
}

const COATS: Record<DogName, Coat> = {
  // Husky puppy: grey saddle, white face, blue eyes.
  Yuuki: { size: 0.82, body: "#b9bcc2", back: "#3f424a", legs: "#f4f1ea", face: "#f4f1ea", ears: "#2f3138", eyes: "#6ec6ff" },
  // White with black patches, black and tan head.
  Jupy: { size: 0.94, body: "#f5f3ee", back: "#f5f3ee", legs: "#f5f3ee", face: "#c98a4a", ears: "#1d1b1c", eyes: "#2a1a10", patches: true },
  // Golden with floppy ears.
  Jaleita: { size: 1.12, body: "#d89a4e", back: "#c4843c", legs: "#e3ad66", face: "#e3ad66", ears: "#a96c2c", eyes: "#2a1a10", floppy: true },
  // Cream, in his tan shirt.
  Lobito: { size: 1.05, body: "#f4ead6", back: "#f4ead6", legs: "#f4ead6", face: "#fbf5e8", ears: "#e3cfa6", eyes: "#2a1a10", shirt: true },
};

/** Origin at the paws, facing right. */
export function drawDog(ctx: Ctx, name: DogName, x: number, feet: number, stride: number, facing: 1 | -1, sitting = false): void {
  const c = COATS[name];
  const s = sitting ? 0 : Math.sin(stride) * 7;
  ctx.save();
  ctx.translate(x, feet);
  ctx.scale(facing * c.size, c.size);
  // Tail, legs, body.
  line(ctx, name === "Lobito" ? c.body : c.back, 8, sitting ? "M-22 -12 Q-40 -6 -36 -24" : `M-24 -28 Q-42 -36 -34 -${50 + s / 2}`);
  line(ctx, c.legs, 7, `M-18 -22 L${-20 - s} -4 M14 -22 L${16 + s} -4`);
  line(ctx, c.legs, 7, `M-10 -22 L${-10 + s} -4 M20 -22 L${22 - s} -4`);
  dot(ctx, c.body, -2, -27, 27, 14);
  if (c.back !== c.body) dot(ctx, c.back, -6, -33, 21, 8);
  if (c.patches) {
    dot(ctx, "#1d1b1c", -12, -31, 11, 8);
    dot(ctx, "#1d1b1c", 9, -35, 7, 5);
  }
  if (c.shirt) {
    path(ctx, "#cdbb98", "M-4 -40 Q14 -44 24 -36 L22 -16 L-2 -14 Z");
    path(ctx, "#8a5230", "M-18 -20 Q-4 -28 8 -22 L4 -13 L-16 -14 Z");
  }
  // Head.
  if (!c.floppy) path(ctx, c.ears, "M13 -52 L14 -72 L27 -57 Z M31 -57 L42 -71 L43 -49 Z");
  dot(ctx, c.patches ? "#1d1b1c" : c.face, 28, -46, 16, 14);
  if (name === "Yuuki") path(ctx, c.back, "M13 -50 Q28 -68 43 -50 L32 -53 L28 -46 L23 -53 Z");
  dot(ctx, c.face, 40, -41, 11, 8);
  if (c.floppy) {
    dot(ctx, c.ears, 17, -44, 7, 13);
  }
  dot(ctx, c.eyes, 31, -49, 2.8);
  dot(ctx, "#111", 31.4, -49, 1.3);
  dot(ctx, "#1a1416", 50, -43, 4, 3);
  path(ctx, "#f2788a", "M40 -35 Q43 -26 47 -35 Z");
  ctx.restore();
}

/** Adela: long black hair, white tee, ripped jeans, crossbody bag. */
export function drawAdela(ctx: Ctx, x: number, feet: number, t: number, facing: 1 | -1, stride = 0): void {
  const s = Math.sin(stride) * 10;
  ctx.save();
  ctx.translate(x, feet);
  ctx.scale(facing * 0.92, 0.92);
  path(ctx, "#17131a", "M-12 -108 C-30 -94 -20 -68 -23 -48 Q-6 -44 3 -62 L6 -102 Z");
  line(ctx, "#3f68a8", 10, `M-2 -42 L${-5 - s} -22 L${-6 - s} -5 M5 -42 L${8 + s} -22 L${8 + s} -5`);
  line(ctx, "#cfe0f5", 2, "M-6 -24 h5 M5 -30 h6");
  dot(ctx, "#2c3550", -3 - s, -4, 8, 5);
  dot(ctx, "#2c3550", 11 + s, -4, 8, 5);
  path(ctx, "#fafafa", "M-11 -77 Q0 -82 12 -77 L10 -41 L-9 -41 Z");
  line(ctx, "#15151a", 3, "M9 -76 L-9 -46");
  path(ctx, "#15151a", "M-17 -50 h13 v11 h-13 Z");
  line(ctx, "#eab694", 6, `M-10 -73 L-15 -58 L-12 -46 M11 -73 L23 -82 L${24 + Math.sin(t * 8) * 5} -99`);
  dot(ctx, "#eab694", 2, -92, 11, 12);
  path(ctx, "#17131a", "M-11 -92 Q-10 -110 4 -107 Q15 -104 13 -94 Q2 -103 -5 -94 L-7 -72 Z");
  dot(ctx, "#241410", 6, -92, 1.6);
  line(ctx, "#a82c3c", 2.2, "M5 -85 Q8 -83 11 -86");
  ctx.restore();
}

/** A flapping bat; scenery and pickup. */
export function drawBat(ctx: Ctx, x: number, y: number, size: number, flap: number, color: string): void {
  const f = Math.sin(flap) * 6;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  path(ctx, color, `M0 -4 Q-9 ${-12 - f} -20 ${-6 - f} Q-15 ${-3 - f / 2} -14 3 Q-9 0 -5 4 L0 2 L5 4 Q9 0 14 3 Q15 ${-3 - f / 2} 20 ${-6 - f} Q9 ${-12 - f} 0 -4 Z`);
  path(ctx, color, "M-4 -3 L-4 -10 L-1 -6 L1 -6 L4 -10 L4 -3 Q0 6 -4 -3 Z");
  ctx.restore();
}

/** A spider web hanging from the top left corner of the view. */
export function drawWeb(ctx: Ctx, x: number, y: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "rgba(255,255,255,.32)";
  ctx.lineWidth = 1.2;
  const angles = [0, 0.32, 0.65, 0.95, 1.25, Math.PI / 2];
  ctx.beginPath();
  for (const a of angles) {
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 170, Math.sin(a) * 170);
  }
  for (const r of [40, 75, 112, 150]) {
    angles.forEach((a, i) => {
      if (!i) ctx.moveTo(r, 0);
      else {
        const mid = (a + angles[i - 1]) / 2;
        ctx.quadraticCurveTo(Math.cos(mid) * r * 0.86, Math.sin(mid) * r * 0.86, Math.cos(a) * r, Math.sin(a) * r);
      }
    });
  }
  ctx.stroke();
  ctx.restore();
}

function spark(ctx: Ctx, color: string, r: number): void {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-1.3, -r, 2.6, r);
  }
  ctx.restore();
}

export function drawPickup(ctx: Ctx, kind: PickupKind, x: number, y: number, t: number): void {
  ctx.save();
  ctx.translate(x, y + (kind === "communism" ? 0 : Math.sin(t * 3 + x) * 3));
  if (kind === "token") {
    ctx.scale(Math.abs(Math.cos(t * 2.5 + x)) * 0.6 + 0.4, 1);
    dot(ctx, "#d97757", 0, 0, 11);
    spark(ctx, "#fff3e6", 8);
    ctx.restore();
    return;
  }
  dot(ctx, kind === "communism" ? `rgba(255,60,60,${0.3 + 0.15 * Math.sin(t * 6)})` : "rgba(255,255,255,.22)", 0, 0, 22);
  if (kind === "monster") {
    path(ctx, "#f7f8fa", "M-8 -15 h16 v30 h-16 Z");
    path(ctx, "#b9c2cc", "M-8 -15 h16 v4 h-16 Z M-8 11 h16 v4 h-16 Z");
    path(ctx, "#2f8fd8", "M2 -9 L-5 2 L0 2 L-2 9 L6 -2 L1 -2 Z");
  } else if (kind === "asada") {
    path(ctx, "#8a3b22", "M-15 -6 Q-2 -16 12 -9 Q19 4 4 11 Q-14 14 -15 -6 Z");
    line(ctx, "#3d160b", 3, "M-8 -8 L-2 8 M0 -10 L6 7 M8 -8 L12 3");
    dot(ctx, "#f4e3c4", -10, 3, 4, 3);
  } else if (kind === "rosary") {
    ctx.fillStyle = "#7a4a2a";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      dot(ctx, "#8a5a32", Math.cos(a) * 9, -5 + Math.sin(a) * 9, 2.6);
    }
    line(ctx, "#ffd166", 3, "M0 4 L0 17 M-4 9 L4 9");
  } else if (kind === "cross") {
    path(ctx, "#ffd166", "M-3 -16 h6 v9 h9 v6 h-9 v17 h-6 v-17 h-9 v-6 h9 Z");
  } else if (kind === "weight") {
    path(ctx, "#8b909c", "M-14 -2 h28 v4 h-28 Z");
    path(ctx, "#1b1d23", "M-16 -10 h6 v20 h-6 Z M10 -10 h6 v20 h-6 Z M-10 -7 h4 v14 h-4 Z M6 -7 h4 v14 h-4 Z");
  } else if (kind === "bible") {
    path(ctx, "#5a2e1a", "M-12 -15 h24 v30 h-24 Z");
    path(ctx, "#f4ead2", "M-9 11 h19 v3 h-19 Z");
    path(ctx, "#ffd166", "M-2 -10 h4 v5 h5 v4 h-5 v11 h-4 v-11 h-5 v-4 h5 Z");
  } else if (kind === "book") {
    path(ctx, "#2f6fd0", "M-13 6 h26 v7 h-26 Z");
    path(ctx, "#e8485a", "M-11 -2 h24 v7 h-24 Z");
    path(ctx, "#3fae6a", "M-13 -10 h22 v7 h-22 Z");
    path(ctx, "#fff", "M-10 -8 h16 v2 h-16 Z M-8 0 h18 v2 h-18 Z M-10 8 h20 v2 h-20 Z");
  } else if (kind === "bat") {
    drawBat(ctx, 0, 0, 1, t * 9, "#141026");
  } else if (kind === "spider") {
    line(ctx, "#fff", 1.2, "M0 -30 L0 -6");
    line(ctx, "#16121c", 2.4, "M-3 0 L-13 -9 L-16 -1 M-3 3 L-15 3 L-18 11 M3 0 L13 -9 L16 -1 M3 3 L15 3 L18 11");
    dot(ctx, "#16121c", 0, 3, 7, 8);
    dot(ctx, "#16121c", 0, -5, 4);
    dot(ctx, "#e8485a", 0, 3, 2.4, 3.6);
  } else if (kind === "guitar") {
    ctx.rotate(0.6);
    path(ctx, "#4a2f1a", "M-2 -18 h4 v18 h-4 Z M-4 -21 h8 v6 h-8 Z");
    dot(ctx, "#2f5fd0", 0, 7, 9, 10);
    dot(ctx, "#2f5fd0", 0, -1, 6);
    dot(ctx, "#111", 0, 7, 3);
  } else {
    ctx.fillStyle = kind === "money" ? "#57e07c" : kind === "communism" ? "#ff3b30" : "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${kind === "math" ? 19 : 30}px Archivo, "Segoe UI Symbol", sans-serif`;
    ctx.fillText(kind === "money" ? "$" : kind === "communism" ? "☭" : "∫πΣ", 0, 1);
  }
  ctx.restore();
}
