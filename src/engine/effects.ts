// The engine loop. All state mutation happens here, outside React, by driving
// the zustand store through getState/setState. Components call these actions.

import { freshGameState, freshUiState, useGame } from './store';
import { REG } from './registry';
import { evalCondition, resolveConditionalText } from './conditions';
import { hasSingleObjectInteraction, resolve } from './resolve';
import type {
  DialogueChoice,
  Effect,
  GameState,
  LogEntry,
  Mode,
  ThingRef,
  UiState,
  VerbId,
} from './types';
import { AUTO_KEY, readSave, writeSave } from './saves';

let logSeq = 0;

function get() {
  return useGame.getState();
}
function setGame(mut: (g: GameState) => GameState) {
  useGame.setState((s) => ({ game: mut(s.game) }));
}
function setUi(mut: (u: UiState) => UiState) {
  useGame.setState((s) => ({ ui: mut(s.ui) }));
}
function setMode(mode: Mode) {
  setUi((u) => ({ ...u, mode }));
}

export function appendLog(text: string, kind: LogEntry['kind'] = 'narration', speaker?: string) {
  setUi((u) => ({
    ...u,
    log: [...u.log.slice(-150), { id: ++logSeq, text, kind, speaker }],
  }));
}

// --- Saves ------------------------------------------------------------------

export function makeLabel(g: GameState): string {
  const room = REG.rooms[g.currentRoomId];
  return `Ch ${g.chapter} — ${room?.name ?? '???'} · ${g.deaths.length} injuries`;
}

let autosaveTimer: ReturnType<typeof setTimeout> | null = null;
function autosaveSoon() {
  if (autosaveTimer) clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(() => {
    const { game, ui } = get();
    if (ui.mode.kind === 'title' || ui.mode.kind === 'credits') return;
    writeSave(AUTO_KEY, game, makeLabel(game));
  }, 250);
}

// --- Cycling responses ------------------------------------------------------

// Each say-array advances its own counter: first fire shows line 0, then 1,
// then clamps on the last line (Monkey Island escalation behavior).
function pickCycled(text: string | string[], key: string): string {
  if (typeof text === 'string') return text;
  const idx = Math.min(get().game.counters[key] ?? 0, text.length - 1);
  setGame((g) => ({ ...g, counters: { ...g.counters, [key]: (g.counters[key] ?? 0) + 1 } }));
  return text[idx];
}

// --- Rooms ------------------------------------------------------------------

function positionInRoom(roomId: string) {
  const room = REG.rooms[roomId];
  setGame((g) => ({
    ...g,
    currentRoomId: roomId,
    checkpointRoomId: room?.isCheckpoint ? roomId : g.checkpointRoomId,
  }));
}

/** Marks `once` entries seen and returns the effects due on entry. */
function collectOnEnter(roomId: string): Effect[] {
  const room = REG.rooms[roomId];
  if (!room?.onEnter) return [];
  const fx: Effect[] = [];
  room.onEnter.forEach((entry, i) => {
    const key = entry.id ?? `enter:${roomId}:${i}`;
    const { game } = get();
    if (entry.once && game.seen[key]) return;
    if (!evalCondition(entry.when, game)) return;
    if (entry.once) setGame((g) => ({ ...g, seen: { ...g.seen, [key]: true } }));
    fx.push(...entry.effects);
  });
  return fx;
}

// --- Dialogue helpers -------------------------------------------------------

export interface VisibleChoice {
  choice: DialogueChoice;
  key: string;
}

export function visibleChoices(
  state: GameState,
  dialogueId: string,
  nodeKey: string,
): VisibleChoice[] {
  const node = REG.dialogues[dialogueId]?.nodes[nodeKey];
  if (!node) return [];
  return node.choices
    .map((choice, i) => ({ choice, key: `dlg:${dialogueId}:${nodeKey}:${i}` }))
    .filter(
      ({ choice, key }) =>
        evalCondition(choice.when, state) && !(choice.once && state.seen[key]),
    );
}

// --- The interpreter --------------------------------------------------------

export function runEffects(effects: Effect[], sourceKey = 'anon'): void {
  let queue = [...effects];
  let sayIdx = 0;
  while (queue.length) {
    const e = queue.shift()!;
    switch (e.type) {
      case 'say': {
        const key = `${sourceKey}#${sayIdx++}`;
        appendLog(pickCycled(e.text, key), e.speaker ? 'npc' : 'narration', e.speaker);
        break;
      }
      case 'addItem':
        setGame((g) =>
          g.inventory.includes(e.item) ? g : { ...g, inventory: [...g.inventory, e.item] },
        );
        break;
      case 'removeItem':
        setGame((g) => ({ ...g, inventory: g.inventory.filter((i) => i !== e.item) }));
        break;
      case 'setFlag':
        setGame((g) => ({ ...g, flags: { ...g.flags, [e.flag]: e.value ?? true } }));
        break;
      case 'incFlag':
        setGame((g) => {
          const cur = g.flags[e.flag];
          const n = typeof cur === 'number' ? cur : cur ? 1 : 0;
          return { ...g, flags: { ...g.flags, [e.flag]: n + (e.by ?? 1) } };
        });
        break;
      case 'goToRoom': {
        positionInRoom(e.room);
        autosaveSoon();
        queue = [...collectOnEnter(e.room), ...queue];
        break;
      }
      case 'setCheckpoint':
        setGame((g) => ({ ...g, checkpointRoomId: e.room ?? g.currentRoomId }));
        break;
      case 'cutscene':
        setMode({ kind: 'cutscene', cutscene: e.cutscene, resume: queue });
        return;
      case 'dialogue': {
        const tree = REG.dialogues[e.dialogue];
        if (!tree) break;
        const { ui } = get();
        const prevResume = ui.mode.kind === 'dialogue' ? ui.mode.resume : [];
        const node = e.node ?? tree.start;
        const line = resolveConditionalText(tree.nodes[node]?.npcLine, get().game);
        if (line) appendLog(line, 'npc', tree.npcName);
        const merged = [...queue, ...prevResume];
        if (visibleChoices(get().game, e.dialogue, node).length === 0) {
          // Terminal node: the NPC gets the last word and the scene resumes.
          if (ui.mode.kind === 'dialogue') setMode({ kind: 'explore' });
          queue = merged;
          break;
        }
        setMode({ kind: 'dialogue', dialogue: e.dialogue, node, resume: merged });
        return;
      }
      case 'endDialogue': {
        const { ui } = get();
        if (ui.mode.kind === 'dialogue') queue = [...queue, ...ui.mode.resume];
        setMode({ kind: 'explore' });
        break;
      }
      case 'death':
        setGame((g) => ({ ...g, deaths: [...g.deaths, { death: e.death, at: Date.now() }] }));
        setMode({ kind: 'death', death: e.death });
        return; // the rest of the queue dies with you — that's the joke
      case 'minigame':
        setMode({
          kind: 'minigame',
          minigame: e.minigame,
          config: e.config ?? {},
          onSuccess: e.onSuccess,
          onFailure: e.onFailure,
          resume: queue,
        });
        return;
      case 'achievement': {
        if (!get().game.achievements.includes(e.achievement)) {
          setGame((g) => ({ ...g, achievements: [...g.achievements, e.achievement] }));
          setUi((u) => ({ ...u, toast: e.achievement }));
        }
        break;
      }
      case 'advanceChapter': {
        const next = get().game.chapter + 1;
        const meta = REG.chapters[next];
        if (!meta) {
          queue = [{ type: 'credits' }, ...queue];
          break;
        }
        setGame((g) => ({ ...g, chapter: next, chapterSnapshot: null }));
        positionInRoom(meta.startRoom);
        setGame((g) => ({ ...g, checkpointRoomId: meta.startRoom }));
        // Snapshot BEFORE the intro cutscene / onEnter so Restart Chapter replays them.
        const snap = JSON.stringify(get().game);
        setGame((g) => ({ ...g, chapterSnapshot: snap }));
        appendLog(`— CHAPTER ${meta.number}: ${meta.title} —`);
        const intro: Effect[] = meta.intro ? [{ type: 'cutscene', cutscene: meta.intro }] : [];
        autosaveSoon();
        queue = [...intro, ...collectOnEnter(meta.startRoom), ...queue];
        break;
      }
      case 'credits':
        setMode({ kind: 'credits' });
        return;
      case 'if':
        queue = [...(evalCondition(e.when, get().game) ? e.then : e.else ?? []), ...queue];
        break;
    }
  }
  autosaveSoon();
}

// --- Player input actions ---------------------------------------------------

export function pickVerb(verb: VerbId) {
  const { ui } = get();
  if (ui.mode.kind !== 'explore') return;
  setUi((u) => ({ ...u, sentence: { verb, target: null } }));
}

export function clearSentence() {
  setUi((u) => ({ ...u, sentence: { verb: null, target: null } }));
}

export function executeSentence(verb: VerbId, target: ThingRef, second?: ThingRef) {
  const v = REG.verbs[verb];
  const line = second
    ? `${v.label} ${target.name} ${v.preposition ?? 'with'} ${second.name}`
    : `${v.label} ${target.name}`;
  appendLog(line, 'player');
  const res = resolve(verb, target, second, get().game);
  if (res.onceId) {
    const onceId = res.onceId;
    setGame((g) => ({ ...g, seen: { ...g.seen, [onceId]: true } }));
  }
  clearSentence();
  runEffects(res.effects, res.sourceKey);
}

export function clickThing(ref: ThingRef) {
  const { ui } = get();
  if (ui.mode.kind !== 'explore') return;
  const s = ui.sentence;
  const verb = s.verb ?? 'lookAt';
  if (s.target) {
    // Clicking the pending object again executes the single-object form
    // ("Use door" instead of "Use door on door").
    if (ref.id === s.target.id) executeSentence(verb, s.target);
    else executeSentence(verb, s.target, ref);
  } else if (REG.verbs[verb].preposition) {
    // If a single-object interaction exists ("Use rake"), fire it now;
    // otherwise wait for the second object ("Use form on ...").
    if (hasSingleObjectInteraction(verb, ref, get().game)) executeSentence(verb, ref);
    else setUi((u) => ({ ...u, sentence: { verb, target: ref } }));
  } else {
    executeSentence(verb, ref);
  }
}

export function chooseDialogue(visibleIndex: number) {
  const { ui, game } = get();
  if (ui.mode.kind !== 'dialogue') return;
  const { dialogue, node } = ui.mode;
  const chosen = visibleChoices(game, dialogue, node)[visibleIndex];
  if (!chosen) return;
  if (chosen.choice.once) {
    setGame((g) => ({ ...g, seen: { ...g.seen, [chosen.key]: true } }));
  }
  appendLog(chosen.choice.playerLine ?? chosen.choice.text, 'player');
  const fx: Effect[] = [...(chosen.choice.effects ?? [])];
  fx.push(
    chosen.choice.next === 'end'
      ? { type: 'endDialogue' }
      : { type: 'dialogue', dialogue, node: chosen.choice.next },
  );
  runEffects(fx, chosen.key);
}

// --- Modal completions ------------------------------------------------------

export function finishCutscene() {
  const { ui } = get();
  if (ui.mode.kind !== 'cutscene') return;
  const cs = REG.cutscenes[ui.mode.cutscene];
  const resume = ui.mode.resume;
  setMode({ kind: 'explore' });
  runEffects([...(cs?.onComplete ?? []), ...resume], `cutscene:${ui.mode.cutscene}`);
}

export function finishDeath() {
  const { ui, game } = get();
  if (ui.mode.kind !== 'death') return;
  const death = REG.deaths[ui.mode.death];
  positionInRoom(game.checkpointRoomId); // no onEnter replay — you just dust yourself off
  setMode({ kind: 'explore' });
  appendLog(death?.recoveryLine ?? 'You dust yourself off. The paperwork survived. It always does.');
  autosaveSoon();
}

export function resolveMinigame(outcome: 'success' | 'failure') {
  const { ui } = get();
  if (ui.mode.kind !== 'minigame') return;
  const { onSuccess, onFailure, resume, minigame } = ui.mode;
  setMode({ kind: 'explore' });
  runEffects([...(outcome === 'success' ? onSuccess : onFailure), ...resume], `mg:${minigame}`);
}

export function clearToast() {
  setUi((u) => ({ ...u, toast: null }));
}

// --- Meta / menu ------------------------------------------------------------

export function toggleCrtFx() {
  setUi((u) => ({ ...u, crtFx: !u.crtFx }));
}

export function openMenu() {
  const { ui } = get();
  if (ui.mode.kind === 'explore') setMode({ kind: 'menu', from: 'explore' });
  else if (ui.mode.kind === 'title') setMode({ kind: 'menu', from: 'title' });
}

export function closeMenu() {
  const { ui } = get();
  if (ui.mode.kind !== 'menu') return;
  setMode({ kind: ui.mode.from === 'title' ? 'title' : 'explore' });
}

export function quitToTitle() {
  setUi((u) => ({ ...u, mode: { kind: 'title' }, sentence: { verb: null, target: null } }));
}

export function newGame() {
  const meta = REG.chapters[1];
  useGame.setState({
    game: freshGameState(meta.startRoom),
    ui: { ...freshUiState(), crtFx: get().ui.crtFx, mode: { kind: 'explore' } },
  });
  const snap = JSON.stringify(get().game);
  setGame((g) => ({ ...g, chapterSnapshot: snap }));
  appendLog(`— CHAPTER ${meta.number}: ${meta.title} —`);
  const intro: Effect[] = meta.intro ? [{ type: 'cutscene', cutscene: meta.intro }] : [];
  runEffects([...intro, ...collectOnEnter(meta.startRoom)], 'newgame');
}

export function saveTo(key: string): boolean {
  const { game } = get();
  return writeSave(key, game, makeLabel(game));
}

export function loadFrom(key: string): boolean {
  const file = readSave(key);
  if (!file) {
    appendLog('ARCHIVE CORRUPTED. The Bureau apologizes for nothing.');
    return false;
  }
  useGame.setState({
    game: file.state,
    ui: { ...freshUiState(), crtFx: get().ui.crtFx, mode: { kind: 'explore' } },
  });
  appendLog('ARCHIVE RESTORED. Your position in all queues has been preserved.');
  return true;
}

export function restartChapter() {
  const { game } = get();
  if (!game.chapterSnapshot) return;
  const snap = game.chapterSnapshot;
  const restored = JSON.parse(snap) as GameState;
  useGame.setState({
    game: {
      ...restored,
      deaths: game.deaths, // the injury report is eternal
      achievements: game.achievements,
      chapterSnapshot: snap,
    },
    ui: { ...freshUiState(), crtFx: get().ui.crtFx, mode: { kind: 'explore' } },
  });
  const meta = REG.chapters[restored.chapter];
  appendLog(`— CHAPTER ${meta.number}: ${meta.title} —`);
  const intro: Effect[] = meta.intro ? [{ type: 'cutscene', cutscene: meta.intro }] : [];
  runEffects([...intro, ...collectOnEnter(meta.startRoom)], 'restart');
}
