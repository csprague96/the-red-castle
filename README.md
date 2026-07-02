# THE RED CASTLE

*A point-and-click misadventure in applied bureaucracy.*

A retro LucasArts-style (SCUMM) text adventure set in the People's Republic of Grabovia.
Team up with a comedian-turned-President and an intense man with a moose to humanely
relocate the Supreme Bureaucrat from his giant Red Castle onto a yellow inflatable
pool raft in the Arctic Sea. All deaths are Looney-Tunes-style and instantly recoverable.
Every chapter contains at least one rake. This is policy.

## Play

```bash
npm install
npm run dev      # http://localhost:5177
```

- **Click a verb, then a thing.** Two-object verbs (Use, Give) wait for a second click.
- Right-click clears the sentence. Esc opens the menu (saves, injury report, CRT toggle).
- Dying is content. The Injury Report is eternal.
- There is an optional sub-quest in Chapter 3. Perfection is rewarded. Basically.

## Scripts

| command         | what it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | dev server on port 5177               |
| `npm run build` | type-check + production build         |
| `npm test`      | engine tests + content validation     |

## Architecture (for adding content)

The engine is a pure-TypeScript interpreter over declarative data. React only renders.

- `src/engine/` — the interpreter. `types.ts` is the schema contract; `resolve.ts`
  turns (verb, target, second?) into effects (room interactions → item defaults →
  look-at sugar → cycling generic snark); `effects.ts` runs them, suspending around
  blocking effects (cutscene / dialogue / minigame / death).
- `src/content/` — the game. One folder per chapter (`rooms.ts`, `dialogues.ts`,
  `cutscenes.ts`, `art.ts`). Adding a chapter = add a folder, register it in
  `engine/registry.ts` and `content/chapters.ts`.
- `src/minigames/` — pluggable minigame components. One file + one registry line each.
  Contract: call `onResolve('success' | 'failure')` exactly once.
- `src/dev/validateContent.test.ts` — content lint: every referenced id must exist,
  every dialogue `next` must resolve, every `once` needs an `id`. Run `npm test`
  after writing content; typos fail tests instead of stranding players.

Saves live in localStorage (`redcastle:auto` + 3 slots). Only `GameState` is ever
saved, and it is JSON-pure by construction.

## Dev console

In dev builds, `window.__redcastle` exposes `{ useGame, actions }` for scripted
playtesting, e.g.:

```js
__redcastle.actions.executeSentence('use', { id: 'rake', name: 'rake', source: 'scene' })
```

---

*No rakes were harmed. Some deputies were.*
