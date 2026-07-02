import { useEffect, useState } from 'react';
import type { MinigameProps } from '../engine/types';

// Freestyle form-folding. Watch the official fold sequence, then reproduce it.
// One wrong crease and the form is legally a swan, which is worse.

const ARROWS = ['▲', '▼', '◀', '▶'] as const;
const SEQUENCE: string[] = ['▲', '◀', '▼', '▶', '▲', '▶'];
const SHOW_MS = 4000;

export function FormFolding({ onResolve }: MinigameProps) {
  const [phase, setPhase] = useState<'show' | 'fold'>('show');
  const [progress, setProgress] = useState(0);
  const [remaining, setRemaining] = useState(SHOW_MS);

  useEffect(() => {
    if (phase !== 'show') return;
    const start = performance.now();
    const iv = setInterval(() => {
      const left = SHOW_MS - (performance.now() - start);
      if (left <= 0) {
        clearInterval(iv);
        setPhase('fold');
      } else {
        setRemaining(left);
      }
    }, 80);
    return () => clearInterval(iv);
  }, [phase]);

  const fold = (arrow: string) => {
    if (arrow !== SEQUENCE[progress]) {
      setTimeout(() => onResolve('failure'), 400);
      return;
    }
    const next = progress + 1;
    setProgress(next);
    if (next >= SEQUENCE.length) setTimeout(() => onResolve('success'), 600);
  };

  return (
    <div className="minigame">
      <h2>FREESTYLE FORM-FOLDING</h2>
      {phase === 'show' ? (
        <>
          <p className="instructions">
            Observe the official fold sequence, as standardized in 1974 and understood by no one since.
          </p>
          <div className="code-display">{SEQUENCE.join('  ')}</div>
          <div className="timer-bar">
            <div style={{ width: `${(remaining / SHOW_MS) * 100}%` }} />
          </div>
        </>
      ) : (
        <>
          <p className="instructions">Reproduce the folds. The paper is watching. The paper judges.</p>
          <div className="stamp-row">
            {SEQUENCE.map((_, i) => (
              <span key={i}>{i < progress ? SEQUENCE[i] : '·'}</span>
            ))}
          </div>
          <div className="arrow-buttons">
            {ARROWS.map((a) => (
              <button key={a} onClick={() => fold(a)}>
                {a}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
