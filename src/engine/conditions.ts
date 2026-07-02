import type { Condition, GameState, Room } from './types';

export function evalCondition(cond: Condition | undefined, state: GameState): boolean {
  if (!cond) return true;
  if ('flag' in cond) {
    const v = state.flags[cond.flag];
    const want = cond.is ?? true;
    if (typeof want === 'boolean') return Boolean(v) === want;
    // Numeric comparison: an unset flag counts as 0.
    return (typeof v === 'number' ? v : v ? 1 : 0) === want;
  }
  if ('flagAtLeast' in cond) {
    const v = state.flags[cond.flagAtLeast];
    return (typeof v === 'number' ? v : v ? 1 : 0) >= cond.value;
  }
  if ('hasItem' in cond) return state.inventory.includes(cond.hasItem);
  if ('chapterAtLeast' in cond) return state.chapter >= cond.chapterAtLeast;
  if ('not' in cond) return !evalCondition(cond.not, state);
  if ('allOf' in cond) return cond.allOf.every((c) => evalCondition(c, state));
  if ('anyOf' in cond) return cond.anyOf.some((c) => evalCondition(c, state));
  return false;
}

/** First variant whose condition passes; entries without `when` always match. */
export function resolveArt(room: Room, state: GameState): string {
  if (typeof room.art === 'string') return room.art;
  for (const v of room.art) if (evalCondition(v.when, state)) return v.art;
  return '';
}

export function resolveDescription(room: Room, state: GameState): string {
  if (typeof room.description === 'string') return room.description;
  for (const v of room.description) if (evalCondition(v.when, state)) return v.text;
  return '';
}

export function resolveConditionalText(
  line: string | { when?: Condition; text: string }[] | undefined,
  state: GameState,
): string | undefined {
  if (line === undefined) return undefined;
  if (typeof line === 'string') return line;
  for (const v of line) if (evalCondition(v.when, state)) return v.text;
  return undefined;
}
