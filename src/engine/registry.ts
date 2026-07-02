// The only engine file allowed to import content. Merges every chapter's
// exports into flat lookup maps the interpreter reads from.

import type {
  Achievement,
  ChapterMeta,
  Cutscene,
  Death,
  DialogueTree,
  Item,
  Room,
  Verb,
  VerbId,
} from './types';

import { VERBS, VERB_ORDER } from '../content/verbs';
import { GENERIC_RESPONSES } from '../content/genericResponses';
import { DEATHS } from '../content/deaths';
import { ACHIEVEMENTS } from '../content/achievements';
import { ITEMS } from '../content/items';
import { CHAPTERS } from '../content/chapters';

import * as ch1 from '../content/chapters/ch1';
import * as ch2 from '../content/chapters/ch2';
import * as ch3 from '../content/chapters/ch3';
import * as ch4 from '../content/chapters/ch4';
import * as ch5 from '../content/chapters/ch5';
import * as ch6 from '../content/chapters/ch6';

interface ChapterModule {
  rooms: Room[];
  dialogues: DialogueTree[];
  cutscenes: Cutscene[];
}

const chapterModules: ChapterModule[] = [ch1, ch2, ch3, ch4, ch5, ch6];

function indexBy<T extends { id: string }>(things: T[], kind: string): Record<string, T> {
  const map: Record<string, T> = {};
  for (const t of things) {
    if (map[t.id]) throw new Error(`Duplicate ${kind} id: ${t.id}`);
    map[t.id] = t;
  }
  return map;
}

export interface Registry {
  rooms: Record<string, Room>;
  items: Record<string, Item>;
  dialogues: Record<string, DialogueTree>;
  cutscenes: Record<string, Cutscene>;
  deaths: Record<string, Death>;
  achievements: Record<string, Achievement>;
  chapters: Record<number, ChapterMeta>;
  verbs: Record<VerbId, Verb>;
  verbOrder: VerbId[];
  generic: Record<VerbId, string[]>;
}

export const REG: Registry = {
  rooms: indexBy(chapterModules.flatMap((m) => m.rooms), 'room'),
  items: indexBy(ITEMS, 'item'),
  dialogues: indexBy(chapterModules.flatMap((m) => m.dialogues), 'dialogue'),
  cutscenes: indexBy(chapterModules.flatMap((m) => m.cutscenes), 'cutscene'),
  deaths: indexBy(DEATHS, 'death'),
  achievements: indexBy(ACHIEVEMENTS, 'achievement'),
  chapters: Object.fromEntries(CHAPTERS.map((c) => [c.number, c])),
  verbs: VERBS,
  verbOrder: VERB_ORDER,
  generic: GENERIC_RESPONSES,
};
