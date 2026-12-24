/** Screen router: menu (level map, wardrobe, help), game and level-complete. */
import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import heroUrl from "./assets/hero.webp";
import { Brand } from "./components/Brand";
import { GameScreen, type Result } from "./components/GameScreen";
import { Party } from "./components/Party";
import { Scene } from "./components/Scene";
import { LOOKS, lookOf, setOutfits, type Girl } from "./game/looks";
import { SPRITE_URL } from "./game/sprites";
import { STORY } from "./game/story";
import { CHARACTERS, portrait, shortName, type Character } from "./game/cast";
import { AWARDS } from "./game/awards";
import { FINALE, LEVELS } from "./game/levels";
import { SKINS, paintSkin } from "./game/skins";
import { clock, emptyProgress, loadProgress, saveProgress, stars, totalRunes } from "./game/storage";
import { thumbnails } from "./game/thumbnail";
import type { Level } from "./game/types";

type Screen = { name: "menu" } | { name: "game"; index: number } | { name: "won"; index: number; result: Result };
type Tab = "map" | "skins" | "awards" | "help";

/** Typed in "Cómo jugar", it opens every level, skin and character. */
const SECRET = "VIVACRISTOREY";

/** Testing shortcut, only on this computer: ?todos opens everything and saves nothing. */
const UNLOCK_ALL = location.hostname === "localhost" && new URLSearchParams(location.search).has("todos");
const TOTAL = LEVELS.reduce((sum, l) => sum + l.runes.length, 0);
const CHAPTERS = [
  { name: "Los comienzos", from: 0, to: 5 },
  { name: "Ruedas y ritmo", from: 5, to: 11 },
  { name: "Con Fany y la familia", from: 11, to: 17 },
  { name: "El futuro y la cima", from: 17, to: FINALE + 1 },
  { name: "Extras: mundos locos", from: FINALE + 1, to: FINALE + 10 },
  { name: "Misiones de la familia", from: FINALE + 10, to: LEVELS.length },
];
const TABS: [Tab, string][] = [["map", "Mapa"], ["skins", "Skins"], ["awards", "Logros"], ["help", "Cómo jugar"]];

/** Gradient shown while the cover is being drawn. */
const sky = (level: Level): string =>
  `linear-gradient(160deg, ${level.theme.sky[0]}, ${level.theme.sky[1]} 55%, ${level.theme.ridge})`;

export function App() {
  const [screen, setScreen] = useState<Screen>(() => {
    // ?todos&fiesta shows the ending while testing.
    if (UNLOCK_ALL && new URLSearchParams(location.search).has("fiesta")) {
      return { name: "won", index: FINALE, result: { runes: 6, seconds: 90, falls: 0, tokens: 0 } };
    }
    // ?todos&nivel=3 jumps straight into a level while testing.
    const level = Number(new URLSearchParams(location.search).get("nivel"));
    return UNLOCK_ALL && LEVELS[level - 1] ? { name: "game", index: level - 1 } : { name: "menu" };
  });
  const [tab, setTab] = useState<Tab>("map");
  const [progress, setProgress] = useState(loadProgress);
  const [told, setTold] = useState(false);
  const [code, setCode] = useState("");
  const all = UNLOCK_ALL || Boolean(progress.cheat);
  const listen = useCallback(() => setTold(true), []);
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImage(img);
    img.src = heroUrl;
  }, []);
  const [covers, setCovers] = useState<Record<number, string>>({});
  useEffect(() => {
    if (!image) return;
    void thumbnails(LEVELS, paintSkin(image, SKINS[1]), (id, url) => setCovers((old) => ({ ...old, [id]: url })));
  }, [image]);
  useEffect(() => {
    if (!UNLOCK_ALL) saveProgress(progress);
  }, [progress]);

  const skin = SKINS.find((s) => s.id === progress.skin) ?? SKINS[0];
  const hero = useMemo(() => (image ? paintSkin(image, skin) : null), [image, skin]);
  const wardrobe = useMemo(
    () => (image ? Object.fromEntries(SKINS.map((s) => [s.id, paintSkin(image, s).toDataURL()])) : {}),
    [image],
  );
  setOutfits(progress.outfits);
  const friends = useMemo(
    () => Object.fromEntries(CHARACTERS.flatMap((c) => (c.id === "luis" ? [] : [[c.id, portrait(c.id)]]))),
    [progress.outfits],
  );
  const runes = totalRunes(progress);
  const index = screen.name === "menu" ? 0 : screen.index;

  const passed = (level: Level): boolean => progress.best[level.id] !== undefined;
  const pending = LEVELS.findIndex((level) => !passed(level));
  const done = LEVELS.filter(passed).length;
  const starCount = LEVELS.reduce((sum, l) => sum + stars(progress, l.id, l.runes.length), 0);
  const tokenCount = Object.values(progress.tokens).reduce((a, b) => a + b, 0);
  const next = pending < 0 ? FINALE : pending;
  /** The story is over: characters and extra levels are open. */
  const beaten = all || LEVELS.slice(0, FINALE + 1).every(passed);
  const character: Character = (beaten && CHARACTERS.find((c) => c.id === progress.character)?.id) || "luis";
  const luisSrc = wardrobe[skin.id] ?? heroUrl;
  const heroSrc = character === "luis" ? luisSrc : friends[character];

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
      setTold(false);
      setScreen({ name: "won", index, result: { runes: got, seconds, falls, tokens } });
    },
    [index],
  );
  const toMenu = useCallback(() => setScreen({ name: "menu" }), []);
  const play = (i: number) => setScreen({ name: "game", index: i });

  if (screen.name === "game") {
    return (
      <GameScreen
        key={index}
        level={LEVELS[index]}
        hero={hero}
        isLast={index === FINALE}
        character={LEVELS[index].star ?? character}
        onWin={win}
        onExit={toMenu}
      />
    );
  }

  if (screen.name === "won") {
    const level = LEVELS[index];
    if (!told) {
      return (
        <Scene
          lines={STORY[level.id].outro}
          luis={luisSrc}
          title={`¡Misión cumplida! ${level.name}`}
          background={`linear-gradient(170deg, ${level.theme.sky[0]}, ${level.theme.sky[1]} 60%, ${level.theme.soil})`}
          onDone={listen}
        />
      );
    }
    const last = index === FINALE;
    const { runes: got, seconds, falls, tokens } = screen.result;
    const earned = 1 + Number(got === level.runes.length) + Number(falls === 0);
    const title = last
      ? "¡Llegaron juntos a la cima!"
      : level.goal === "picnic"
      ? "¡Qué bonito paseo! 🌷"
      : level.goal === "nativity"
      ? "¡Feliz Navidad! 🌟"
      : level.fight
      ? "¡Venciste al Robo-Nahual!"
      : level.goal === "adela"
        ? character === "adela" ? "¡Encontraste a Luis!" : "¡Encontraste a la mensa de Adela!"
        : level.goal
          ? `¡Rescataste a ${shortName(character === "fany" ? "luis" : "fany")}! ❤`
          : `¡Nivel ${index + 1} completado!`;
    return (
      <main className="page center">
        <div className="confetti" aria-hidden>
          {Array.from({ length: 36 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 9) * 0.22}s`, background: `hsl(${i * 47}, 90%, 60%)` }} />
          ))}
        </div>
        <div className={last ? "card finale" : "card"}>
          {last ? <Party hero={hero} /> : <img className="won-hero" src={level.star ? friends[level.star] : heroSrc} alt="" />}
          <div className="stars big-stars">{"★".repeat(earned)}<span>{"★".repeat(3 - earned)}</span></div>
          <h2>{title}</h2>
          <p><strong>{level.virtue}.</strong> {level.verse}</p>
          <p>◆ {got}/{level.runes.length} · ⏱ {clock(seconds)} · Caídas {falls} · ✳ {tokens}</p>
          {last && <p>¡Viva Cristo Rey!</p>}
          {last && <p className="keys">🔓 Ya puedes jugar con cualquier personaje: elígelo en la pestaña Skins.</p>}
          {index < LEVELS.length - 1 && (
            <button className="big" onClick={() => play(index + 1)}>{last ? "🎁 Niveles extra" : "Siguiente nivel"}</button>
          )}
          <button className="ghost" onClick={() => play(index)}>Repetir</button>
          <button className="ghost" onClick={toMenu}>Menú</button>
          <Brand small />
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="shell">
        <header className="top">
          <Brand />
          <a href="https://lalmazan.com" target="_blank" rel="noreferrer">lalmazan.com ↗</a>
        </header>

        <section className="banner">
          <div>
            <small className="kicker">Un juego de Luis Almazán</small>
            <h1>Hero <span>Game</span></h1>
            <p>Levántate, hombre de fe: corre, salta y no te rindas.</p>
            <button className="big play" onClick={() => play(next)}>
              ▶ {done === 0 ? "Empezar" : pending < 0 ? "Jugar el final" : "Continuar"}
              <small>Nivel {next + 1} · {LEVELS[next].name}</small>
            </button>
            <div className="meter"><i style={{ width: `${(done / LEVELS.length) * 100}%` }} /></div>
            <ul className="stats">
              <li><b>{done}/{LEVELS.length}</b> niveles</li>
              <li><b>{starCount}/{LEVELS.length * 3}</b> estrellas</li>
              <li><b>{runes}/{TOTAL}</b> runas</li>
              <li><b>{tokenCount}</b> tokens</li>
            </ul>
          </div>
          <img src={heroSrc} alt={character === "luis" ? `Skin ${skin.name}` : shortName(character)} />
        </section>

        <nav className="tabs">
          {TABS.map(([id, label]) => (
            <button key={id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>{label}</button>
          ))}
        </nav>

        {tab === "map" &&
          CHAPTERS.map((chapter, c) => (
            <section key={chapter.name}>
              <h2><small>Capítulo {c + 1}</small>{chapter.name}</h2>
              <div className="levels">
                {LEVELS.slice(chapter.from, chapter.to).map((level, offset) => {
                  const i = chapter.from + offset;
                  const open = all || passed(level) || i === pending || (beaten && i > FINALE);
                  const n = stars(progress, level.id, level.runes.length);
                  const time = progress.time[level.id];
                  return (
                    <button key={level.id} className={`level ${i === pending ? "next" : ""}`} disabled={!open} onClick={() => play(i)}>
                      <span className="cover" style={{ background: covers[level.id] ? `url(${covers[level.id]}) center / cover` : sky(level) }}>
                        <em>{open ? i + 1 : "🔒"}</em>
                        <span className="tags">
                          {level.drive && <u>{level.sled ? "🛷" : "🚗"}</u>}
                          {level.fight && <u>JEFE</u>}
                          {level.star && <u>{shortName(level.star)}</u>}
                          {level.dog && <u>🐾 {level.dog.name}</u>}
                        </span>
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
            </section>
          ))}

        {tab === "skins" && (
          <section className="skins">
            <h2>Personajes{!beaten && <small>Termina los {FINALE + 1} niveles de la historia para desbloquearlos</small>}</h2>
            {CHARACTERS.map((c) => {
              const locked = !beaten && c.id !== "luis";
              return (
                <button
                  key={c.id}
                  className={`tile ${c.id === character ? "selected" : ""}`}
                  disabled={locked}
                  onClick={() => setProgress({ ...progress, character: c.id })}
                >
                  <img src={c.id === "luis" ? luisSrc : friends[c.id]} alt="" />
                  <b>{c.name}</b>
                  <small>{locked ? "🔒 Pasa el juego" : c.id === character ? "En uso" : "Usar"}</small>
                </button>
              );
            })}
            {(["fany", "adela"] as Girl[]).map((girl) => (
              <Fragment key={girl}>
                <h2>Atuendos de {shortName(girl)}</h2>
                {LOOKS[girl].map((look) => {
                  const on = lookOf(girl).id === look.id;
                  return (
                    <button
                      key={look.id}
                      className={`tile ${on ? "selected" : ""}`}
                      onClick={() => setProgress({ ...progress, outfits: { ...progress.outfits, [girl]: look.id } })}
                    >
                      <img src={SPRITE_URL[look.run]} alt="" />
                      <b>{look.name}</b>
                      <small>{on ? "En uso" : look.blurb}</small>
                    </button>
                  );
                })}
              </Fragment>
            ))}
            <h2>Skins de Luis</h2>
            {SKINS.map((s) => {
              const locked = !all && runes < s.cost;
              return (
                <button
                  key={s.id}
                  className={`tile ${s.id === skin.id && character === "luis" ? "selected" : ""}`}
                  disabled={locked}
                  onClick={() => setProgress({ ...progress, skin: s.id, character: "luis" })}
                >
                  {wardrobe[s.id] && <img src={wardrobe[s.id]} alt="" />}
                  <b>{s.name}</b>
                  <small>{locked ? `🔒 ${s.cost} runas` : s.id === skin.id && character === "luis" ? "En uso" : (s.blurb ?? "Usar")}</small>
                </button>
              );
            })}
          </section>
        )}

        {tab === "awards" && (
          <section className="skins">
            <h2>Logros<small>{AWARDS.filter((a) => a.won(progress)).length} de {AWARDS.length}</small></h2>
            {AWARDS.map((a) => (
              <div key={a.name} className={`tile award ${a.won(progress) ? "selected" : ""}`}>
                <span>{a.won(progress) ? a.icon : "🔒"}</span>
                <b>{a.name}</b>
                <small>{a.how}</small>
              </div>
            ))}
          </section>
        )}

        {tab === "help" && (
          <section className="help">
            <p><b>Moverte:</b> flechas o A y D. <b>Saltar:</b> espacio, W o ↑. <b>Pausa:</b> P.</p>
            <p><b>En el Civic:</b> avanza solo; → acelera, ← frena. Para volar, toca salto varias veces.</p>
            <p><b>En los extras:</b> saltar puede voltearte o hacerte nadar, y a los robots y palomitas les caes encima.</p>
            <p><b>Recoge:</b> Biblia, rosario y cruz (escudo), carne asada (vida), Monster (velocidad), pesas (invencible), guitarra (doble salto), libros, $ y tokens.</p>
            <p><b>Cuidado:</b> espinas, obstáculos y la ☭ quitan vida.</p>
            <p>Tu avance se guarda solo en este navegador al terminar cada nivel.</p>
            <form
              className="code"
              onSubmit={(e) => {
                e.preventDefault();
                if (code.replace(/\s/g, "").toUpperCase() === SECRET) {
                  setProgress({ ...progress, cheat: true });
                  setCode("");
                } else alert("Ese código no es. 🙃");
              }}
            >
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Código secreto" aria-label="Código secreto" />
              <button className="ghost" type="submit">Desbloquear</button>
              {progress.cheat && <b>🔓 ¡Todo desbloqueado!</b>}
            </form>
            <button
              className="ghost"
              onClick={() => {
                if (confirm("¿Borrar todo tu avance y empezar de cero?")) setProgress(emptyProgress());
              }}
            >
              Borrar mi avance
            </button>
          </section>
        )}

        <footer>Hecho por <b>Luis Almazán</b> · ¡Viva Cristo Rey!</footer>
      </div>
    </main>
  );
}
