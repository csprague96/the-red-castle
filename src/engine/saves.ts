import type { GameState } from './types';

export const SAVE_VERSION = 1;

export interface SaveFile {
  version: number;
  savedAt: number;
  label: string;
  state: GameState;
}

export const AUTO_KEY = 'redcastle:auto';
export const SLOT_KEYS = ['redcastle:slot:1', 'redcastle:slot:2', 'redcastle:slot:3'];

type Migration = (old: GameState) => GameState;
const migrations: Record<number, Migration> = {
  // migrations[1] = (old) => ({ ...old, newField: default, version: 2 })
};

export function writeSave(key: string, state: GameState, label: string): boolean {
  const file: SaveFile = { version: SAVE_VERSION, savedAt: Date.now(), label, state };
  try {
    localStorage.setItem(key, JSON.stringify(file));
    return true;
  } catch {
    return false;
  }
}

export function readSave(key: string): SaveFile | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const file = JSON.parse(raw) as SaveFile;
    if (typeof file.version !== 'number' || !file.state) return null;
    let state = file.state;
    let v = file.version;
    while (v < SAVE_VERSION) {
      const migrate = migrations[v];
      if (!migrate) return null;
      state = migrate(state);
      v++;
    }
    return { ...file, version: v, state };
  } catch {
    return null;
  }
}

export function deleteSave(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* the Bureau apologizes for nothing */
  }
}

export interface SaveSummary {
  key: string;
  label: string;
  savedAt: number;
}

export function listSaves(): SaveSummary[] {
  const out: SaveSummary[] = [];
  for (const key of [AUTO_KEY, ...SLOT_KEYS]) {
    const file = readSave(key);
    if (file) out.push({ key, label: file.label, savedAt: file.savedAt });
  }
  return out;
}

export function hasAnySave(): boolean {
  return listSaves().length > 0;
}
