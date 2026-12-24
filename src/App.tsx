/** Screen router: menu (level map and wardrobe), game and level-complete. */
import { useCallback, useEffect, useMemo, useState } from "react";
import heroUrl from "./assets/hero.webp";
import forestUrl from "./assets/photos/forest.webp";
import lakeUrl from "./assets/photos/lake.webp";
import { GameScreen, type Result } from "./components/GameScreen";
import { LEVELS } from "./game/levels";
import { SKINS, paintSkin } from "./game/skins";
import { clock, loadProgress, saveProgress, stars, totalRunes } from "./game/storage";
import type { Level } from "./game/types";

type Screen = { name: "menu" } | { name: "game"; index: number } | { name: "won"; index: number; result: Result };

/** Add ?todos to the address to try any level and skin. */
const UNLOCK_ALL = new URLSearchParams(location.search).has("todos");
const PHOTOS = { lake: lakeUrl, forest: forestUrl };
const TOTAL = LEVELS.reduce((sum, l) => sum + l.runes.length, 0);

const cover = (level: Level): string =>
  level.theme.photo
    ? `url(${PHOTOS[level.theme.photo]}) center / cover`
    : `linear-gradient(160deg, ${level.theme.sky[0]}, ${level.theme.sky[1]} 55%, ${level.theme.ridge})`;

export function App() {
  const [screen, setScreen] = useState<Screen>({ name: "menu" });
  const [progress, setProgress] = useState(loadProgress);
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImage(img);
    img.src = heroUrl;
  }, []);
  useEffect(() => saveProgress(progress), [progress]);

  const skin = SKINS.find((s) => s.id === progress.skin) ?? SKINS[0];
  const hero = useMemo(() => (image ? paintSkin(image, skin) : null), [image, skin]);
  const wardrobe = useMemo(
    () => (image ? Object.fromEntries(SKINS.map((s) => [s.id, paintSkin(image, s).toDataURL()])) : {}),
    [image],
  );
  const heroSrc = wardrobe[skin.id] ?? heroUrl;
  const runes = totalRunes(progress);
  const index = screen.name === "menu" ? 0 : screen.index;

  const win = useCallback(
    ({ runes: got, seconds, falls, tokens }: Result) => {
      const id = LEVELS[index].id;
      setProgress((p) => ({
        ...p,
        tokens: { ...p.tokens, [id]: Math.max(tokens, p.tokens[id] ?? 0) },
        best: { ...p.best, [id]: Math.max(got, p.best[id] ?? 0) },
        time: { ...p.time, [id]: Math.min(seconds, p.time[id] ?? Infinity) },
        clean: { ...p.clean, [id]: p.clean[id] || falls === 0 },
      }));
      setScreen({ name: "won", index, result: { runes: got, seconds, falls, tokens } });
    },
    [index],
  );
  const toMenu = useCallback(() => setScreen({ name: "menu" }), []);

  if (screen.name === "game") {
    return (
      <GameScreen
        key={index}
        level={LEVELS[index]}
        hero={hero}
        isLast={index === LEVELS.length - 1}
        onWin={win}
        onExit={toMenu}
      />
    );
  }

  if (screen.name === "won") {
    const level = LEVELS[index];
    const last = index === LEVELS.length - 1;
    const { runes: got, seconds, falls, tokens } = screen.result;
    const earned = 1 + Number(got === level.runes.length) + Number(falls === 0);
    return (
      <main className="page center">
        <div className="confetti" aria-hidden>
          {Array.from({ length: 36 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 9) * 0.22}s`, background: `hsl(${i * 47}, 90%, 60%)` }} />
          ))}
        </div>
        <div className="card">
          <img className="won-hero" src={heroSrc} alt="" />
          <div className="stars big-stars">{"★".repeat(earned)}<span>{"★".repeat(3 - earned)}</span></div>
          <h2>{last ? "¡Llegaron juntos a la cima!" : level.goal === "adela" ? "¡Encontraste a la mensa de Adela!" : level.goal ? "¡Rescataste a Fany! ❤" : `¡Nivel ${index + 1} completado!`}</h2>
          <p><strong>{level.virtue}.</strong> {level.verse}</p>
          <p>◆ {got}/{level.runes.length} · ⏱ {clock(seconds)} · Caídas {falls} · ✳ {tokens}</p>
          {last && <p>¡Viva Cristo Rey!</p>}
          {!last && <button className="big" onClick={() => setScreen({ name: "game", index: index + 1 })}>Siguiente nivel</button>}
          <button className="ghost" onClick={() => setScreen({ name: "game", index })}>Repetir</button>
          <button className="ghost" onClick={toMenu}>Menú</button>
        </div>
      </main>
    );
  }

  return (
    <main className="page menu">
      <section className="preview">
        <h1>Hero <span>Game</span></h1>
        <p>Levántate, hombre de fe: corre, salta y no te rindas.</p>
        <img src={heroSrc} alt={`Skin ${skin.name}`} />
        <p className="count">◆ {runes} / {TOTAL} runas · ✳ {Object.values(progress.tokens).reduce((a, b) => a + b, 0)} tokens</p>
      </section>
      <section>
        <h2>Niveles</h2>
        <div className="levels">
          {LEVELS.map((level, i) => {
            const locked = !UNLOCK_ALL && i > 0 && progress.best[LEVELS[i - 1].id] === undefined;
            const n = stars(progress, level.id, level.runes.length);
            const time = progress.time[level.id];
            return (
              <button key={level.id} className="level" disabled={locked} onClick={() => setScreen({ name: "game", index: i })}>
                <span className="cover" style={{ background: cover(level) }}>
                  <em>{locked ? "🔒" : i + 1}</em>
                  {level.drive && <u>🚗 Civic</u>}
                  {level.dog && <u>🐾 {level.dog.name}</u>}
                </span>
                <b>{level.name}</b>
                <small>{level.hint}</small>
                <small>
                  <span className="stars">{"★".repeat(n)}<span>{"★".repeat(3 - n)}</span></span>
                  {time !== undefined && ` · ${clock(time)}`}
                </small>
              </button>
            );
          })}
        </div>
        <h2>Skins</h2>
        <div className="skins">
          {SKINS.map((s) => (
            <button
              key={s.id}
              className={`tile ${s.id === skin.id ? "selected" : ""}`}
              disabled={!UNLOCK_ALL && runes < s.cost}
              onClick={() => setProgress({ ...progress, skin: s.id })}
            >
              {wardrobe[s.id] && <img src={wardrobe[s.id]} alt="" />}
              <b>{s.name}</b>
              <small>{!UNLOCK_ALL && runes < s.cost ? `🔒 ${s.cost} runas` : s.id === skin.id ? "En uso" : (s.blurb ?? "Usar")}</small>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
