/** The ending: everyone celebrating together, drawn live. */
import { useEffect, useRef } from "react";
import { drawAlien, drawHeart, drawUfo } from "../game/characters";
import { drawAdela, drawFany, nameTag } from "../game/people";
import { drawDog } from "../game/friends";
import { PACK } from "../game/render";

const W = 960;
const H = 420;
const FLOOR = 370;

export function Party({ hero }: { hero: HTMLCanvasElement | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const t = (now - start) / 1000;
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#0b1030");
      sky.addColorStop(1, "#4a2a6b");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Fireworks.
      for (let i = 0; i < 6; i++) {
        const age = (t * 0.7 + i / 6) % 1;
        const round = Math.floor(t * 0.7 + i / 6);
        const x = 80 + ((i * 317 + round * 191) % (W - 160));
        const y = 50 + ((i * 83 + round * 47) % 110);
        ctx.globalAlpha = 1 - age;
        ctx.fillStyle = `hsl(${(i * 61 + round * 97) % 360}, 95%, 65%)`;
        for (let k = 0; k < 18; k++) {
          const a = (k / 18) * Math.PI * 2;
          const r = 14 + Math.sqrt(age) * 78;
          ctx.beginPath();
          ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r + age * age * 40, 3.2 * (1 - age) + 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Friendly visitors.
      const ufoX = W / 2 + Math.sin(t * 0.6) * 340;
      const ufoY = 70 + Math.sin(t * 2) * 12;
      drawUfo(ctx, ufoX, ufoY, t);
      drawAlien(ctx, ufoX, ufoY - 34 - Math.abs(Math.sin(t * 5)) * 10, t);

      ctx.fillStyle = "#2f7d4a";
      ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = "#56b46b";
      ctx.fillRect(0, FLOOR, W, 8);

      const jump = (offset: number, height: number) => Math.abs(Math.sin(t * 4.2 + offset)) * height;
      const person = (x: number, offset: number, draw: () => void) => {
        ctx.save();
        ctx.translate(x, FLOOR - jump(offset, 26));
        ctx.scale(1.5, 1.5);
        draw();
        ctx.restore();
      };
      person(340, 1.1, () => drawFany(ctx, 0, 0, 0, 1, t));
      person(640, 2.2, () => drawAdela(ctx, 0, 0, t, -1));
      nameTag(ctx, "Fany", 340, FLOOR + 40);
      nameTag(ctx, "Adela", 640, FLOOR + 40);

      if (hero) {
        const height = 215;
        const width = height * (hero.width / hero.height);
        ctx.save();
        ctx.translate(W / 2, FLOOR - jump(0, 34));
        ctx.rotate(Math.sin(t * 4.2) * 0.07);
        ctx.drawImage(hero, -width / 2, -height, width, height);
        ctx.restore();
      }

      PACK.forEach((name, i) => {
        const left = i < 2;
        const x = [90, 210, 750, 870][i];
        ctx.save();
        ctx.translate(x, FLOOR + 14 - jump(i * 0.9, 40));
        ctx.scale(1.35, 1.35);
        drawDog(ctx, name, 0, 0, t * 9 + i, left ? 1 : -1);
        ctx.restore();
        ctx.fillStyle = "#fff";
        ctx.font = "800 15px Archivo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(name, x, FLOOR + 40);
      });

      for (let i = 0; i < 7; i++) {
        const rise = (t * 0.35 + i / 7) % 1;
        drawHeart(ctx, 300 + i * 62 + Math.sin(t * 2 + i) * 12, FLOOR - 120 - rise * 170, 17 * (1 - rise * 0.6));
      }

      // Confetti.
      for (let i = 0; i < 90; i++) {
        const y = (i * 53 + t * (60 + (i % 5) * 18)) % H;
        const x = (i * 137) % W + Math.sin(t * 3 + i) * 10;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(t * 4 + i);
        ctx.fillStyle = `hsl(${(i * 47) % 360}, 90%, 62%)`;
        ctx.fillRect(-4, -2, 8, 4);
        ctx.restore();
      }

      ctx.fillStyle = "#ffd166";
      ctx.font = "900 44px Archivo, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("¡FIESTA!", W / 2, 58 + Math.sin(t * 5) * 4);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [hero]);

  return <canvas ref={ref} className="party" width={W} height={H} role="img" aria-label="Todos festejando: Luis, Fany, Adela y los perros" />;
}
