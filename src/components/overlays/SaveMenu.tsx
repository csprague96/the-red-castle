import { useState } from 'react';
import { useGame } from '../../engine/store';
import { REG } from '../../engine/registry';
import {
  closeMenu,
  loadFrom,
  quitToTitle,
  restartChapter,
  saveTo,
  toggleCrtFx,
} from '../../engine/effects';
import { AUTO_KEY, SLOT_KEYS, listSaves } from '../../engine/saves';

export function SaveMenu() {
  const mode = useGame((s) => s.ui.mode);
  const game = useGame((s) => s.game);
  const crtFx = useGame((s) => s.ui.crtFx);
  const [, bump] = useState(0); // re-render after save writes

  if (mode.kind !== 'menu') return null;
  const inGame = mode.from === 'explore';
  const saves = new Map(listSaves().map((s) => [s.key, s]));

  const injuryCounts = new Map<string, number>();
  for (const d of game.deaths) {
    const cause = REG.deaths[d.death]?.cause ?? d.death;
    injuryCounts.set(cause, (injuryCounts.get(cause) ?? 0) + 1);
  }

  return (
    <div className="fullscreen-center">
      <div className="menu-panel">
        <h2>MINISTRY OF PAUSED ADVENTURES</h2>
        <button onClick={closeMenu}>Resume (the nation holds its breath)</button>

        {inGame && (
          <>
            <h2>FILE COPIES (SAVE)</h2>
            {SLOT_KEYS.map((key, i) => (
              <button
                key={key}
                onClick={() => {
                  saveTo(key);
                  bump((n) => n + 1);
                }}
              >
                Slot {i + 1}: {saves.get(key)?.label ?? '— vacant, suspiciously —'}
              </button>
            ))}
          </>
        )}

        <h2>ARCHIVE RETRIEVAL (LOAD)</h2>
        <button
          disabled={!saves.get(AUTO_KEY)}
          onClick={() => loadFrom(AUTO_KEY)}
        >
          Autosave: {saves.get(AUTO_KEY)?.label ?? '— none —'}
        </button>
        {SLOT_KEYS.map((key, i) => (
          <button key={key} disabled={!saves.get(key)} onClick={() => loadFrom(key)}>
            Slot {i + 1}: {saves.get(key)?.label ?? '— vacant —'}
          </button>
        ))}

        {inGame && (
          <>
            <h2>DRASTIC MEASURES</h2>
            <button onClick={restartChapter}>
              Restart chapter (your injuries remain on record)
            </button>
            <button onClick={quitToTitle}>Quit to title (autosave has you covered)</button>
          </>
        )}

        <h2>EQUIPMENT</h2>
        <button onClick={toggleCrtFx}>CRT effects: {crtFx ? 'ON' : 'OFF'}</button>

        {inGame && game.deaths.length > 0 && (
          <>
            <h2>INJURY REPORT</h2>
            <div className="injury-report">
              {[...injuryCounts.entries()].map(([cause, n]) => (
                <div key={cause}>
                  {cause}: ×{n}
                </div>
              ))}
              <div>TOTAL INCIDENTS: {game.deaths.length} (all forms filed correctly)</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
