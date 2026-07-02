import { useEffect, useRef, useState } from 'react';
import type { MinigameProps } from '../engine/types';

// Speed-stapling. Staple only while the light says GO. Twenty staples in
// twelve seconds, zero jams, or the judges look away politely.

const NEEDED = 20;
const DURATION = 12000;

export function SpeedStapling({ onResolve }: MinigameProps) {
  const [go, setGo] = useState(true);
  const [staples, setStaples] = useState(0);
  const [jams, setJams] = useState(0);
  const [remaining, setRemaining] = useState(DURATION);
  const endedRef = useRef(false);

  // GO/STOP light flips on a jittery schedule.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    let alive = true;
    const flip = (isGo: boolean) => {
      if (!alive) return;
      setGo(isGo);
      const ms = isGo ? 900 + Math.random() * 800 : 450 + Math.random() * 450;
      t = setTimeout(() => flip(!isGo), ms);
    };
    flip(true);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, []);

  // Countdown → resolve.
  useEffect(() => {
    const start = performance.now();
    const iv = setInterval(() => {
      const left = DURATION - (performance.now() - start);
      setRemaining(Math.max(0, left));
      if (left <= 0 && !endedRef.current) {
        endedRef.current = true;
        clearInterval(iv);
        setTimeout(() => onResolve('failure'), 700); // ran out of time
      }
    }, 100);
    return () => clearInterval(iv);
  }, [onResolve]);

  const staple = () => {
    if (endedRef.current) return;
    if (!go) {
      setJams((j) => j + 1);
      return;
    }
    setStaples((s) => {
      const n = s + 1;
      if (n >= NEEDED) {
        endedRef.current = true;
        setTimeout(() => onResolve(jams === 0 ? 'success' : 'failure'), 700);
      }
      return n;
    });
  };

  return (
    <div className="minigame">
      <h2>SPEED-STAPLING</h2>
      <p className="instructions">
        {NEEDED} staples before the clock dies. Staple ONLY on GO — a staple on STOP is a jam, and
        the judges remember jams. The judges remember everything.
      </p>
      <div className={`staple-light ${go ? 'go' : 'stop'}`}>{go ? 'GO' : 'STOP'}</div>
      <button className="staple-button big-button" onClick={staple}>
        STAPLE
      </button>
      <div className="timer-bar">
        <div style={{ width: `${(remaining / DURATION) * 100}%` }} />
      </div>
      <p className="subtitle">
        staples: {staples}/{NEEDED} · jams: {jams} {jams > 0 && '(the judges saw)'}
      </p>
    </div>
  );
}
