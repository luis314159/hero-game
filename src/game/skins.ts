/** Skins repaint the single hero illustration at runtime and add accessories. */

type Rgb = [number, number, number];

export interface Skin {
  id: string;
  name: string;
  /** Total runes (best score per level, summed) needed to unlock. */
  cost: number;
  blurb?: string;
  hoodie?: Rgb;
  jeans?: Rgb;
  shoes?: Rgb;
  lenses?: Rgb;
  /** Covers the torso with a shirt. */
  shirt?: Rgb;
  cap?: string;
  tie?: string;
  guitar?: string;
  /** Tectonik crest and neon wristband. */
  crest?: string;
}

export const SKINS: Skin[] = [
  { id: "original", name: "Original", cost: 0, blurb: "El de siempre" },
  { id: "cumbre", name: "Cumbre", cost: 0, blurb: "Gorra roja y sierra", shirt: [238, 238, 236], hoodie: [238, 238, 236], jeans: [34, 34, 46], shoes: [40, 44, 66], cap: "#8c1f33", lenses: [215, 225, 235] },
  { id: "gym", name: "Día de gym", cost: 4, blurb: "Playera y jogger gris", shirt: [232, 232, 232], hoodie: [60, 62, 70], jeans: [150, 152, 158], shoes: [45, 45, 50] },
  { id: "escenario", name: "Escenario", cost: 10, blurb: "Con la guitarra", shirt: [44, 110, 205], hoodie: [36, 38, 50], jeans: [32, 32, 40], shoes: [30, 26, 24], guitar: "#14151c" },
  { id: "pro", name: "Profesional", cost: 18, blurb: "Saco gris", shirt: [245, 246, 248], hoodie: [160, 164, 172], jeans: [46, 52, 70], shoes: [110, 68, 40], lenses: [90, 100, 115] },
  { id: "graduado", name: "Graduado", cost: 28, blurb: "Traje y corbata", shirt: [240, 242, 245], hoodie: [28, 29, 36], jeans: [28, 29, 36], shoes: [22, 20, 20], tie: "#15161d" },
  { id: "tectonik", name: "Tectonik", cost: 14, blurb: "Electro 2008", shirt: [30, 30, 36], hoodie: [40, 235, 190], jeans: [40, 38, 52], shoes: [240, 60, 200], lenses: [255, 70, 210], crest: "#ff3fc4" },
  { id: "valiente", name: "Valiente", cost: 36, hoodie: [190, 40, 45], jeans: [45, 45, 55], shoes: [200, 40, 45] },
  { id: "bosque", name: "Centinela", cost: 42, hoodie: [70, 120, 75], jeans: [95, 80, 55], shoes: [60, 100, 60], lenses: [80, 220, 120] },
  { id: "rey", name: "Cristo Rey", cost: 50, hoodie: [245, 240, 225], jeans: [120, 30, 50], shoes: [215, 165, 40], lenses: [255, 200, 60] },
  { id: "armadura", name: "Armadura de Dios", cost: 58, shirt: [190, 195, 205], hoodie: [210, 170, 70], jeans: [90, 105, 125], shoes: [170, 130, 50], lenses: [255, 120, 60] },
];

type Outline = [number, number][];

/** Outlines of both sneakers in source-image pixels, so jeans cuffs stay jeans. */
const SHOE_OUTLINES: Outline[] = [
  [[0, 725], [75, 725], [72, 760], [95, 790], [115, 805], [115, 916], [0, 916]],
  [[285, 785], [345, 748], [358, 752], [352, 780], [390, 792], [415, 785], [485, 885], [485, 916], [285, 916]],
];

/** Chest and stomach, below the chin. */
const TORSO: Outline = [[450, 140], [492, 150], [505, 188], [562, 196], [592, 260], [585, 350], [545, 435], [490, 485], [300, 440], [310, 340], [390, 230]];

/** Ray-casting point-in-polygon test. */
function isInside(x: number, y: number, outline: Outline): boolean {
  let inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [xi, yi] = outline[i];
    const [xj, yj] = outline[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

type Garment = "hoodie" | "jeans" | "shoes" | "lenses" | "shirt";

/** Classify a pixel of the 720x916 source art into a recolorable garment. */
function garmentAt(x: number, y: number, r: number, g: number, b: number): Garment | null {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const blue = b > r + 25 && b >= g;
  if (blue && y < 180 && x > 500) return "lenses";
  if (blue && SHOE_OUTLINES.some((outline) => isInside(x, y, outline))) return "shoes";
  if (blue && y > 370) return "jeans";
  const skin = r > 90 && r > g + 15 && g >= b;
  if (skin && isInside(x, y, TORSO)) return "shirt";
  const grey = max - min < 30 && max > 55 && max < 245;
  // The hair and face box is excluded so only the hoodie changes color.
  const head = x > 485 && x < 660 && y < 180;
  if (grey && y < 500 && !head) return "hoodie";
  return null;
}

/** Electric guitar slung across the back; drawn behind the body. */
function drawGuitar(ctx: CanvasRenderingContext2D, color: string): void {
  ctx.save();
  ctx.globalCompositeOperation = "destination-over";
  ctx.translate(196, 330);
  ctx.rotate(-0.72);
  ctx.fillStyle = "#e9edf5";
  ctx.fillRect(-10, -230, 4, 170);
  ctx.fillStyle = "#3a2618";
  ctx.fillRect(-16, -235, 32, 210);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(-30, -285, 52, 62, 14);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 70, 88, 112, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#7d86ff";
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.restore();
}

function drawCap(ctx: CanvasRenderingContext2D, color: string): void {
  ctx.fillStyle = color;
  ctx.strokeStyle = "#1d0a0e";
  ctx.lineWidth = 3;
  const cap = new Path2D("M476 78 C470 22 512 4 560 6 C604 8 632 34 634 66 L632 74 C584 60 528 62 476 78 Z");
  const brim = new Path2D("M584 60 C628 52 672 64 690 82 C662 84 626 76 590 76 Z");
  for (const part of [cap, brim]) {
    ctx.fill(part);
    ctx.stroke(part);
  }
}

function drawTie(ctx: CanvasRenderingContext2D, color: string): void {
  ctx.fillStyle = color;
  ctx.fill(new Path2D("M512 190 L540 194 L534 214 L546 330 L522 372 L508 326 L520 213 Z"));
}

function drawCrest(ctx: CanvasRenderingContext2D, color: string): void {
  ctx.fillStyle = color;
  ctx.fill(new Path2D("M492 52 L482 6 L520 30 L532 0 L556 24 L580 0 L588 28 L622 12 L606 52 C570 36 530 36 492 52 Z"));
}

/** Return a canvas with the hero painted in the given skin. */
export function paintSkin(image: HTMLImageElement, skin: Skin): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0);
  if (skin.id === "original") return canvas;

  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const px = data.data;
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] === 0) continue;
    const x = (i / 4) % canvas.width;
    const y = Math.floor(i / 4 / canvas.width);
    const part = garmentAt(x, y, px[i], px[i + 1], px[i + 2]);
    const color = part ? skin[part] : undefined;
    if (!color) continue;
    // Keep the original shading: scale the new color by the old luminance.
    const lum = 0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2];
    const mid = { hoodie: 165, lenses: 110, shirt: 140, jeans: 65, shoes: 65 }[part!];
    // A shirt is smoother than the muscles under it.
    const k = part === "shirt" ? 0.6 + 0.4 * (lum / mid) : lum / mid;
    for (let c = 0; c < 3; c++) px[i + c] = Math.min(255, color[c] * k);
  }
  ctx.putImageData(data, 0, 0);
  if (skin.tie) drawTie(ctx, skin.tie);
  if (skin.cap) drawCap(ctx, skin.cap);
  if (skin.guitar) drawGuitar(ctx, skin.guitar);
  if (skin.crest) drawCrest(ctx, skin.crest);
  return canvas;
}
