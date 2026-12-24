/** An animated dialogue scene. Click, tap, space or Enter to advance. */
import { useCallback, useEffect, useState } from "react";
import { lookOf } from "../game/looks";
import { SPRITE_URL } from "../game/sprites";
import { SPEAKERS, type Line, type Speaker } from "../game/story";

const picture = (who: Speaker, luis: string): string | undefined => {
  if (who === "luis") return luis;
  if (who === "fany" || who === "adela") return SPRITE_URL[lookOf(who).party];
  return SPRITE_URL[`${who}-sit`];
};

interface Props {
  lines: Line[];
  luis: string;
  title: string;
  background: string;
  onDone: () => void;
}

export function Scene({ lines, luis, title, background, onDone }: Props) {
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(0);
  const [who, text] = lines[at];
  const typing = shown < text.length;

  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => setShown((n) => n + 1), 22);
    return () => clearTimeout(timer);
  }, [shown, typing]);

  const next = useCallback(() => {
    if (typing) setShown(text.length);
    else if (at + 1 < lines.length) {
      setAt(at + 1);
      setShown(0);
    } else onDone();
  }, [typing, text, at, lines, onDone]);

  // Captured first, so a jump key advances the story instead of starting the level.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== " " && e.key !== "Enter" && e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      if (e.repeat) return;
      if (e.key === "Escape") onDone();
      else next();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [next, onDone]);

  // Luis stands on the left; whoever else has spoken last stands on the right.
  const guest = ([s]: Line) => s !== "luis" && s !== "narrador";
  const other = [...lines.slice(0, at + 1)].reverse().find(guest)?.[0] ?? lines.find(guest)?.[0];
  const actor = (speaker: Speaker, side: "left" | "right") => {
    const src = picture(speaker, luis);
    const state = `actor ${side} ${speaker === who ? "talking" : "quiet"}`;
    return src ? (
      <img key={speaker} className={state} src={src} alt={SPEAKERS[speaker].name} />
    ) : (
      <span key={speaker} className={`${state} emoji`} role="img" aria-label={SPEAKERS[speaker].name}>{SPEAKERS[speaker].emoji}</span>
    );
  };

  return (
    <div className="scene" style={{ background }} onClick={next}>
      <h3>{title}</h3>
      <div className="actors">
        {actor("luis", "left")}
        {other && actor(other, "right")}
      </div>
      <div className="bubble" key={at}>
        <b>{SPEAKERS[who].name}</b>
        <p>{text.slice(0, shown)}</p>
        <small>{typing ? "…" : "Toca o presiona espacio ▶"}</small>
      </div>
      <button className="skip" onClick={(e) => { e.stopPropagation(); onDone(); }}>Saltar ⏭</button>
    </div>
  );
}
