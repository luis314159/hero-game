/** Outfits for Fany and Adela. Each girl keeps whichever one is chosen, everywhere. */
export type Girl = "fany" | "adela";
export type Outfits = Partial<Record<Girl, string>>;

export interface Look {
  id: string;
  name: string;
  blurb: string;
  /** Sprite while running. */
  run: string;
  /** Sprite while celebrating, waiting or talking. */
  party: string;
}

const same = (id: string, name: string, sprite: string, blurb = "Siempre así"): Look => ({ id, name, blurb, run: sprite, party: sprite });

/** The first one is the default. */
export const LOOKS: Record<Girl, Look[]> = {
  fany: [
    same("cachucha", "Cachucha", "fany", "Siempre, también al festejar"),
    same("roja", "Chamarra roja", "fany-roja"),
    same("rosa", "Chamarra rosa", "fany-rosa"),
    same("navidad", "Navideño", "fany-fiesta"),
    { id: "mix", name: "Cachucha y navideño", blurb: "Navideño solo al festejar", run: "fany", party: "fany-fiesta" },
  ],
  adela: [
    same("marino", "Azul marino", "adela"),
    same("roja", "Blusa roja", "adela-roja"),
    same("verde", "Blusa verde", "adela-verde"),
    same("abrigo", "Abrigo gris", "adela-fiesta"),
    { id: "mix", name: "Marino y abrigo", blurb: "Abrigo solo al festejar", run: "adela", party: "adela-fiesta" },
  ],
};

let chosen: Outfits = {};

export function setOutfits(outfits: Outfits = {}): void {
  chosen = outfits;
}

export const lookOf = (girl: Girl): Look => LOOKS[girl].find((l) => l.id === chosen[girl]) ?? LOOKS[girl][0];
