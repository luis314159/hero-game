/** Runs the game loop for one level and renders HUD, intro card, pause and touch controls. */
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { playSound, startMusic } from "../game/audio";
import { Brand } from "./Brand";
import { Scene } from "./Scene";
import { STORY } from "../game/story";
import { shortName, type Character } from "../game/cast";
import { burst, drawParticles, type Particle } from "../game/fx";
import { MAX_HEARTS, createWorld, step, taskCount } from "../game/physics";
import { PICKUP_TEXT } from "../game/pickups";
import { drawWorld, type Camera } from "../game/render";
import { clock } from "../game/storage";
import type { Level } from "../game/types";
import { LEVELS } from "../game/levels";

export interface Result {
  runes: number;
  seconds: number;
  falls: number;
  tokens: number;
}

interface Props {
  level: Level;
  hero: HTMLCanvasElement | null;
  isLast: boolean;
  character: Character;
  onWin: (result: Result) => void;
  onExit: () => void;
}

type Key = "left" | "right" | "jump";

const TOUCH = window.matchMedia("(pointer: coarse)").matches;
/** Testing only: ?jugar skips the intro card on this computer. */
const SKIP_INTRO = location.hostname === "localhost" && new URLSearchParams(location.search).has("jugar");

const pick = (list: string[]): string => list[Math.floor(Math.random() * list.length)];
const CHEERS = ["¡Eso!", "¡Ándale!", "¡Fierro, pariente!", "¡Amén!", "¡Qué nivel!", "¡Así se hace!"];
const PICKUPS_UP = ["¡Arriba, que sí se puede!", "Caer es de humanos, levantarse es de héroes.", "¡Otra vez, sin rajarse!", "Fany dice: ¡tú puedes! ❤", "La mensa se está riendo… demuéstrale."];

const KEY_MAP: Record<string, Key> = {
  arrowleft: "left", a: "left", arrowright: "right", d: "right", arrowup: "jump", w: "jump", " ": "jump",
};

export function GameScreen({ level, hero, isLast, character, onWin, onExit }: Props) {
  const dogName = level.dog && (level.dog.name === character ? shortName("luis") : level.dog.name);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const input = useRef({ left: false, right: false, jump: false, jumpPressed: false });
  const pausedRef = useRef(false);
  const readyRef = useRef(SKIP_INTRO);
  const mutedRef = useRef(false);
  const [ready, setReady] = useState(SKIP_INTRO);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [runes, setRunes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [progress, setProgress] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [tokens, setTokens] = useState(0);
  const [toast, setToast] = useState({ text: "", id: 0 });
  const number = LEVELS.indexOf(level) + 1;
  const [told, setTold] = useState(SKIP_INTRO);
  const face = useMemo(() => hero?.toDataURL() ?? "", [hero]);
  const listen = useCallback(() => setTold(true), []);

  const start = useCallback(() => {
    // Phones: use the whole screen where the browser allows it (Android; iPhone ignores it).
    if (window.matchMedia("(pointer: coarse)").matches) {
      document.documentElement.requestFullscreen?.().catch(() => undefined);
    }
    readyRef.current = true;
    setReady(true);
  }, []);

  const press = useCallback((key: Key, down: boolean) => {
    if (down && !readyRef.current) start();
    if (key === "jump" && down && !input.current.jump) input.current.jumpPressed = true;
    input.current[key] = down;
  }, [start]);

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

  useEffect(() => startMusic(level.id, () => mutedRef.current || pausedRef.current || !readyRef.current), [level]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const world = createWorld(level);
    const cam: Camera = { x: 0, y: 0, viewW: 960, viewH: 540 };
    const particles: Particle[] = [];
    let last = performance.now();
    let frame = 0;
    let scale = 1;
    let shake = 0;
    let halfway = false;
    setRunes(0);
    setSeconds(0);
    setTokens(0);
    setHearts(MAX_HEARTS);
    const say = (text: string) => setToast((old) => ({ text, id: old.id + 1 }));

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
      const dt = Math.max(0, Math.min(0.033, (now - last) / 1000));
      last = now;
      const p = world.player;
      const running = readyRef.current && !pausedRef.current;
      if (running) {
        const at = { x: p.x + p.w / 2, y: p.y + p.h };
        const events = step(world, input.current, dt);
        input.current.jumpPressed = false;
        for (const event of events) {
          if (!mutedRef.current) playSound(event);
          if (event === "rune") {
            setRunes(world.collected.size);
            burst(particles, "rune", p.x + p.w / 2, p.y + p.h / 2, 18);
            say(world.collected.size === level.runes.length ? "✨ ¡TODAS las runas! ✨" : pick(CHEERS));
          }
          if (event === "jump" || event === "land" || event === "spring") burst(particles, "dust", at.x, at.y, 9);
          if (event === "pickup" && world.last) {
            if (world.last !== "token") say(PICKUP_TEXT[world.last]);
            burst(particles, "rune", p.x + p.w / 2, p.y + p.h / 2, world.last === "token" ? 5 : 14);
          }
          if (event === "hurt") {
            shake = 0.3;
            say(level.flying ? "¡Choque!" : world.last === "communism" ? PICKUP_TEXT.communism : "¡El escudo te salvó!");
          }
          if (event === "portal") say(level.portals![world.portal].say);
          if (event === "task") {
            say((level.digs ?? level.orders)![world.task].text);
            burst(particles, "rune", at.x, at.y - 30, 20);
          }
          if (event === "size") {
            say(world.size > 1 ? "¡SOY ENORMEEE! 🌮" : world.size < 1 ? "Ay, qué chiquito… ☕" : "Talla normal 💧");
            burst(particles, "dust", at.x, at.y, 16);
          }
          if (event === "smash") {
            shake = 0.45;
            burst(particles, "fall", at.x, at.y - 60, 34);
            say(pick(["¡CRASH!", "¡Con permiso!", "¡Yo lo pago!"]));
          }
          if (event === "cannon") {
            shake = 0.2;
            burst(particles, "dust", at.x, at.y, 16);
          }
          if (event === "pinata") {
            burst(particles, "rune", p.x + p.w / 2, p.y - 10, 40);
            say(pick(["¡Dale, dale, dale! 🪅", "¡Dulces! +8 tokens", "¡No pierdas el tino!"]));
          }
          if (event === "jump" && level.dark && !mutedRef.current) playSound("dog");
          if (event === "stomp") {
            burst(particles, "dust", at.x, at.y, 14);
            say(level.fight && world.bossRest > 0 ? `¡Toma! Le quedan ${world.bossHp}` : "¡Aplastado!");
          }
          if (event === "boss") {
            shake = 0.6;
            burst(particles, "fall", at.x, at.y, 40);
            say("¡Lo venciste! Se abrió el paso 💥");
          }
          if (event === "memory") {
            const memory = level.memories![world.memory - 1];
            say(`${memory.icon} ${memory.text}`);
          }
          if (event === "dog" && level.dog) say(`¡Encontraste a ${dogName}! Vida completa`);
          if (event === "fall" && level.clock && world.clock === level.clock && taskCount(level) > 0) {
            shake = 0.35;
            say("⏳ ¡Otra vez desde el principio, jefa!");
          } else if (event === "fall") {
            say(level.calm ? "¡Splash! 💦 Está fresquita" : pick(PICKUPS_UP));
            shake = 0.35;
            burst(particles, "fall", p.x + p.w / 2, p.y + p.h / 2, 22);
          }
        }
        if (world.done) {
          onWin({ runes: world.collected.size, seconds: Math.floor(world.time), falls: world.falls, tokens: world.tokens });
          return;
        }
        setSeconds(Math.floor(world.time));
        setHearts(world.hearts);
        setTokens(world.tokens);
        if (!halfway && !level.calm && p.x > level.flagX / 2) {
          halfway = true;
          say("¡Vas a la mitad! 🔥");
        }
        setProgress(Math.round(Math.min(1, p.x / level.flagX) * 100));
      }
      // Smooth camera that looks slightly ahead of the hero.
      const targetX = p.x - cam.viewW * (level.drive ? 0.26 : 0.42) + p.facing * 46;
      cam.x += (Math.max(0, Math.min(level.width - cam.viewW, targetX)) - cam.x) * Math.min(1, dt * (level.drive ? 9 : 5.5));
      const tall = cam.viewH > cam.viewW;
      const targetY = tall
        ? Math.min(p.y - cam.viewH * 0.45, 462 - cam.viewH * 0.66)
        : TOUCH
          ? // Phone held sideways: keep the ground above the buttons.
            Math.min(p.y - cam.viewH * 0.3, 462 - cam.viewH * 0.62)
          : Math.max(540 - cam.viewH, Math.min(40, 620 - cam.viewH, p.y - cam.viewH * 0.5));
      cam.y += (targetY - cam.y) * Math.min(1, dt * 4);
      shake = Math.max(0, shake - dt);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.save();
      ctx.translate((Math.random() - 0.5) * shake * 30, (Math.random() - 0.5) * shake * 30);
      drawWorld(ctx, world, cam, hero, isLast, character);
      drawParticles(ctx, particles, running ? dt : 0, cam.x, cam.y);
      ctx.restore();
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [level, hero, isLast, onWin, attempt, character, dogName]);

  const touch = (key: Key) => ({
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      press(key, true);
    },
    onPointerUp: () => press(key, false),
    onPointerCancel: () => press(key, false),
  });

  return (
    <div className="stage" onContextMenu={(e) => e.preventDefault()}>
      <canvas ref={canvasRef} aria-label={level.name} />
      <header className="hud">
        <span className="pill">◆ {runes} / {level.runes.length}</span>
        <span className="pill hearts" aria-label={`${hearts} vidas`}>{"❤".repeat(hearts)}</span>
        <span className="pill">✳ {tokens}</span>
        <span className="pill time">⏱ {clock(seconds)}</span>
        <span className="pill title">{number}. {level.name}</span>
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
      <div className="track"><i style={{ width: `${progress}%` }} /></div>
      {toast.id > 0 && <div key={toast.id} className="toast">{toast.text}</div>}
      <span className="watermark">Luis Almazán</span>
      <div className="touch">
        <div>
          <button {...touch("left")} aria-label="Izquierda">◀</button>
          <button {...touch("right")} aria-label="Derecha">▶</button>
        </div>
        <button className="jump" {...touch("jump")}>{level.cannons ? "¡PUM!" : level.dark ? "GUAU" : level.flip ? "VOLTEA" : level.swim ? "NADA" : "SALTA"}</button>
      </div>
      {!ready && !paused && !told && (
        <Scene
          lines={STORY[level.id].intro}
          luis={face}
          title={`Misión ${number}: ${level.name}`}
          background={`linear-gradient(170deg, ${level.theme.sky[0]}, ${level.theme.sky[1]} 60%, ${level.theme.soil})`}
          onDone={listen}
        />
      )}
      {!ready && !paused && told && (
        <div className="modal">
          <div className="card">
            <Brand small />
            <small className="virtue">{level.virtue}</small>
            <h2>{number}. {level.name}</h2>
            <p>{level.hint}</p>
            <p className="rotate">📱 Se ve mejor con el celular acostado</p>
            {level.flying ? (
              <p className="keys">{TOUCH ? "Toca SALTA varias veces para volar · ▶ acelera" : "Toca espacio varias veces para volar · → acelera"}</p>
            ) : (
              level.drive && <p className="keys">{TOUCH ? "SALTA brinca · ▶ acelera · ◀ frena" : "Salta: espacio · Acelera: → · Frena: ←"}</p>
            )}
            {level.star && <p className="keys">Juegas con {shortName(level.star)}{level.buddy && ` y ${level.buddy}`}</p>}
            {level.tip && <p className="keys">{level.tip}</p>}
            {level.doubleJump && <p className="keys">Tienes doble salto</p>}
            {level.dog && <p className="keys">🐾 {dogName} te espera en este nivel</p>}
            <button className="big" onClick={(e) => { e.currentTarget.blur(); start(); }}>¡Vamos!</button>
          </div>
        </div>
      )}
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
