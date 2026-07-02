// Minigame registry. Contract (see MinigameProps):
//   - call onResolve('success' | 'failure') exactly once
//   - own all internal state; you are unmounted immediately after resolving
//   - read tuning from `config` (set in the invoking effect)
// A new minigame = one file + one line here.

import type { MinigameId } from '../engine/types';
import type { ComponentType } from 'react';
import type { MinigameProps } from '../engine/types';

import { MemoryTyping } from './MemoryTyping';
import { StaringContest } from './StaringContest';
import { StampRhythm } from './StampRhythm';
import { SpeedStapling } from './SpeedStapling';
import { FormFolding } from './FormFolding';
import { FinalQuiz } from './FinalQuiz';

export const MINIGAMES: Record<MinigameId, ComponentType<MinigameProps>> = {
  memoryTyping: MemoryTyping,
  staringContest: StaringContest,
  stampRhythm: StampRhythm,
  speedStapling: SpeedStapling,
  formFolding: FormFolding,
  finalQuiz: FinalQuiz,
};
