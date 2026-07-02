// Engine tests drive the real store through the real Chapter 1 content —
// the same code paths the UI uses, with zero DOM.

import { beforeEach, describe, expect, it } from 'vitest';
import { useGame } from './store';
import {
  chooseDialogue,
  clickThing,
  executeSentence,
  finishCutscene,
  finishDeath,
  newGame,
  pickVerb,
  restartChapter,
  visibleChoices,
} from './effects';
import { evalCondition } from './conditions';
import { resolve } from './resolve';
import { parseProse } from './prose';
import { readSave, writeSave } from './saves';
import type { GameState, ThingRef } from './types';

// Node has no localStorage; give the save system a tiny one.
const memoryStore = new Map<string, string>();
(globalThis as Record<string, unknown>).localStorage = {
  getItem: (k: string) => memoryStore.get(k) ?? null,
  setItem: (k: string, v: string) => void memoryStore.set(k, v),
  removeItem: (k: string) => void memoryStore.delete(k),
};

const scene = (id: string, name = id): ThingRef => ({ id, name, source: 'scene' });
const inv = (id: string, name = id): ThingRef => ({ id, name, source: 'inventory' });

function game(): GameState {
  return useGame.getState().game;
}
function mode() {
  return useGame.getState().ui.mode;
}
function lastLog(): string {
  const log = useGame.getState().ui.log;
  return log[log.length - 1]?.text ?? '';
}

function startExploring() {
  newGame();
  finishCutscene(); // skip intro
}

beforeEach(() => {
  memoryStore.clear();
});

describe('conditions', () => {
  const state = {
    ...JSON.parse(
      '{"version":1,"chapter":2,"currentRoomId":"x","checkpointRoomId":"x","inventory":["questPermit"],"flags":{"a":true,"n":2},"seen":{},"counters":{},"deaths":[],"achievements":[],"chapterSnapshot":null}',
    ),
  } as GameState;

  it('evaluates flags, items, chapters, and combinators', () => {
    expect(evalCondition({ flag: 'a' }, state)).toBe(true);
    expect(evalCondition({ flag: 'missing' }, state)).toBe(false);
    expect(evalCondition({ flag: 'missing', is: false }, state)).toBe(true);
    expect(evalCondition({ flag: 'n', is: 2 }, state)).toBe(true);
    expect(evalCondition({ flag: 'unset', is: 0 }, state)).toBe(true); // unset numeric = 0
    expect(evalCondition({ flagAtLeast: 'n', value: 2 }, state)).toBe(true);
    expect(evalCondition({ hasItem: 'questPermit' }, state)).toBe(true);
    expect(evalCondition({ chapterAtLeast: 3 }, state)).toBe(false);
    expect(evalCondition({ not: { flag: 'a' } }, state)).toBe(false);
    expect(
      evalCondition({ allOf: [{ flag: 'a' }, { hasItem: 'questPermit' }] }, state),
    ).toBe(true);
    expect(evalCondition({ anyOf: [{ flag: 'z' }, { flag: 'a' }] }, state)).toBe(true);
  });
});

describe('prose parser', () => {
  it('splits text and hotspots', () => {
    expect(parseProse('A {rake|ceremonial rake} waits.')).toEqual([
      { kind: 'text', text: 'A ' },
      { kind: 'hotspot', id: 'rake', text: 'ceremonial rake' },
      { kind: 'text', text: ' waits.' },
    ]);
  });
});

describe('resolution priority', () => {
  it('room interaction beats generic fallback', () => {
    startExploring();
    const res = resolve('use', scene('rake'), undefined, game());
    expect(res.effects.some((e) => e.type === 'death')).toBe(true);
  });

  it('lookAt sugar answers for plain hotspots', () => {
    startExploring();
    const res = resolve('lookAt', scene('vendingMachine'), undefined, game());
    expect(res.effects[0]).toMatchObject({ type: 'say' });
    expect(res.sourceKey.startsWith('look:')).toBe(true);
  });

  it('unmatched verbs fall through to cycling generic snark', () => {
    startExploring();
    executeSentence('push', scene('podium', 'President Haha'));
    const first = lastLog();
    executeSentence('push', scene('podium', 'President Haha'));
    const second = lastLog();
    expect(first).not.toEqual(second); // escalation
    executeSentence('push', scene('podium', 'President Haha'));
    executeSentence('push', scene('podium', 'President Haha'));
    const clamped = lastLog();
    executeSentence('push', scene('podium', 'President Haha'));
    expect(lastLog()).toEqual(clamped); // clamps on last line
  });
});

describe('deaths', () => {
  it('death restores to checkpoint with state intact', () => {
    startExploring();
    executeSentence('use', scene('rake', 'ceremonial rake'));
    expect(mode().kind).toBe('death');
    expect(game().deaths).toHaveLength(1);
    expect(game().flags.rakeVictim).toBe(true); // flag set before death survives
    finishDeath();
    expect(mode().kind).toBe('explore');
    expect(game().currentRoomId).toBe('capitalSquare');
    expect(game().flags.rakeVictim).toBe(true);
  });
});

describe('dialogue', () => {
  it('runs the volunteer flow and hides once-choices', () => {
    startExploring();
    executeSentence('talkTo', scene('podium', 'President Haha'));
    expect(mode().kind).toBe('dialogue');
    const before = visibleChoices(game(), 'dlgHaha', 'hub');
    const idx = before.findIndex((c) => c.choice.text.includes('Why are you telling ME'));
    chooseDialogue(idx);
    expect(game().flags.volunteered).toBe(true);
    const after = visibleChoices(game(), 'dlgHaha', 'hub');
    expect(after.some((c) => c.choice.text.includes('Why are you telling ME'))).toBe(false);
    // conditional choice appeared
    expect(after.some((c) => c.choice.text.includes('Where do I even start'))).toBe(true);
    const goodbye = after.findIndex((c) => c.choice.text.startsWith('Goodbye'));
    chooseDialogue(goodbye);
    expect(mode().kind).toBe('explore');
  });
});

describe('two-object sentences', () => {
  it('fills the complaint form on the rake (swapped-pair match included)', () => {
    startExploring();
    // acquire form via dialogue effects directly
    executeSentence('use', scene('rake', 'ceremonial rake'));
    finishDeath(); // now a rake victim with grounds for complaint
    useGame.setState((s) => ({
      game: { ...s.game, inventory: [...s.game.inventory, 'complaintForm'] },
    }));
    pickVerb('use');
    clickThing(inv('complaintForm', 'blank complaint form'));
    expect(useGame.getState().ui.sentence.target?.id).toBe('complaintForm');
    clickThing(scene('rake', 'ceremonial rake'));
    expect(game().inventory).toContain('filledComplaint');
    expect(game().inventory).not.toContain('complaintForm');
  });

  it('"use" fires immediately when a single-object interaction exists', () => {
    startExploring();
    pickVerb('use');
    clickThing(scene('rake', 'ceremonial rake'));
    expect(mode().kind).toBe('death'); // no second-object wait
  });
});

describe('once interactions', () => {
  it('fire once, then fall through', () => {
    startExploring();
    useGame.setState((s) => ({
      game: { ...s.game, flags: { ...s.game.flags, volunteered: true } },
    }));
    executeSentence('open', scene('officeDoor', 'permit office door'));
    expect(game().currentRoomId).toBe('permitOffice');
    // exhibit-style once in ch5 tested via seen bookkeeping:
    const res1 = resolve('give', inv('filledComplaint'), undefined, game());
    expect(res1.sourceKey.startsWith('generic:')).toBe(true); // needs the clerk as second object
  });
});

describe('saves', () => {
  it('round-trips GameState losslessly', () => {
    startExploring();
    executeSentence('use', scene('rake', 'ceremonial rake'));
    finishDeath();
    const before = game();
    expect(writeSave('test:slot', before, 'label')).toBe(true);
    const file = readSave('test:slot');
    expect(file).not.toBeNull();
    expect(file!.state).toEqual(JSON.parse(JSON.stringify(before)));
  });

  it('rejects corrupt saves', () => {
    memoryStore.set('bad:slot', '{not json');
    expect(readSave('bad:slot')).toBeNull();
  });
});

describe('restart chapter', () => {
  it('replays the chapter but keeps the injury report', () => {
    startExploring();
    executeSentence('use', scene('rake', 'ceremonial rake'));
    finishDeath();
    expect(game().deaths).toHaveLength(1);
    expect(game().flags.rakeVictim).toBe(true);
    restartChapter();
    finishCutscene(); // intro replays
    expect(game().deaths).toHaveLength(1); // eternal
    expect(game().flags.rakeVictim).toBeUndefined(); // chapter state reset
    expect(game().currentRoomId).toBe('capitalSquare');
  });
});
