// Interaction resolution: (verb, target, second?) -> effects.
// Priority: room interactions > item defaults > lookAt sugar > generic snark.
// Pure over (state, registry) — no store access, fully unit-testable.

import type { Effect, GameState, Interaction, ThingRef, VerbId } from './types';
import { evalCondition } from './conditions';
import { REG } from './registry';

export interface Resolution {
  effects: Effect[];
  /** Cycling-response counter key for this source. */
  sourceKey: string;
  /** If set, mark seen[onceId] after firing. */
  onceId?: string;
}

function verbMatches(entry: Interaction, verb: VerbId): boolean {
  return Array.isArray(entry.verb) ? entry.verb.includes(verb) : entry.verb === verb;
}

function pairMatches(
  entry: Interaction,
  target: ThingRef,
  second: ThingRef | undefined,
): boolean {
  if (entry.with === undefined) return entry.target === target.id && second === undefined;
  if (second === undefined) return false;
  if (entry.target === target.id && (entry.with === '*' || entry.with === second.id)) return true;
  // Swapped pair: "use stamp on form" === "use form on stamp" (exact matches only).
  if (entry.with !== '*' && entry.target === second.id && entry.with === target.id) return true;
  return false;
}

function matchList(
  interactions: Interaction[] | undefined,
  keyPrefix: string,
  verb: VerbId,
  target: ThingRef,
  second: ThingRef | undefined,
  state: GameState,
): Resolution | null {
  if (!interactions) return null;
  for (let i = 0; i < interactions.length; i++) {
    const entry = interactions[i];
    if (!verbMatches(entry, verb)) continue;
    if (!pairMatches(entry, target, second)) continue;
    if (!evalCondition(entry.when, state)) continue;
    const key = entry.id ?? `${keyPrefix}:${i}`;
    if (entry.once && state.seen[key]) continue;
    return { effects: entry.effects, sourceKey: key, onceId: entry.once ? key : undefined };
  }
  return null;
}

/**
 * True when (verb, target) has a specific single-object interaction — used so
 * "Use rake" fires immediately instead of waiting for a second object.
 */
export function hasSingleObjectInteraction(
  verb: VerbId,
  target: ThingRef,
  state: GameState,
): boolean {
  const room = REG.rooms[state.currentRoomId];
  if (room && matchList(room.interactions, room.id, verb, target, undefined, state)) return true;
  const item = REG.items[target.id];
  if (item && matchList(item.interactions, `item:${item.id}`, verb, target, undefined, state)) {
    return true;
  }
  return false;
}

export function resolve(
  verb: VerbId,
  target: ThingRef,
  second: ThingRef | undefined,
  state: GameState,
): Resolution {
  const room = REG.rooms[state.currentRoomId];

  // 1. Room interactions — author order, first match wins.
  if (room) {
    const hit = matchList(room.interactions, room.id, verb, target, second, state);
    if (hit) return hit;
  }

  // 2. Item default interactions — global gags that work in any room.
  for (const ref of [target, second]) {
    if (!ref) continue;
    const item = REG.items[ref.id];
    if (!item) continue;
    const hit = matchList(item.interactions, `item:${item.id}`, verb, target, second, state);
    if (hit) return hit;
  }

  // 3. Look-at sugar: hotspot / item descriptions.
  if (verb === 'lookAt' && !second) {
    const hotspot = room?.hotspots.find((h) => h.id === target.id);
    if (hotspot?.lookAt) {
      return {
        effects: [{ type: 'say', text: hotspot.lookAt }],
        sourceKey: `look:${room!.id}:${hotspot.id}`,
      };
    }
    const item = REG.items[target.id];
    if (item) {
      return {
        effects: [{ type: 'say', text: item.lookAt }],
        sourceKey: `look:item:${item.id}`,
      };
    }
  }

  // 4. Generic verb fallback — escalating snark, cycled per verb+target.
  const lines = REG.generic[verb] ?? ['Nothing happens. Somewhere, a form notes this.'];
  return {
    effects: [{ type: 'say', text: lines.map((l) => l.replaceAll('{name}', target.name)) }],
    sourceKey: `generic:${verb}:${target.id}`,
  };
}
