// Content lint: every id referenced anywhere must exist in the registry.
// Converts content typos from runtime mysteries into red test output.

import { describe, expect, it } from 'vitest';
import { REG } from '../engine/registry';
import { MINIGAMES } from '../minigames';
import type { Condition, Effect, Interaction, Room } from '../engine/types';

interface Ref {
  kind: 'room' | 'item' | 'dialogue' | 'cutscene' | 'death' | 'achievement' | 'minigame';
  id: string;
  where: string;
}

const refs: Ref[] = [];

function collectCondition(cond: Condition | undefined, where: string) {
  if (!cond) return;
  if ('hasItem' in cond) refs.push({ kind: 'item', id: cond.hasItem, where });
  if ('not' in cond) collectCondition(cond.not, where);
  if ('allOf' in cond) cond.allOf.forEach((c) => collectCondition(c, where));
  if ('anyOf' in cond) cond.anyOf.forEach((c) => collectCondition(c, where));
}

function collectEffects(effects: Effect[] | undefined, where: string) {
  if (!effects) return;
  for (const e of effects) {
    switch (e.type) {
      case 'addItem':
      case 'removeItem':
        refs.push({ kind: 'item', id: e.item, where });
        break;
      case 'goToRoom':
        refs.push({ kind: 'room', id: e.room, where });
        break;
      case 'setCheckpoint':
        if (e.room) refs.push({ kind: 'room', id: e.room, where });
        break;
      case 'cutscene':
        refs.push({ kind: 'cutscene', id: e.cutscene, where });
        break;
      case 'death':
        refs.push({ kind: 'death', id: e.death, where });
        break;
      case 'dialogue':
        refs.push({ kind: 'dialogue', id: e.dialogue, where });
        break;
      case 'minigame':
        refs.push({ kind: 'minigame', id: e.minigame, where });
        collectEffects(e.onSuccess, `${where} > onSuccess`);
        collectEffects(e.onFailure, `${where} > onFailure`);
        break;
      case 'achievement':
        refs.push({ kind: 'achievement', id: e.achievement, where });
        break;
      case 'if':
        collectCondition(e.when, where);
        collectEffects(e.then, `${where} > then`);
        collectEffects(e.else, `${where} > else`);
        break;
      default:
        break;
    }
  }
}

function collectInteraction(i: Interaction, where: string) {
  collectCondition(i.when, where);
  collectEffects(i.effects, where);
}

// Walk everything.
for (const room of Object.values(REG.rooms)) {
  const w = `room ${room.id}`;
  room.interactions.forEach((i, idx) => collectInteraction(i, `${w} interaction[${i.id ?? idx}]`));
  room.onEnter?.forEach((e, idx) => {
    collectCondition(e.when, `${w} onEnter[${idx}]`);
    collectEffects(e.effects, `${w} onEnter[${idx}]`);
  });
  room.hotspots.forEach((h) => collectCondition(h.visibleWhen, `${w} hotspot ${h.id}`));
}
for (const item of Object.values(REG.items)) {
  item.interactions?.forEach((i, idx) =>
    collectInteraction(i, `item ${item.id} interaction[${i.id ?? idx}]`),
  );
}
for (const tree of Object.values(REG.dialogues)) {
  for (const [nodeKey, node] of Object.entries(tree.nodes)) {
    node.choices.forEach((c, idx) => {
      const w = `dialogue ${tree.id}.${nodeKey}[${idx}]`;
      collectCondition(c.when, w);
      collectEffects(c.effects, w);
    });
  }
}
for (const cs of Object.values(REG.cutscenes)) {
  collectEffects(cs.onComplete, `cutscene ${cs.id} onComplete`);
}
for (const meta of Object.values(REG.chapters)) {
  refs.push({ kind: 'room', id: meta.startRoom, where: `chapter ${meta.number} startRoom` });
  if (meta.intro) refs.push({ kind: 'cutscene', id: meta.intro, where: `chapter ${meta.number} intro` });
}

const registryFor: Record<Ref['kind'], Record<string, unknown>> = {
  room: REG.rooms,
  item: REG.items,
  dialogue: REG.dialogues,
  cutscene: REG.cutscenes,
  death: REG.deaths,
  achievement: REG.achievements,
  minigame: MINIGAMES,
};

describe('content validation', () => {
  it('every referenced id exists', () => {
    const missing = refs.filter((r) => !registryFor[r.kind][r.id]);
    expect(
      missing.map((m) => `${m.kind} "${m.id}" missing (referenced in ${m.where})`),
    ).toEqual([]);
  });

  it('every dialogue `next` resolves to a node or "end"', () => {
    const bad: string[] = [];
    for (const tree of Object.values(REG.dialogues)) {
      if (!tree.nodes[tree.start]) bad.push(`dialogue ${tree.id} start "${tree.start}"`);
      for (const [nodeKey, node] of Object.entries(tree.nodes)) {
        node.choices.forEach((c, idx) => {
          if (c.next !== 'end' && !tree.nodes[c.next]) {
            bad.push(`dialogue ${tree.id}.${nodeKey}[${idx}] next "${c.next}"`);
          }
        });
      }
    }
    expect(bad).toEqual([]);
  });

  it('every `once` interaction has an explicit id', () => {
    const bad: string[] = [];
    const check = (list: Interaction[] | undefined, where: string) =>
      list?.forEach((i, idx) => {
        if (i.once && !i.id) bad.push(`${where}[${idx}] (${JSON.stringify(i.verb)} ${i.target})`);
      });
    for (const room of Object.values(REG.rooms)) check(room.interactions, `room ${room.id}`);
    for (const item of Object.values(REG.items)) check(item.interactions, `item ${item.id}`);
    expect(bad).toEqual([]);
  });

  it('every room hotspot referenced in prose markup exists', () => {
    const bad: string[] = [];
    const HOTSPOT_RE = /\{([^|{}]+)\|[^{}]+\}/g;
    for (const room of Object.values(REG.rooms)) {
      const descriptions =
        typeof room.description === 'string'
          ? [room.description]
          : room.description.map((d) => d.text);
      for (const desc of descriptions) {
        for (const m of desc.matchAll(HOTSPOT_RE)) {
          const id = m[1].trim();
          if (!room.hotspots.some((h) => h.id === id)) {
            bad.push(`room ${room.id}: prose references unknown hotspot "${id}"`);
          }
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('every chapter 1-6 exists with a start room', () => {
    for (let n = 1; n <= 6; n++) {
      expect(REG.chapters[n], `chapter ${n}`).toBeTruthy();
      expect(REG.rooms[REG.chapters[n].startRoom], `chapter ${n} start room`).toBeTruthy();
    }
  });
});

function collectRoomTargets(room: Room): Set<string> {
  const ids = new Set<string>();
  room.hotspots.forEach((h) => ids.add(h.id));
  return ids;
}

describe('interaction targets', () => {
  it('room interaction targets are hotspots in that room or known items', () => {
    const bad: string[] = [];
    for (const room of Object.values(REG.rooms)) {
      const local = collectRoomTargets(room);
      room.interactions.forEach((i, idx) => {
        for (const t of [i.target, i.with]) {
          if (!t || t === '*') continue;
          if (!local.has(t) && !REG.items[t]) {
            bad.push(`room ${room.id} interaction[${i.id ?? idx}]: unknown target "${t}"`);
          }
        }
      });
    }
    expect(bad).toEqual([]);
  });
});
