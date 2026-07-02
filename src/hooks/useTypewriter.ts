import { useCallback, useEffect, useRef, useState } from 'react';

/** Timestamp-based typewriter — never drifts under load. Click calls skip(). */
export function useTypewriter(text: string, cps = 55) {
  const [count, setCount] = useState(0);
  const skippedRef = useRef(false);

  useEffect(() => {
    skippedRef.current = false;
    setCount(0);
    if (!text) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      if (skippedRef.current) return;
      const chars = Math.floor(((now - start) / 1000) * cps);
      if (chars >= text.length) {
        setCount(text.length);
        return;
      }
      setCount(chars);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, cps]);

  const skip = useCallback(() => {
    skippedRef.current = true;
    setCount(text.length);
  }, [text]);

  return { visible: text.slice(0, count), done: count >= text.length, skip };
}
