import { useGame } from '../../engine/store';
import { REG } from '../../engine/registry';
import { clearSentence } from '../../engine/effects';

export function SentenceLine() {
  const sentence = useGame((s) => s.ui.sentence);
  const verb = sentence.verb ? REG.verbs[sentence.verb] : null;

  let text = 'What now?';
  let hint = 'click a verb, then a thing · right-click clears';
  if (verb && !sentence.target) {
    text = `${verb.label} …`;
    hint = verb.preposition ? 'pick the first thing' : 'pick a thing';
  } else if (verb && sentence.target) {
    text = `${verb.label} ${sentence.target.name} ${verb.preposition ?? ''} …`;
    hint = 'pick the second thing · or click it again to skip';
  }

  return (
    <div className="sentence-line" onContextMenu={(e) => { e.preventDefault(); clearSentence(); }}>
      <span>{text}</span>
      <span className="sentence-hint">{hint}</span>
    </div>
  );
}
