# Hero Game (React + TypeScript)

```bash
npm install
npm run dev     # play at http://localhost:5173
npm test        # checks every level and rune is reachable
npm run build   # production build in dist/
```

Controls: arrows or A/D to run, Space/W to jump, P or Esc to pause. Touch buttons on phones.

- `src/game/levels.ts`: add or edit levels.
- `src/game/extras.ts`: the extra levels (22 to 30), one new mechanic each.
- `src/game/missions.ts`: the family missions (31 to 40), some with their own playable character.
- `src/game/awards.ts`: achievements, worked out from the saved progress.
- `src/game/skins.ts`: add skins (name, cost in runes, colors).
- `src/game/physics.ts`: pure simulation, no DOM.
- `src/assets/hero.webp`: the hero illustration.
