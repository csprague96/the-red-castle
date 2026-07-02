import { useEffect, useRef, useState } from 'react';
import type { MinigameProps } from '../engine/types';

// The fake-out. Boris cannot be out-stared. The player is supposed to lose,
// notice the moose's expression, and think laterally. Always resolves failure.

const COMMENTARY = [
  'Boris stares. You stare back. The forest holds its breath.',
  'Your eyes begin to itch. Boris’s eyes do not exist in a state where itching applies.',
  'A tear rolls down your cheek. Boris whispers: "good effort."',
  'In your peripheral vision, Losya the moose watches you both with the weary patience of a kindergarten teacher.',
  'Boris yawns. Without blinking. You did not know that was possible.',
];

export function StaringContest({ onResolve }: MinigameProps) {
  const [stamina, setStamina] = useState(100);
  const [line, setLine] = useState(0);
  const startRef = useRef(performance.now());

  useEffect(() => {
    const iv = setInterval(() => {
      const elapsed = (performance.now() - startRef.current) / 1000;
      setLine(Math.min(Math.floor(elapsed / 2.5), COMMENTARY.length - 1));
      setStamina((s) => {
        const next = s - 3.2;
        if (next <= 0 || elapsed > 14) {
          clearInterval(iv);
          setTimeout(() => onResolve('failure'), 900);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(iv);
  }, [onResolve]);

  return (
    <div className="minigame">
      <h2>STARING CONTEST: YOU vs BORIS</h2>
      <pre className="ascii-art" aria-hidden>
        {String.raw`
     (O)        (O)     <- Boris (has not blinked since 2007)


     (o)        (o)     <- you (already regretting this)
        `}
      </pre>
      <p className="instructions">{COMMENTARY[line]}</p>
      <div className="timer-bar">
        <div style={{ width: `${stamina}%` }} />
      </div>
      <button
        className="big-button"
        onClick={() => setStamina((s) => Math.min(100, s + 7))}
      >
        RESIST THE BLINK
      </button>
      <p className="subtitle">(this is going exactly as well as it looks)</p>
    </div>
  );
}
