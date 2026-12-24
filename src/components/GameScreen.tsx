/** Runs the game loop for one level and renders HUD, pause and touch controls. */
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { playSound } from "../game/audio";
import { createWorld, step } from "../game/physics";
import { drawWorld, type Camera } from "../game/render";
import type { Level } from "../game/types";

export interface Result {
  runes: number;
  seconds: number;
  falls: number;
}

interface Props {
  level: Level;
  hero: HTMLCanvasElement | null;
  isLast: boolean;
  onWin: (result: Result) => void;
  onExit: () => void;
}

type Key = "left" | "right" | "jump";

const KEY_MAP: Record<string, Key> = {
  arrowleft: "left", a: "left", arrowright: "right", d: "right", arrowup: "jump", w: "jump", " ": "jump",
};

export function GameScreen({ level, hero, isLast, onWin, onExit }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const input = useRef({ left: false, right: false, jump: false, jumpPressed: false });
  const pausedRef = useRef(false);
  const mutedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [runes, setRunes] = useState(0);
  const [attempt, setAttempt] = useState(0);

  const press = useCallback((key: Key, down: boolean) => {
    if (key === "jump" && down && !input.current.jump) input.current.jumpPressed = true;
    input.current[key] = down;
  }, []);

  const pause = useCallback((value: boolean) => {
    pausedRef.current = value;
    setPaused(value);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const name = e.key.toLowerCase();
      const down = e.type === "keydown";
      if (name in KEY_MAP) {
        e.preventDefault();
        press(KEY_MAP[name], down);
      } else if (down && (name === "p" || name === "escape")) {
        pause(!pausedRef.current);
      }
    };
    const onBlur = () => {
      input.current = { left: false, right: false, jump: false, jumpPressed: false };
      pause(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      window.removeEventListener("blur", onBlur);
    };
  }, [press, pause]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const world = createWorld(level);
    const cam: Camera = { x: 0, y: 0, viewW: 960, viewH: 540 };
    let last = performance.now();
    let frame = 0;
    let scale = 1;
    setRunes(0);

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      scale = Math.max(width / height >= 1.15 ? height / 540 : width / 640, width / 1180) * dpr;
      cam.viewW = canvas.width / scale;
      cam.viewH = canvas.height / scale;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const loop = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (!pausedRef.current) {
        const events = step(world, input.current, dt);
        input.current.jumpPressed = false;
        for (const event of events) {
          if (!mutedRef.current) playSound(event);
          if (event === "rune") setRunes(world.collected.size);
        }
        if (world.done) {
          onWin({ runes: world.collected.size, seconds: Math.floor(world.time), falls: world.falls });
          return;
        }
      }
      // Smooth camera that looks slightly ahead of the hero.
      const p = world.player;
      const targetX = p.x - cam.viewW * 0.42 + p.facing * 46;
      cam.x += (Math.max(0, Math.min(level.width - cam.viewW, targetX)) - cam.x) * Math.min(1, dt * 5.5);
      const targetY = Math.max(540 - cam.viewH, Math.min(40, 620 - cam.viewH, p.y - cam.viewH * 0.5));
      cam.y += (targetY - cam.y) * Math.min(1, dt * 4);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawWorld(ctx, world, cam, hero, isLast);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [level, hero, isLast, onWin, attempt]);

  const touch = (key: Key) => ({
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      press(key, true);
    },
    onPointerUp: () => press(key, false),
    onPointerCancel: () => press(key, false),
  });

  return (
    <div className="stage">
      <canvas ref={canvasRef} aria-label={level.name} />
      <header className="hud">
        <span className="pill">◆ {runes} / {level.runes.length}</span>
        <span className="pill title">{level.id}. {level.name}</span>
        <button
          className="icon"
          aria-label="Sonido"
          onClick={(e) => {
            mutedRef.current = !muted;
            setMuted(!muted);
            e.currentTarget.blur();
          }}
        >
          {muted ? "🔇" : "🔊"}
        </button>
        <button className="icon" aria-label="Pausa" onClick={() => pause(true)}>⏸</button>
      </header>
      <div className="touch">
        <div>
          <button {...touch("left")} aria-label="Izquierda">◀</button>
          <button {...touch("right")} aria-label="Derecha">▶</button>
        </div>
        <button className="jump" {...touch("jump")}>SALTA</button>
      </div>
      {paused && (
        <div className="modal">
          <div className="card">
            <h2>Pausa</h2>
            <p>{level.verse}</p>
            <button className="big" onClick={() => pause(false)}>Seguir</button>
            <button className="ghost" onClick={() => { pause(false); setAttempt(attempt + 1); }}>Reiniciar</button>
            <button className="ghost" onClick={onExit}>Menú</button>
          </div>
        </div>
      )}
    </div>
  );
}
