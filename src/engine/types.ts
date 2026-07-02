// ---------------------------------------------------------------------------
// THE RED CASTLE — engine schemas. Single source of truth.
// Content files import these types; the engine interprets them.
// No React in this file. Everything in GameState must stay JSON-pure.
// ---------------------------------------------------------------------------

export type RoomId = string;
export type HotspotId = string;
export type ItemId = string;
export type FlagId = string;
export type DialogueId = string;
export type CutsceneId = string;
export type DeathId = string;
export type MinigameId = string;
export type AchievementId = string;

export type VerbId =
  | 'lookAt'
  | 'pickUp'
  | 'use'
  | 'talkTo'
  | 'open'
  | 'push'
  | 'give'
  | 'bribe'
  | 'complain';

export interface Verb {
  id: VerbId;
  label: string;
  /** "on" for use, "to" for give — presence marks a two-object verb. */
  preposition?: string;
}

// --- Conditions: a closed, JSON-serializable DSL. No functions in content. ---

export type Condition =
  | { flag: FlagId; is?: boolean | number }
  | { flagAtLeast: FlagId; value: number }
  | { hasItem: ItemId }
  | { chapterAtLeast: number }
  | { not: Condition }
  | { allOf: Condition[] }
  | { anyOf: Condition[] };

// --- Effects: the heart of the engine. ---

export type Effect =
  | { type: 'say'; text: string | string[]; speaker?: string }
  | { type: 'addItem'; item: ItemId }
  | { type: 'removeItem'; item: ItemId }
  | { type: 'setFlag'; flag: FlagId; value?: boolean | number }
  | { type: 'incFlag'; flag: FlagId; by?: number }
  | { type: 'goToRoom'; room: RoomId }
  | { type: 'setCheckpoint'; room?: RoomId }
  | { type: 'cutscene'; cutscene: CutsceneId } // BLOCKING
  | { type: 'death'; death: DeathId } // BLOCKING, discards rest of queue
  | { type: 'dialogue'; dialogue: DialogueId; node?: string } // BLOCKING
  | {
      type: 'minigame';
      minigame: MinigameId;
      config?: Record<string, unknown>;
      onSuccess: Effect[];
      onFailure: Effect[];
    } // BLOCKING
  | { type: 'achievement'; achievement: AchievementId }
  | { type: 'advanceChapter' }
  | { type: 'if'; when: Condition; then: Effect[]; else?: Effect[] }
  // Internal — emitted by the engine, rarely needed in content:
  | { type: 'endDialogue' }
  | { type: 'credits' };

// --- Interactions ---

export interface Interaction {
  /** Required only when once: true (used as the "seen" key). */
  id?: string;
  verb: VerbId | VerbId[];
  target: HotspotId | ItemId;
  /** Second object for two-object verbs. '*' matches anything. */
  with?: HotspotId | ItemId | '*';
  when?: Condition;
  once?: boolean;
  effects: Effect[];
}

// --- Rooms ---

export interface Hotspot {
  id: HotspotId;
  name: string;
  lookAt?: string | string[];
  visibleWhen?: Condition;
}

/** Prose supports hotspot markup: "A {stamp|rubber stamp} sits on the desk." */
export type Prose = string;

export interface Room {
  id: RoomId;
  chapter: number;
  name: string;
  art: string | { when?: Condition; art: string }[];
  description: Prose | { when?: Condition; text: Prose }[];
  hotspots: Hotspot[];
  interactions: Interaction[];
  onEnter?: { id?: string; when?: Condition; once?: boolean; effects: Effect[] }[];
  /** Entering this room updates the death-restore checkpoint. */
  isCheckpoint?: boolean;
}

// --- Items ---

export interface Item {
  id: ItemId;
  name: string;
  /** Unicode glyph for the inventory strip, e.g. "▤". */
  icon: string;
  lookAt: string | string[];
  /** Item-level defaults — work in ANY room. */
  interactions?: Interaction[];
}

// --- Dialogue ---

export interface DialogueChoice {
  text: string;
  playerLine?: string;
  when?: Condition;
  once?: boolean;
  effects?: Effect[];
  next: string | 'end';
}

export interface DialogueNode {
  npcLine?: string | { when?: Condition; text: string }[];
  choices: DialogueChoice[];
}

export interface DialogueTree {
  id: DialogueId;
  npcName: string;
  start: string;
  nodes: Record<string, DialogueNode>;
}

// --- Cutscenes & deaths (deaths reuse cutscene beats) ---

export interface CutsceneBeat {
  art?: string;
  text?: string;
  /** Auto-advance delay after the text finishes typing. Default 1800. */
  holdMs?: number;
  waitForClick?: boolean;
}

export interface Cutscene {
  id: CutsceneId;
  beats: CutsceneBeat[];
  onComplete?: Effect[];
  /** Default true; Esc skips straight to onComplete. */
  skippable?: boolean;
}

export interface Death {
  id: DeathId;
  /** For the injury report: "Anvil (falling, standard-issue)". */
  cause: string;
  beats: CutsceneBeat[];
  recoveryLine?: string;
}

// --- Achievements ---

export interface Achievement {
  id: AchievementId;
  title: string;
  description: string;
  icon?: string;
}

// --- Chapters ---

export interface ChapterMeta {
  number: number;
  title: string;
  startRoom: RoomId;
  intro?: CutsceneId;
}

// --- Game state: the ONLY thing ever saved. JSON-pure by construction. ---

export interface GameState {
  version: number;
  chapter: number;
  currentRoomId: RoomId;
  checkpointRoomId: RoomId;
  inventory: ItemId[];
  flags: Record<FlagId, boolean | number>;
  /** Fired `once` interactions / dialogue choices / onEnter entries. */
  seen: Record<string, true>;
  /** Cycling-response indexes, keyed per interaction. */
  counters: Record<string, number>;
  deaths: { death: DeathId; at: number }[];
  achievements: AchievementId[];
  /** JSON snapshot taken at chapter start, for "Restart Chapter". */
  chapterSnapshot: string | null;
}

// --- Transient UI state: never saved. ---

export type Mode =
  | { kind: 'title' }
  | { kind: 'explore' }
  | { kind: 'dialogue'; dialogue: DialogueId; node: string; resume: Effect[] }
  | { kind: 'cutscene'; cutscene: CutsceneId; resume: Effect[] }
  | { kind: 'death'; death: DeathId }
  | {
      kind: 'minigame';
      minigame: MinigameId;
      config: Record<string, unknown>;
      onSuccess: Effect[];
      onFailure: Effect[];
      resume: Effect[];
    }
  | { kind: 'menu'; from: 'explore' | 'title' }
  | { kind: 'credits' };

export interface LogEntry {
  id: number;
  text: string;
  kind: 'narration' | 'player' | 'npc';
  speaker?: string;
}

export interface SentenceState {
  verb: VerbId | null;
  target: ThingRef | null;
}

export interface UiState {
  mode: Mode;
  sentence: SentenceState;
  log: LogEntry[];
  toast: AchievementId | null;
  crtFx: boolean;
}

/** What a click on a hotspot/inventory item passes to the engine. */
export interface ThingRef {
  id: string;
  name: string;
  source: 'scene' | 'inventory';
}

// --- Minigame plugin contract ---

export interface MinigameProps {
  config: Record<string, unknown>;
  /** Call exactly once. The engine unmounts the minigame immediately after. */
  onResolve: (outcome: 'success' | 'failure') => void;
}

export type ConditionalText = string | { when?: Condition; text: string }[];
