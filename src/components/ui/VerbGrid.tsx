import { useGame } from '../../engine/store';
import { REG } from '../../engine/registry';
import { pickVerb } from '../../engine/effects';

export function VerbGrid() {
  const active = useGame((s) => s.ui.sentence.verb);
  return (
    <div className="verb-grid">
      {REG.verbOrder.map((id) => (
        <button
          key={id}
          className={active === id ? 'active' : ''}
          onClick={() => pickVerb(id)}
        >
          {REG.verbs[id].label}
        </button>
      ))}
    </div>
  );
}
