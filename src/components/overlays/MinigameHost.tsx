import { useEffect } from 'react';
import { useGame } from '../../engine/store';
import { resolveMinigame } from '../../engine/effects';
import { MINIGAMES } from '../../minigames';

export function MinigameHost() {
  const mode = useGame((s) => s.ui.mode);
  const Game = mode.kind === 'minigame' ? MINIGAMES[mode.minigame] : undefined;

  // Content bug (unknown minigame id) — fail comedically, don't strand the player.
  useEffect(() => {
    if (mode.kind === 'minigame' && !Game) resolveMinigame('failure');
  }, [mode, Game]);

  if (mode.kind !== 'minigame' || !Game) return null;
  return <Game config={mode.config} onResolve={resolveMinigame} />;
}
