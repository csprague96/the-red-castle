import { useEffect, useState } from 'react';
import type { MinigameProps } from '../engine/types';

// Shown a bureaucratic code for a few seconds; retype it from memory.
// Three attempts per sitting — the clerk sighs and shows it again. After
// that, the consequences are the content's problem (usually a queue).

const REPRIMANDS = [
  'The clerk inhales through their teeth. "Again. Watch closely this time."',
  'The clerk shows you the code once more, with the enthusiasm of wet cardboard.',
];

function normalize(s: string): string {
  return s.toUpperCase().replace(/\s+/g, ' ').trim();
}

export function MemoryTyping({ config, onResolve }: MinigameProps) {
  const code = String(config.code ?? 'FORM-0');
  const showMs = Number(config.showMs ?? 4500);
  const title = String(config.title ?? 'MEMORY VERIFICATION');
  const instructions = String(
    config.instructions ??
      'Memorize the following code. You will be asked to reproduce it. Errors are processed by the Queue.',
  );

  const [phase, setPhase] = useState<'show' | 'type'>('show');
  const [attempt, setAttempt] = useState(0);
  const [input, setInput] = useState('');
  const [remaining, setRemaining] = useState(showMs);

  useEffect(() => {
    if (phase !== 'show') return;
    setRemaining(showMs);
    const start = performance.now();
    const iv = setInterval(() => {
      const left = showMs - (performance.now() - start);
      if (left <= 0) {
        clearInterval(iv);
        setPhase('type');
      } else {
        setRemaining(left);
      }
    }, 80);
    return () => clearInterval(iv);
  }, [phase, showMs]);

  const submit = () => {
    if (normalize(input) === normalize(code)) {
      onResolve('success');
      return;
    }
    if (attempt >= 2) {
      onResolve('failure');
      return;
    }
    setAttempt((a) => a + 1);
    setInput('');
    setPhase('show');
  };

  return (
    <div className="minigame">
      <h2>{title}</h2>
      {phase === 'show' ? (
        <>
          <p className="instructions">
            {attempt === 0 ? instructions : REPRIMANDS[Math.min(attempt - 1, REPRIMANDS.length - 1)]}
          </p>
          <div className="code-display">{code}</div>
          <div className="timer-bar">
            <div style={{ width: `${(remaining / showMs) * 100}%` }} />
          </div>
        </>
      ) : (
        <>
          <p className="instructions">Reproduce the code. The Bureau is watching. The Bureau is always watching.</p>
          <input
            type="text"
            autoFocus
            value={input}
            size={Math.max(code.length + 4, 20)}
            onChange={(e) => setInput(e.target.value.toUpperCase())}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit();
            }}
          />
          <button className="big-button" onClick={submit}>
            SUBMIT (IRREVOCABLY)
          </button>
          <p className="subtitle">attempt {attempt + 1} of 3</p>
        </>
      )}
    </div>
  );
}
