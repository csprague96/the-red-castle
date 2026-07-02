import { useEffect } from 'react';
import { useGame } from '../../engine/store';
import { openMenu } from '../../engine/effects';
import { SceneView } from '../scene/SceneView';
import { MessageLog } from '../ui/MessageLog';
import { SentenceLine } from '../ui/SentenceLine';
import { VerbGrid } from '../ui/VerbGrid';
import { InventoryStrip } from '../ui/InventoryStrip';
import { DialoguePanel } from '../ui/DialoguePanel';

export function GameScreen() {
  const inDialogue = useGame((s) => s.ui.mode.kind === 'dialogue');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') openMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="game-screen">
      <button className="corner-menu" title="Menu (Esc)" onClick={openMenu}>
        ☰
      </button>
      <SceneView />
      <MessageLog />
      {!inDialogue && <SentenceLine />}
      <div className="controls">
        {inDialogue ? (
          <DialoguePanel />
        ) : (
          <>
            <VerbGrid />
            <InventoryStrip />
          </>
        )}
      </div>
    </div>
  );
}
