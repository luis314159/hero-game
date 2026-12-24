/** Small particle bursts for jumps, runes, falls and the finish. */
export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

const COLORS = {
  dust: ["#ffffffcc", "#d9cdb8cc"],
  rune: ["#19b8f5", "#e8fbff", "#7fe3ff"],
  fall: ["#ff5a4f", "#ffb14f"],
};

export function burst(list: Particle[], kind: keyof typeof COLORS, x: number, y: number, count: number): void {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = kind === "dust" ? 40 + Math.random() * 60 : 90 + Math.random() * 190;
    list.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed * (kind === "dust" ? 0.3 : 1),
      life: 0.35 + Math.random() * 0.35,
      color: COLORS[kind][i % COLORS[kind].length],
      size: 2 + Math.random() * 4,
    });
  }
}

export function drawParticles(ctx: CanvasRenderingContext2D, list: Particle[], dt: number, camX: number, camY: number): void {
  for (let i = list.length - 1; i >= 0; i--) {
    const q = list[i];
    q.life -= dt;
    if (q.life <= 0) {
      list.splice(i, 1);
      continue;
    }
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.vy += 260 * dt;
    ctx.globalAlpha = Math.min(1, q.life * 3);
    ctx.fillStyle = q.color;
    ctx.fillRect(q.x - camX - q.size / 2, q.y - camY - q.size / 2, q.size, q.size);
  }
  ctx.globalAlpha = 1;
}
