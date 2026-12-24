/** Skins are runtime recolors of the single hero illustration. */

type Rgb = [number, number, number];

export interface Skin {
  id: string;
  name: string;
  /** Total runes (best score per level, summed) needed to unlock. */
  cost: number;
  hoodie?: Rgb;
  jeans?: Rgb;
  shoes?: Rgb;
  lenses?: Rgb;
}

export const SKINS: Skin[] = [
  { id: "original", name: "Original", cost: 0 },
  { id: "valiente", name: "Valiente", cost: 4, hoodie: [190, 40, 45], jeans: [45, 45, 55], shoes: [200, 40, 45] },
  { id: "bosque", name: "Centinela", cost: 8, hoodie: [70, 120, 75], jeans: [95, 80, 55], shoes: [60, 100, 60], lenses: [80, 220, 120] },
  { id: "noche", name: "Vigilia", cost: 12, hoodie: [45, 45, 55], jeans: [30, 30, 38], shoes: [70, 70, 85], lenses: [180, 120, 255] },
  { id: "rey", name: "Cristo Rey", cost: 18, hoodie: [245, 240, 225], jeans: [120, 30, 50], shoes: [215, 165, 40], lenses: [255, 200, 60] },
  { id: "armadura", name: "Armadura de Dios", cost: 26, hoodie: [210, 170, 70], jeans: [90, 105, 125], shoes: [170, 130, 50], lenses: [255, 120, 60] },
];

/** Outlines of both sneakers in source-image pixels, so jeans cuffs stay jeans. */
const SHOE_OUTLINES: [number, number][][] = [
  [[0, 725], [75, 725], [72, 760], [95, 790], [115, 805], [115, 916], [0, 916]],
  [[285, 785], [345, 748], [358, 752], [352, 780], [390, 792], [415, 785], [485, 885], [485, 916], [285, 916]],
];

/** Ray-casting point-in-polygon test. */
function isInside(x: number, y: number, outline: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [xi, yi] = outline[i];
    const [xj, yj] = outline[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Classify a pixel of the 720x916 source art into a recolorable garment. */
function garmentAt(x: number, y: number, r: number, g: number, b: number): keyof Skin | null {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const blue = b > r + 25 && b >= g;
  if (blue && y < 180 && x > 500) return "lenses";
  if (blue && SHOE_OUTLINES.some((outline) => isInside(x, y, outline))) return "shoes";
  if (blue && y > 370) return "jeans";
  const grey = max - min < 30 && max > 55 && max < 245;
  // The hair and face box is excluded so only the hoodie changes color.
  const head = x > 485 && x < 660 && y < 180;
  if (grey && y < 500 && !head) return "hoodie";
  return null;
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
    const color = part ? (skin[part] as Rgb | undefined) : undefined;
    if (!color) continue;
    // Keep the original shading: scale the new color by the old luminance.
    const lum = 0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2];
    const mid = part === "hoodie" ? 165 : part === "lenses" ? 110 : 65;
    const k = lum / mid;
    for (let c = 0; c < 3; c++) px[i + c] = Math.min(255, color[c] * k);
  }
  ctx.putImageData(data, 0, 0);
  return canvas;
}
