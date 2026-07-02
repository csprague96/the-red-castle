import { useGame } from '../../engine/store';
import { chooseDialogue, visibleChoices } from '../../engine/effects';

export function DialoguePanel() {
  const mode = useGame((s) => s.ui.mode);
  const game = useGame((s) => s.game);
  if (mode.kind !== 'dialogue') return null;

  const choices = visibleChoices(game, mode.dialogue, mode.node);

  return (
    <div className="dialogue-panel">
      {choices.map(({ choice }, i) => (
        <button key={i} onClick={() => chooseDialogue(i)}>
          <span className="num">{i + 1}.</span>
          {choice.text}
        </button>
      ))}
    </div>
  );
}
