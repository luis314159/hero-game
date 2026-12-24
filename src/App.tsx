/** Screen router: menu (levels and skins), game and level-complete. */
import { useCallback, useEffect, useMemo, useState } from "react";
import heroUrl from "./assets/hero.webp";
import { GameScreen, type Result } from "./components/GameScreen";
import { LEVELS } from "./game/levels";
import { SKINS, paintSkin } from "./game/skins";
import { loadProgress, saveProgress, totalRunes } from "./game/storage";

type Screen = { name: "menu" } | { name: "game"; index: number } | { name: "won"; index: number; result: Result };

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
  const heroSrc = useMemo(() => hero?.toDataURL() ?? heroUrl, [hero]);
  const runes = totalRunes(progress);
  const index = screen.name === "menu" ? 0 : screen.index;

  const win = useCallback(
    (result: Result) => {
      const id = LEVELS[index].id;
      setProgress((p) => ({ ...p, best: { ...p.best, [id]: Math.max(result.runes, p.best[id] ?? 0) } }));
      setScreen({ name: "won", index, result });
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
    const { runes: got, seconds, falls } = screen.result;
    return (
      <main className="page center">
        <div className="card">
          <img className="won-hero" src={heroSrc} alt="" />
          <h2>{last ? "¡Has llegado a la cima!" : `¡Nivel ${level.id} completado!`}</h2>
          <p><strong>{level.virtue}.</strong> {level.verse}</p>
          <p>◆ {got}/{level.runes.length} · ⏱ {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")} · Caídas {falls}</p>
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
      </section>
      <section>
        <h2>Niveles</h2>
        <div className="grid">
          {LEVELS.map((level, i) => {
            const locked = i > 0 && progress.best[LEVELS[i - 1].id] === undefined;
            return (
              <button key={level.id} className="tile" disabled={locked} onClick={() => setScreen({ name: "game", index: i })}>
                <b>{locked ? "🔒" : level.id}. {level.name}</b>
                <small>{level.virtue} · ◆ {progress.best[level.id] ?? 0}/{level.runes.length}</small>
              </button>
            );
          })}
        </div>
        <h2>Skins <small>◆ {runes} runas</small></h2>
        <div className="grid">
          {SKINS.map((s) => (
            <button
              key={s.id}
              className={`tile ${s.id === skin.id ? "selected" : ""}`}
              disabled={runes < s.cost}
              onClick={() => setProgress({ ...progress, skin: s.id })}
            >
              <b>{s.name}</b>
              <small>{runes < s.cost ? `🔒 ${s.cost} runas` : s.id === skin.id ? "En uso" : "Usar"}</small>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
