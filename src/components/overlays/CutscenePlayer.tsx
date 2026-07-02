import { useEffect, useMemo, useState } from 'react';
import { REG } from '../../engine/registry';
import { finishCutscene, finishDeath } from '../../engine/effects';
import { useTypewriter } from '../../hooks/useTypewriter';

// One player, two skins: cutscenes and deaths share beat timing; deaths end
// on a restore button instead of auto-completing.
export function CutscenePlayer({ kind, id }: { kind: 'cutscene' | 'death'; id: string }) {
  const source = kind === 'cutscene' ? REG.cutscenes[id] : REG.deaths[id];
  const beats = source?.beats ?? [];
  const [beatIdx, setBeatIdx] = useState(0);
  const beat = beats[beatIdx];
  const isLast = beatIdx >= beats.length - 1;
  const { visible, done, skip } = useTypewriter(beat?.text ?? '', 45);

  const art = useMemo(() => {
    for (let i = beatIdx; i >= 0; i--) if (beats[i]?.art) return beats[i].art;
    return undefined;
  }, [beats, beatIdx]);

  const complete = () => {
    if (kind === 'cutscene') finishCutscene();
    else finishDeath();
  };

  const advance = () => {
    if (!isLast) setBeatIdx((i) => i + 1);
    else if (kind === 'cutscene') complete();
    // deaths wait for the button
  };

  // Auto-advance after holdMs unless the beat asks for a click.
  useEffect(() => {
    if (!beat || !done || beat.waitForClick) return;
    if (kind === 'death' && isLast) return;
    const t = setTimeout(advance, beat.holdMs ?? 1800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, beatIdx]);

  // Esc skips skippable cutscenes entirely.
  useEffect(() => {
    if (kind !== 'cutscene') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (source as { skippable?: boolean })?.skippable !== false) {
        finishCutscene();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [kind, source]);

  // Content bug (missing cutscene/death) — don't strand the player.
  useEffect(() => {
    if (!source) complete();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source]);
  if (!source) return null;

  const showRestoreButton = kind === 'death' && isLast && done;

  return (
    <div
      className="fullscreen-center"
      onClick={() => {
        if (!done) skip();
        else if (!showRestoreButton) advance();
      }}
    >
      {art && (
        <pre className="ascii-art" aria-hidden>
          {art}
        </pre>
      )}
      <div className="cutscene-text">{visible}</div>
      {showRestoreButton ? (
        <button
          className="big-button"
          onClick={(e) => {
            e.stopPropagation();
            complete();
          }}
        >
          GET UP AND DUST YOURSELF OFF
        </button>
      ) : (
        <div className="cutscene-hint">
          {done ? 'click ▸' : 'click to hurry the prose along'}
          {kind === 'cutscene' && ' · esc skips'}
        </div>
      )}
    </div>
  );
}
