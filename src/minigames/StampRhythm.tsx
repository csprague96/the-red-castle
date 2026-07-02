import { useEffect, useRef, useState } from 'react';
import type { MinigameProps } from '../engine/types';

// Synchronized rubber-stamping. A cursor sweeps the track; stamp when it's in
// the golden zone. Eight stamps. Success = ALL perfect (Olympic standards).

const TOTAL = 8;
const ZONE_CENTER = 50;
const PERFECT = 6; // ± percent
const SMUDGED = 14;

type Mark = 'perfect' | 'smudged' | 'miss';
const GLYPH: Record<Mark, string> = { perfect: '▣', smudged: '▨', miss: '✕' };

export function StampRhythm({ onResolve }: MinigameProps) {
  const [pos, setPos] = useState(0);
  const [marks, setMarks] = useState<Mark[]>([]);
  const posRef = useRef(0);
  const marksRef = useRef<Mark[]>([]);
  const doneRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const speed = 0.9 + marksRef.current.length * 0.12; // sweeps/sec, escalating
      const t = ((now - start) / 1000) * speed;
      const tri = Math.abs((t % 2) - 1); // triangle wave 0..1..0
      const p = tri * 100;
      posRef.current = p;
      setPos(p);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const stamp = () => {
    if (doneRef.current || marksRef.current.length >= TOTAL) return;
    const dist = Math.abs(posRef.current - ZONE_CENTER);
    const mark: Mark = dist <= PERFECT ? 'perfect' : dist <= SMUDGED ? 'smudged' : 'miss';
    const next = [...marksRef.current, mark];
    marksRef.current = next;
    setMarks(next);
    if (next.length >= TOTAL) {
      doneRef.current = true;
      const allPerfect = next.every((m) => m === 'perfect');
      setTimeout(() => onResolve(allPerfect ? 'success' : 'failure'), 1100);
    }
  };

  return (
    <div className="minigame">
      <h2>SYNCHRONIZED RUBBER-STAMPING</h2>
      <p className="instructions">
        Stamp when the carriage crosses the golden zone. Eight documents. The judges accept
        nothing less than perfection. The judges accept bribes even less. Probably.
      </p>
      <div className="rhythm-track">
        <div
          className="rhythm-zone"
          style={{ left: `${ZONE_CENTER - PERFECT}%`, width: `${PERFECT * 2}%` }}
        />
        <div className="rhythm-cursor" style={{ left: `${pos}%` }} />
      </div>
      <div className="stamp-row">
        {marks.map((m, i) => (
          <span key={i}>{GLYPH[m]}</span>
        ))}
      </div>
      <button className="big-button" onClick={stamp}>
        STAMP
      </button>
      <p className="subtitle">
        document {Math.min(marks.length + 1, TOTAL)} of {TOTAL} · ▣ perfect ▨ smudged ✕ miss
      </p>
    </div>
  );
}
