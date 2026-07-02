import { useState } from 'react';
import type { MinigameProps } from '../engine/types';

// The victory lap: certify the raft using everything the game taught you.
// Wrong answers are gently mocked and retried — this one cannot be failed,
// only prolonged, which is the most Grabovian mechanic of all.

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  wrong: string;
}

export function FinalQuiz({ config, onResolve }: MinigameProps) {
  const questions = (config.questions ?? []) as QuizQuestion[];
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const q = questions[idx];
  if (!q) {
    onResolve('success');
    return null;
  }

  const pick = (i: number) => {
    if (i !== q.answer) {
      setFeedback(q.wrong);
      return;
    }
    setFeedback(null);
    if (idx + 1 >= questions.length) {
      setTimeout(() => onResolve('success'), 500);
    } else {
      setIdx(idx + 1);
    }
  };

  return (
    <div className="minigame">
      <h2>SEAWORTHINESS CERTIFICATION BOARD</h2>
      <p className="subtitle">
        question {idx + 1} of {questions.length} · incorrect answers will be re-asked until morale improves
      </p>
      <p className="instructions">{q.q}</p>
      {q.options.map((opt, i) => (
        <button key={i} className="quiz-option" onClick={() => pick(i)}>
          {String.fromCharCode(65 + i)}. {opt}
        </button>
      ))}
      {feedback && <p className="instructions" style={{ color: 'var(--accent)' }}>{feedback}</p>}
    </div>
  );
}
