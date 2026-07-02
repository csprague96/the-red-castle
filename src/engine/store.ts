import { create } from 'zustand';
import type { GameState, UiState } from './types';
import { SAVE_VERSION } from './saves';

export interface Store {
  game: GameState;
  ui: UiState;
}

export function freshGameState(startRoom: string): GameState {
  return {
    version: SAVE_VERSION,
    chapter: 1,
    currentRoomId: startRoom,
    checkpointRoomId: startRoom,
    inventory: [],
    flags: {},
    seen: {},
    counters: {},
    deaths: [],
    achievements: [],
    chapterSnapshot: null,
  };
}

export function freshUiState(): UiState {
  return {
    mode: { kind: 'title' },
    sentence: { verb: null, target: null },
    log: [],
    toast: null,
    crtFx: true,
  };
}

// State only — all mutations live in actions.ts (the engine loop), which
// drives the store via getState/setState so the interpreter runs outside React.
export const useGame = create<Store>()(() => ({
  game: freshGameState(''),
  ui: freshUiState(),
}));
